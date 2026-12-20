using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.AspNetCore.RateLimiting;
using System.Threading.RateLimiting;

var builder=WebApplication.CreateBuilder(args);
var test=args.Contains("--test-mode=true");
var port=test?5198:5197;
builder.WebHost.UseUrls($"http://127.0.0.1:{port}").ConfigureKestrel(k=>k.Limits.MaxRequestBodySize=16384);
builder.Logging.AddFilter("Microsoft.EntityFrameworkCore",LogLevel.Warning);
builder.Services.AddDbContext<Devices>(o=>o.UseSqlite(test?"Data Source=qa.db":"Data Source=devices.db"));
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddProblemDetails();
builder.Services.AddRateLimiter(o=>{
 o.RejectionStatusCode=429;
 o.AddFixedWindowLimiter("accounts",x=>{x.PermitLimit=20;x.Window=TimeSpan.FromMinutes(1);x.QueueLimit=0;});
});
var key=new SymmetricSecurityKey(RandomNumberGenerator.GetBytes(32));
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o=>{
 o.MapInboundClaims=false;
 o.TokenValidationParameters=new(){ValidateIssuer=true,ValidIssuer="Esra.Lab",ValidateAudience=true,ValidAudience="DeviceConsole",
 ValidateLifetime=true,ClockSkew=TimeSpan.FromSeconds(10),ValidateIssuerSigningKey=true,IssuerSigningKey=key,ValidAlgorithms=[SecurityAlgorithms.HmacSha256]};
});
builder.Services.AddAuthorization();
var app=builder.Build();
using(var scope=app.Services.CreateScope()){
 var db=scope.ServiceProvider.GetRequiredService<Devices>();
 db.Database.EnsureCreated();
}
app.UseExceptionHandler();
app.UseStatusCodePages();
app.Use(async(ctx,next)=>{
 if(ctx.Request.Host.Value!=$"127.0.0.1:{port}"){ctx.Response.StatusCode=400;return;}
 ctx.Response.Headers.CacheControl="no-store";
 ctx.Response.Headers["X-Frame-Options"]="DENY";
 ctx.Response.Headers["X-Content-Type-Options"]="nosniff";
 await next();
});
app.UseDefaultFiles();
app.UseStaticFiles();
app.UseSwagger();
app.UseSwaggerUI();
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

var hasher=new PasswordHasher<Account>();
var auth=app.MapGroup("/auth").RequireRateLimiting("accounts");
auth.MapPost("/register",async Task<IResult>(Credentials input,Devices db)=>{
 if(!input.Valid())return Results.BadRequest();
 var user=new Account{Name=input.Name.Trim().ToLowerInvariant()};
 user.Digest=hasher.HashPassword(user,input.Password);
 db.Accounts.Add(user);
 try{await db.SaveChangesAsync();}catch(DbUpdateException e) when(e.InnerException is Microsoft.Data.Sqlite.SqliteException {SqliteErrorCode:19}){return Results.Conflict();}
 return Results.Created("/auth/login",new {user.Name});
});
auth.MapPost("/login",async Task<IResult>(Credentials input,Devices db)=>{
 if(!input.Valid())return Results.BadRequest();
 var user=await db.Accounts.SingleOrDefaultAsync(u=>u.Name==input.Name.Trim().ToLowerInvariant());
 if(user==null||hasher.VerifyHashedPassword(user,user.Digest,input.Password)==PasswordVerificationResult.Failed)return Results.Unauthorized();
 var token=new JwtSecurityToken("Esra.Lab","DeviceConsole",[new Claim("sub",user.Id.ToString())],
 expires:DateTime.UtcNow.AddMinutes(30),signingCredentials:new SigningCredentials(key,SecurityAlgorithms.HmacSha256));
 return Results.Ok(new {token=new JwtSecurityTokenHandler().WriteToken(token)});
});
var api=app.MapGroup("/devices").RequireAuthorization();
static int Owner(ClaimsPrincipal p)=>int.Parse(p.FindFirstValue("sub")!);
api.MapGet("/",async (ClaimsPrincipal p,Devices db)=>(await db.Mine(Owner(p)).AsNoTracking().ToListAsync()).Select(x=>x.Sample()));
api.MapGet("/{id:int}",async Task<IResult>(int id,ClaimsPrincipal p,Devices db)=>
 await db.Mine(Owner(p)).SingleOrDefaultAsync(x=>x.Id==id) is Device item ? Results.Ok(item.Sample()):Results.NotFound());
api.MapPost("/",async Task<IResult>(Command input,ClaimsPrincipal p,Devices db)=>{
 if(!input.Valid())return Results.BadRequest();
 var item=new Device{OwnerId=Owner(p),Label=input.Label.Trim(),On=input.On!.Value};
 db.Items.Add(item);await db.SaveChangesAsync();
 app.Logger.LogInformation("Virtual device created: {Id}",item.Id);
 return Results.Created($"/devices/{item.Id}",item.Sample());
});
api.MapPut("/{id:int}",async Task<IResult>(int id,Command input,ClaimsPrincipal p,Devices db)=>{
 if(!input.Valid())return Results.BadRequest();
 var item=await db.Mine(Owner(p)).SingleOrDefaultAsync(x=>x.Id==id);
 if(item==null)return Results.NotFound();
 item.On=input.On!.Value;item.Label=input.Label.Trim();await db.SaveChangesAsync();
 app.Logger.LogInformation("Virtual device {Id} switched {On}",id,item.On);
 return Results.Ok(item.Sample());
});
api.MapDelete("/{id:int}",async Task<IResult>(int id,ClaimsPrincipal p,Devices db)=>{
 var count=await db.Mine(Owner(p)).Where(x=>x.Id==id).ExecuteDeleteAsync();
 return count==1?Results.NoContent():Results.NotFound();
});
app.Run();

record Credentials(string Name,string Password){
 public bool Valid()=>Name?.Trim().Length is >=3 and <=40 && Password?.Length is >=12 and <=128 && !string.IsNullOrWhiteSpace(Password);
}
record Command(string Label,bool? On){
 public bool Valid()=>Label?.Trim().Length is >=1 and <=50 && On.HasValue;
}
[Index(nameof(Name),IsUnique=true)]
class Account{public int Id{get;set;} public string Name{get;set;}="";public string Digest{get;set;}="";}
class Device{
 public int Id{get;set;}public int OwnerId{get;set;}public string Label{get;set;}="";public bool On{get;set;}
 public object Sample(){
 var time=DateTimeOffset.UtcNow.ToUnixTimeSeconds()/12.0+Id;
 return new {Id,Label,On,Temperature=Math.Round((On?24:20)+Math.Sin(time),1),Humidity=Math.Round(47+3*Math.Cos(time),1)};
 }
}
class Devices(DbContextOptions<Devices> options):DbContext(options){
 public DbSet<Account> Accounts=>Set<Account>();
 public DbSet<Device> Items=>Set<Device>();
 public IQueryable<Device> Mine(int userId)=>Items.Where(x=>x.OwnerId==userId);
 protected override void OnModelCreating(ModelBuilder model)=>model.Entity<Device>().HasOne<Account>().WithMany().HasForeignKey(d=>d.OwnerId);
}
