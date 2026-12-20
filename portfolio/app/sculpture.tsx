"use client";
import { useEffect, useRef } from "react";

// A closed twisted band. UVs are evaluated on the GPU, including the tangents.
const vertex = `
attribute vec2 uv;
uniform vec3 angle;
varying vec3 N;
varying vec3 P;
varying vec2 U;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 surface(vec2 q){
 float t=q.x*6.2831853,u=q.y*6.2831853;
 vec2 v=rot(t*1.5+.2)*vec2(.32*cos(u),.14*sin(u));
 float radius=.625+.07*cos(3.*t+.6)+v.x;
 vec3 p=vec3(radius*cos(t),radius*sin(t),.22*sin(3.*t+.3)+v.y);
 p.yz=rot(angle.x)*p.yz;p.xz=rot(angle.y)*p.xz;p.xy=rot(angle.z)*p.xy;
 return p;
}
void main(){
 U=uv;P=surface(uv);
 vec3 a=surface(uv+vec2(.0003,0.))-surface(uv-vec2(.0003,0.));
 vec3 b=surface(uv+vec2(0.,.0003))-surface(uv-vec2(0.,.0003));
 N=normalize(cross(a,b));
 float w=1.-P.z*.18;
 gl_Position=vec4(P.x*.92,P.y*.92,-P.z*.5,w);
}`;
const fragment = `
precision highp float;
varying vec3 N; varying vec3 P; varying vec2 U;
uniform float daylight;
float stripe(float x,float k){return exp(-x*x*k);}
void main(){
 vec3 n=normalize(N),v=normalize(vec3(0.,0.,5.)-P),r=reflect(-v,n);
 float f=pow(1.-abs(dot(v,n)),2.2);
 float h=r.y+.28*r.x+.22*sin(r.z*3.+P.x);
 float bands=sin(U.y*628.318)*.5+.5;
 vec3 steel=mix(vec3(.042,.076,.13),vec3(.33,.45,.72),smoothstep(-.85,.72,h));
 steel+=vec3(.42,.63,.82)*stripe(h+.47,26.);
 steel+=vec3(.50,.41,.85)*stripe(r.x+.53*r.y-.15,6.);
 steel*=.38+.62*smoothstep(-.35,.65,r.z);
 steel+=vec3(.72,.86,1.)*(stripe(h-.58,100.)+stripe(h+.48,540.)+.8*stripe(r.x+.48,80.));
 steel+=vec3(.5,.61,.96)*(.88*f+.14*bands);
 steel+=vec3(.70,.98,1.)*stripe(r.z-.83,300.)*.53;
 steel*=.84+.16*bands;
 steel=mix(steel,steel.bgr*vec3(.46,.85,1.6),daylight*.45);
 steel=steel/(vec3(.96)+steel*.32);gl_FragColor=vec4(steel,1.);
}`;
export function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      media = matchMedia("(max-width: 720px)"),
      reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const gl = c.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    if (!gl) return;
    const p = gl.createProgram()!;
    function attach(type: number, src: string) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      gl!.attachShader(p, s);
      gl!.deleteShader(s);
    }
    attach(gl.VERTEX_SHADER, vertex);
    attach(gl.FRAGMENT_SHADER, fragment);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      gl.deleteProgram(p);
      return;
    }
    gl.useProgram(p);
    gl.enable(gl.DEPTH_TEST);
    const vertices = [],
      indices = [],
      m = 220,
      n = 72;
    for (let i = 0; i <= m; i++)
      for (let j = 0; j <= n; j++) {
        vertices.push(i / m, j / n);
        const k = i * (n + 1) + j;
        if (i < m && j < n)
          indices.push(k, k + n + 1, k + 1, k + 1, k + n + 1, k + n + 2);
      }
    const pos = gl.createBuffer(),
      idx = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pos);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx);
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array(indices),
      gl.STATIC_DRAW,
    );
    const a = gl.getAttribLocation(p, "uv");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const rotation = gl.getUniformLocation(p, "angle"),
      theme = gl.getUniformLocation(p, "daylight");
    let x = media.matches && !reduced.matches ? -0.32 : 0,
      y = media.matches && !reduced.matches ? 0.18 : 0,
      z = 0,
      dx = 0,
      dy = 0,
      dz = 0,
      frame = 0,
      visible = true;
    function draw() {
      frame = 0;
      if (!visible || document.hidden) return;
      x += (dx - x) * 0.12;
      y += (dy - y) * 0.12;
      z += (dz - z) * 0.14;
      gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
      gl!.uniform3f(
        rotation,
        0.6 + y + 0.55 * z,
        -0.36 + x,
        0.96 + 0.76 * z - 0.18 * x,
      );
      gl!.uniform1f(
        theme,
        document.documentElement.dataset.theme === "light" ? 1 : 0,
      );
      gl!.drawElements(gl!.TRIANGLES, indices.length, gl!.UNSIGNED_SHORT, 0);
      c.dataset.rendered = "yes";
      if (Math.abs(dx - x) + Math.abs(dy - y) + Math.abs(dz - z) > 0.002)
        queue();
    }
    function queue() {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    }
    function resize() {
      const size = Math.min(
        media.matches ? 560 : 1120,
        Math.round(c.clientWidth * Math.min(devicePixelRatio, 1.6)),
      );
      if (c.width === size && c.height === size) return;
      c.height = c.width = size;
      gl!.viewport(0, 0, size, size);
      queue();
    }
    function move(e: PointerEvent) {
      if (!reduced.matches && visible) {
        dx = (e.clientX / innerWidth - 0.5) * 0.84;
        dy = (e.clientY / innerHeight - 0.5) * 0.64;
        queue();
      }
    }
    function scroll() {
      if (reduced.matches) dx = dy = 0;
      dz = reduced.matches ? 0 : Math.max(0, Math.min(1, scrollY / innerHeight));
      queue();
    }
    function resetTouch(e: PointerEvent) {
      if (e.pointerType !== "mouse") {
        dx = dy = 0;
        queue();
      }
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      scroll();
    });
    observer.observe(c);
    const mutation = new MutationObserver(queue);
    mutation.observe(document.documentElement, {
      attributeFilter: ["data-theme"],
    });
    resize();
    scroll();
    reduced.addEventListener("change", scroll);
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("pointerup", resetTouch);
    window.addEventListener("pointercancel", resetTouch);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", queue);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", scroll);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerup", resetTouch);
      window.removeEventListener("pointercancel", resetTouch);
      mutation.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", queue);
      gl.deleteBuffer(pos);
      gl.deleteBuffer(idx);
      gl.deleteProgram(p);
    };
  }, []);
  return (
    <div className="sculpture" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
