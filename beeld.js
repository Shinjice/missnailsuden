// Tekent glanzende nagels op satijn of op een effen vlak. Eén WebGL-context rendert alle
// beelden en kopieert het resultaat naar gewone canvassen.
(() => {
  const FRAG = `
precision highp float;
uniform vec2 res;
uniform vec3 doekLicht, doekDiep;
uniform float lengte, zaad, satijn;
uniform int aantal, stijl;
uniform vec4 nagel[7];   // x, y, hoek, schaal
uniform vec3 lak[7];

mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,s,-s,c); }

float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }

// Plooien: verbogen golven met zachte toppen
float doek(vec2 p){
  p = rot(-.55)*p + zaad;
  vec2 q = p + .42*vec2(sin(p.y*1.3+zaad), sin(p.x*1.1-zaad*1.7));
  q += .16*vec2(sin(q.y*2.7+1.3), cos(q.x*2.3+.4));
  float h = .50*sin(q.x*2.6);
  h += .22*sin(q.x*5.1+q.y*1.2+1.1);
  h += .09*sin(q.x*9.7-q.y*2.1+2.0);
  h += .030*sin(q.x*19.+q.y*4.3);
  return h;
}

// Amandelvorm; geeft de afstand bij benadering
float vorm(vec2 q){
  float w = max(.50*(1.-.22*q.y-.08*q.y*q.y), .14);
  vec2 k = vec2(q.x/w, q.y);
  return pow(abs(k.x),2.15) + pow(abs(k.y), q.y<0. ? 2.7 : 2.1) - 1.;
}
float afstand(vec2 q){
  float ver = max(abs(q.x),abs(q.y));
  if(ver>1.4) return 1.;  // ver weg: geen schaduw
  vec2 e = vec2(.004,0.);
  float f = vorm(q);
  vec2 g = vec2(vorm(q+e.xy)-vorm(q-e.xy), vorm(q+e.yx)-vorm(q-e.yx))/(2.*e.x);
  return f/max(length(g), .6) + .7*smoothstep(1., 1.4, ver);
}

float paneel(vec2 r, vec2 c, vec2 b, float z){
  vec2 d = abs(r-c)-b;
  return (1.-smoothstep(-z,z,d.x))*(1.-smoothstep(-z,z,d.y));
}

void main(){
  vec2 p = (gl_FragCoord.xy-.5*res)/res.y*2.;
  float px = 2./res.y;
  vec3 L = normalize(vec3(-.55,.65,.75));
  vec3 kleur = doekLicht;
  if(satijn>.5){
    // bovenaan rustiger, zodat een label erop leesbaar blijft
    float kalm = mix(1., .55, smoothstep(.1,1.,p.y));
    vec2 e = vec2(.004,0.);
    vec2 g = vec2(doek(p+e.xy)-doek(p-e.xy), doek(p+e.yx)-doek(p-e.yx))/(2.*e.x)*kalm;
    vec3 N = normalize(vec3(-g*.62,1.));
    vec3 H = normalize(L+vec3(0.,0.,1.));
    float glans = pow(clamp(dot(N,H),0.,1.),14.);
    kleur = mix(doekDiep, doekLicht, smoothstep(.12,.92,clamp(dot(N,L),0.,1.)));
    kleur += glans*.17*vec3(1.,.97,.94);
  }

  for(int i=0;i<7;i++){
    if(i>=aantal) break;
    float s = nagel[i].w;
    mat2 R = rot(-nagel[i].z);
    vec2 maat = vec2(1., 1./lengte)/s;   // langere nagels rekken alleen in de lengte
    vec2 q = R*(p-nagel[i].xy)*maat;

    if(abs(q.x)>.95 || abs(q.y)>1.35) continue;  // hier raakt deze nagel of zijn schaduw niets

    // schaduw op het doek: een zachte en een contactschaduw
    float d1 = afstand(R*(p-nagel[i].xy-vec2(.10,-.13)*s)*maat);
    float d2 = afstand(R*(p-nagel[i].xy-vec2(.025,-.035)*s)*maat);
    vec3 schaduw = doekDiep*mix(1.,.45,satijn);
    kleur = mix(kleur, schaduw, .50*(1.-smoothstep(-.20,.15,d1)));
    kleur = mix(kleur, schaduw*.8, .50*(1.-smoothstep(-.05,.09,d2)));

    float d = afstand(q);
    float a = 1.-smoothstep(-px/s, px/s, d);
    if(a<=0.) continue;

    float w = .50*(1.-.22*q.y-.08*q.y*q.y);
    float u = clamp(q.x/w,-1.,1.);
    float rond = smoothstep(-.10,0.,d);
    vec2 nl = vec2(u*.80, q.y*.26 + clamp(q.y*2.,-1.,1.)*rond*.18);
    nl += normalize(q+1e-4)*rond*.12;
    vec2 nw = nl*R;               // terug naar wereldrichting
    vec3 n = normalize(vec3(nw, sqrt(max(1.-dot(nw,nw),.04))));
    vec3 r = reflect(vec3(0.,0.,-1.), n);

    vec3 basis = lak[i];
    if(stijl==1){           // french: roze nagel, rand in de gekozen kleur
      float boog = q.y - (.60 - .44*u*u);  // de lijn loopt aan de zijkanten door naar beneden
      float m = smoothstep(-px/s, px/s, boog);
      basis = mix(vec3(.84,.68,.65), basis, m);
    }

    float nd = clamp(dot(n,L),0.,1.);
    vec3 c = basis*(.50+.62*nd);
    c += basis*basis*.14;

    float groot = paneel(r.xy, vec2(-.50,.50), vec2(.17,.36), .035);
    float smal  = paneel(r.xy, vec2(.66,-.18), vec2(.045,.42), .05);
    float fres = pow(1.-n.z, 3.);

    if(stijl==2){
      float hor = r.y*.9 + r.x*.5;
      vec3 sp = mix(vec3(.33,.29,.30), vec3(.97,.94,.92), smoothstep(-.35,.30,hor));
      sp = mix(sp, vec3(.50,.44,.45), smoothstep(.34,.50,hor)*(1.-smoothstep(.62,.95,hor)));
      c = sp*mix(vec3(1.), basis*1.25, .55);
    }
    c = mix(c, vec3(1.,.985,.97), groot*.62);
    c = mix(c, vec3(1.,.97,.95), smal*.26);
    c += fres*.22*doekLicht;
    c *= 1.-.28*smoothstep(-.06,0.,d);
    kleur = mix(kleur, c, a);
  }

  kleur += (hash(gl_FragCoord.xy)-.5)*.006;
  gl_FragColor = vec4(kleur,1.);
}`;

  const bron = document.createElement("canvas");
  const gl = bron.getContext("webgl", { preserveDrawingBuffer: true, antialias: false });
  let U = null;

  if (gl) {
    const maak = (type, code) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, code);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, maak(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(prog, maak(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.bindAttribLocation(prog, 0, "a");
      gl.vertexAttribPointer(gl.getAttribLocation(prog, "a"), 2, gl.FLOAT, false, 0, 0);
      U = (n) => gl.getUniformLocation(prog, n);
    }
  }

  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

  // scene: { licht, diep, zaad, lengte, stijl, nagels: [[x,y,graden,schaal]], lak: [[r,g,b]] }
  function teken(doel, scene) {
    if (!U) return; // zonder WebGL blijft de effen achtergrond staan
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const b = Math.round(doel.clientWidth * dpr), h = Math.round(doel.clientHeight * dpr);
    if (!b || !h) return;
    if (bron.width !== b || bron.height !== h) { bron.width = b; bron.height = h; }
    if (doel.width !== b || doel.height !== h) { doel.width = b; doel.height = h; }
    gl.viewport(0, 0, b, h);
    gl.uniform2f(U("res"), b, h);
    gl.uniform3fv(U("doekLicht"), rgb(scene.licht));
    gl.uniform3fv(U("doekDiep"), rgb(scene.diep));
    gl.uniform1f(U("lengte"), scene.lengte || 1);
    gl.uniform1f(U("zaad"), scene.zaad || 0);
    gl.uniform1f(U("satijn"), scene.zaad ? 1 : 0); // met zaad: satijn, zonder: effen vlak
    gl.uniform1i(U("stijl"), scene.stijl || 0);
    gl.uniform1i(U("aantal"), scene.nagels.length);
    const pos = new Float32Array(28), lak = new Float32Array(21);
    scene.nagels.forEach(([x, y, hoek, s], i) => {
      pos.set([x, y, (hoek * Math.PI) / 180, s], i * 4);
      lak.set(scene.lak[i % scene.lak.length], i * 3);
    });
    gl.uniform4fv(U("nagel[0]"), pos);
    gl.uniform3fv(U("lak[0]"), lak);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    doel.getContext("2d").drawImage(bron, 0, 0);
  }

  window.Beeld = { teken, rgb };
})();
