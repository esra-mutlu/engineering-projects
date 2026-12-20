# Smart IoT Automation Platform · Türkçe uygulama rehberi

Bu örnek sıfırdan üretildi. İletişim Yazılım, belediye veya Mooving kaynak kodlarını içermez. Öğrenme hedefi bir isteğin arayüzden depolamaya gidişini ve yetkinin nerede kontrol edildiğini görmektir. Uygulama internete açılmak için yapılandırılmadı.

## 1. Çalışan örneği kullan

[Web paneli](http://127.0.0.1:5197) ve [Swagger](http://127.0.0.1:5197/swagger/index.html) yereldir. İlk girişte yeni bir test kullanıcı adı ve yalnızca bu örnekte kullanacağın en az 12 karakterlik parola seç. **Kaydol ve gir** düğmesine bas. Bir lamba ekle. Aç, kapat, adını değiştir ve sil. İkinci bir test hesabına geçtiğinde ilk hesabın cihazlarını görmemelisin. Gerçek şirket hesaplarını kullanma.

Sayfa dört saniyede bir yenileme isteği gönderir. Grafik son 40 sıcaklık örneğini tarayıcı belleğinde tutar. Sıcaklık cihazın açık olup olmadığına ve zamana, nem ise zamana göre hesaplanır. Cihaz kayıtları SQLite dosyasında kalır. Ölçümler tarihsel kayıt olarak saklanmaz. Cihazı açmak gerçek bir lambayı etkilemez.

## 2. API’yi sıfırdan kurma mantığı

Kendi denemen için boş bir klasörde .NET 10 SDK ile aşağıdaki iskeleti oluşturabilirsin. Mevcut smart-iot projesinde bu komutları tekrar çalıştırma.

```powershell
dotnet new web -n Deney
Set-Location Deney
dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 10.0.16
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer --version 10.0.16
dotnet add package Swashbuckle.AspNetCore --version 10.3.1
dotnet add package Microsoft.Bcl.Cryptography --version 10.0.16
```

İlk aşamada sadece bir GET ile sunucunun cevap verdiğini doğrula. Sonra Program.cs içindeki Account, Device ve Devices modellerini incele. Hesap ile cihaz arasında bire çok ilişki var. Bir hesabın birçok cihazı olabilir. Her cihazda hangi hesaba ait olduğunu belirten OwnerId bulunur. Bu alan istemciden alınmaz.

İkinci aşamada AddDbContext ile EF Core ve SQLite bağlanır. EnsureCreated ilk açılışta şemayı oluşturur. Mevcut bir tabloya yeni sütun eklemek için bu yönteme güvenme. Şema değişikliklerinde yedek ve EF migrations gerekir.

Üçüncü aşamada kayıt, giriş ve yetki korumasını incele. Dördüncü aşamada cihaz uçlarını ekle. Beşinci aşamada wwwroot/panel.js dosyasındaki fetch çağrılarını tarayıcı ağ panelinde gözlemle. Parolayı veya Authorization başlığını kayda alma.

## 3. İstemci ve sunucu arasındaki sözleşme

REST, kaynakların adresler ve HTTP metotlarıyla yönetildiği bir tasarım yaklaşımıdır. Endpoint bir HTTP metodu ile yolun birleşimidir. JSON, nesneleri metin olarak taşır. Bu uygulamada istemciden gelen Command modeli bir DTO’dur. Sadece etiket ve güç durumu taşır.

| İstek | Görev | Normal sonuç |
|---|---|---|
| POST /auth/register | Hesap ekler | 201 |
| POST /auth/login | Kısa süreli erişim belirteci verir | 200 |
| POST /devices | Cihaz ekler | 201 |
| GET /devices | Oturum sahibinin cihazlarını listeler | 200 |
| GET /devices/{id} | Sahip olunan tek cihazı okur | 200 |
| PUT /devices/{id} | Etiketi ve açık/kapalı durumunu günceller | 200 |
| DELETE /devices/{id} | Cihazı kaldırır | 204 |

Örnek PUT gövdesi

```json
{"label":"Masa lambası","on":true}
```

Bir alan eksik veya geçersizse 400, oturum doğrulanamıyorsa 401, cihaz yoksa veya başka hesaba aitse 404 döner. Yinelenen kullanıcı adı 409, kısa sürede çok fazla oturum isteği 429 üretir. Hata yanıtı ile başarı yanıtı aynı şekilde ele alınmamalıdır.

## 4. Program.cs dosyasını okuma sırası

- **Controller / endpoint** gelen isteği alır, parametreleri çözer, durum kodunu seçer. Eski ekip projesinde controller sınıfları var. Bu küçük örnekte aynı görevi MapGet, MapPost, MapPut ve MapDelete üstleniyor.
- **Service** iş kurallarını uygulayan katmandır. Device.Sample sanal ölçümü hesaplar. Bu projede ayrı bir servis sınıfı kurulmadı. Çoklu cihaz protokolü eklenecekse simülasyonu bir arayüz ve servis sınıfına ayırmak iyi bir alıştırmadır.
- **Repository** veri okuma ve yazmayı tek yerde toplar. Burada Devices.Mine kullanıcı filtresini kapsüller ve DbSet üzerinden sorgu döndürür. Ayrı bir repository sınıfı yoktur.
- **Dependency injection** her isteğe uygun DbContext örneğini sağlar. Kullanımdan sonra kaynakların serbest bırakılmasını çerçeve yönetir.
- **SQL** ilişkisel veriyi sorgular. Eski ekip çözümünde Dapper, SQL sonucunu C# nesnelerine dönüştürür. Örnek olarak aşağıdaki sorgu kişisel eğitim projesinin mantığını gösterir. Eski şirket sorgusu değildir.

```sql
SELECT Id, Label FROM Items WHERE OwnerId = @owner AND Id = @id
```

EF Core karşılığı

```csharp
var item = await db.Mine(Owner(p)).SingleOrDefaultAsync(x => x.Id == id);
```

Owner(p) sunucunun doğruladığı kullanıcıyı bulur. Mine o kullanıcının satırlarına sınır koyar. SingleOrDefaultAsync aranan cihazı döndürür. Kullanıcı sadece kendi kaydında değişiklik yapabilir. await, veritabanı işlemi sürerken isteği eşzamanlı olarak bekletme zorunluluğunu azaltır.

## 5. Kimlik doğrulama ve yetkilendirme

Authentication kullanıcıyı doğrular. PasswordHasher parolanın doğrudan saklanmasını önler. Giriş başarılıysa 30 dakikalık imzalı JWT üretilir. JWT şifreli bir belge değildir. İçine sır koyma. Anahtar her sunucu başlangıcında yeniden üretildiği için eski oturumlar düşer. Authorization, doğrulanmış kullanıcının hangi satırlara erişebileceğini belirler. Web istemcisi belirteci bellekte tutar. Çıkış bu yerel kopyayı siler, süresi dolmamış bir belirteci sunucu tarafında iptal etmez.

Swagger arayüzünde modelleri ve yöntemleri incele. Bu sürümde korumalı işlemleri web paneli üzerinden dene. OpenAPI sözleşmesi /swagger/v1/swagger.json adresinde. Günlüklerde sanal cihaz kimliği ve durum değişimleri yer alır. İstek gövdeleri ve belirteçler kaydedilmez.

## 6. Yeniden çalıştırma ve test

Kurulu .NET 10 ile smart-iot klasöründe aşağıdaki komutları kullan.

```powershell
dotnet restore --locked-mode
dotnet build -c Release --no-restore
node tests/integration.mjs
dotnet bin/Release/net10.0/Smart.dll
```

Test için .NET 10 SDK ve Node.js kullanın. Release derlemesinden sonra bu klasörde node tests/integration.mjs komutunu çalıştırın.

5197 kullanımda ise ikinci kopya açma. Testler 5198 ve qa.db kullanır. İki rastgele hesapla kayıt, giriş, yinelenen hesap, bozuk belirteç, cihaz oluşturma, güncelleme, başka hesaba ait cihaza erişememe ve silme sınanır. Otomatik testler HTTP entegrasyon testleridir. Flutter istemcisi için mobile klasöründe flutter test çalışır. Windows istemcisi aynı bilgisayardaki 5197 sunucusuyla çalışacak şekilde yazılmıştır. Android telefonda 127.0.0.1 telefonun kendisini ifade eder.

## 7. Sıradaki alıştırma

Önce cihaz etiket sınırını değiştirip geçersiz istek için test yaz. Sonra sıcaklık formülünü bağımsız bir fonksiyona çıkarıp belirli zamanlar için birim testi ekle. Son aşamada dört saniyelik sorguları SignalR ile değiştirmeyi değerlendir. SignalR, fiziksel donanım entegrasyonu ve canlı internet yayını bu sürümün parçası değildir.
