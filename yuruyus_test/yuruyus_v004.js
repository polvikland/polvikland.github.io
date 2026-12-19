/* Polvikland Farm · DOĞAL YÜRÜYÜŞ DENEMESİ v004 (19.12.2026; v003 + keçi + yeni ceylan modeli; v002 + tüy görünümü + yumuşatılmış ağırlıklar, ?tuy=0 = eski ışık) – ÇOK TÜRLÜ bağımsız test sahnesi, YALNIZ YEREL.
   v001 (yalnız inek, ONAYLI yürüyüş) üzerine: inek (tasmasız), buzağı, koyun, ceylan – her tür kendi iskeleti + kendi hareket karakteri.
   Oyun motoruna (koy_hayvan3d_v006/v007) DOKUNMAZ. Modeller: Meshy (CC BY 4.0) + Blender iskeleti (meshy_iskelet_v004/v005.py).
   Ortak sistem (v001'den): GPU deri, 3 kemikli bacak IK, yanal sıralı 4 zamanlı adım, basan toynak dünyada sabit, eğime uyum, temas gölgesi.
   Türe özgü: boy, hız, adım frekansı, adım yüksekliği, bacak bükümü, baş/kulak/kuyruk hareketi, davranış olasılıkları,
     sürü (koyunlar birbirine yakın), buzağı annesini izler, ceylan tetikte (başı yüksek, hızlı baş/kulak), hayvanlar birbirine çarpmaz.
   URL: ?kamera=yakin|yan|uzak|oyun|genel  &hayvan=0..N  &hiz  &tohum  &iskelet=1  &iz=1  &olcum=1&olcumSure=sn  &on=sn  &yalniz=inek|buzagi|koyun|ceylan
*/
(function (W) {
  "use strict";
  const Q = new URLSearchParams(W.location.search);
  const MODELLER = W.PV_YURUYUS_MODELLER || {};

  /* ---------------- matematik ---------------- */
  const v3 = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
    lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
  };
  const qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
  const qi = q => [-q[0], -q[1], -q[2], q[3]];
  const qa = (ax, an) => { const s = Math.sin(an / 2), a = v3.norm(ax); return [a[0] * s, a[1] * s, a[2] * s, Math.cos(an / 2)]; };
  function qr(q, v) { const u = [q[0], q[1], q[2]], s = q[3], t = v3.mul(v3.cross(u, v), 2); return v3.add(v3.add(v, v3.mul(t, s)), v3.cross(u, t)); }
  function qFromCols(x, y, z) {
    const m00 = x[0], m10 = x[1], m20 = x[2], m01 = y[0], m11 = y[1], m21 = y[2], m02 = z[0], m12 = z[1], m22 = z[2], tr = m00 + m11 + m22;
    let q;
    if (tr > 0) { const s = Math.sqrt(tr + 1) * 2; q = [(m21 - m12) / s, (m02 - m20) / s, (m10 - m01) / s, s / 4]; }
    else if (m00 > m11 && m00 > m22) { const s = Math.sqrt(1 + m00 - m11 - m22) * 2; q = [s / 4, (m01 + m10) / s, (m02 + m20) / s, (m21 - m12) / s]; }
    else if (m11 > m22) { const s = Math.sqrt(1 + m11 - m00 - m22) * 2; q = [(m01 + m10) / s, s / 4, (m12 + m21) / s, (m02 - m20) / s]; }
    else { const s = Math.sqrt(1 + m22 - m00 - m11) * 2; q = [(m02 + m20) / s, (m12 + m21) / s, s / 4, (m10 - m01) / s]; }
    const l = Math.hypot(q[0], q[1], q[2], q[3]); return q.map(c => c / l);
  }
  function cerceve(d, n) { const x = v3.norm(d); let z = v3.sub(n, v3.mul(x, v3.dot(n, x))); z = v3.norm(z); const y = v3.cross(z, x); return qFromCols(x, y, z); }
  function m4trs(t, q, s) {
    const [x, y, z, w] = q, x2 = x + x, y2 = y + y, z2 = z + z, xx = x * x2, xy = x * y2, xz = x * z2, yy = y * y2, yz = y * z2, zz = z * z2, wx = w * x2, wy = w * y2, wz = w * z2;
    return new Float32Array([(1 - (yy + zz)) * s[0], (xy + wz) * s[0], (xz - wy) * s[0], 0, (xy - wz) * s[1], (1 - (xx + zz)) * s[1], (yz + wx) * s[1], 0, (xz + wy) * s[2], (yz - wx) * s[2], (1 - (xx + yy)) * s[2], 0, t[0], t[1], t[2], 1]);
  }
  function m4m(a, b) { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
  function perspektif(fy, a, n, f) { const t = 1 / Math.tan(fy / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); }
  function orto(hy, a, n, f) { return new Float32Array([1 / (hy * a), 0, 0, 0, 0, 1 / hy, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]); }
  function bak(g, h, u) { const z = v3.norm(v3.sub(g, h)), x = v3.norm(v3.cross(u, z)), y = v3.cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -v3.dot(x, g), -v3.dot(y, g), -v3.dot(z, g), 1]); }
  const kis = (v, a, b) => Math.max(a, Math.min(b, v));
  const yumusa = (cur, hedef, hiz, dt) => cur + (hedef - cur) * (1 - Math.exp(-hiz * dt));
  const yeAci = a => Math.atan2(Math.sin(a), Math.cos(a));
  function tohumlu(s) { let x = (s >>> 0) || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }

  /* ---------------- tür ayarları ----------------
     s: ölçek (model boyu 2.4 × s), vMax: en yüksek yürüme hızı, f0+f1: adım frekansı aralığı (Hz), adimY: [ön, arka] adım yüksekliği (gövde boyuna oranla),
     egim: [ön, arka] salınımda incik bükümü (rad), wMax: dönüş hızı, dav: davranış olasılıkları, bas: baş tepki hızı, kulak: seğirme sıklığı/genliği, kuyruk: dalga genliği */
  const TUR = {
    inek:   {ad: "İnek",   s: 1.00, vMax: 0.55, f0: 0.36, f1: 0.44, adimY: [0.075, 0.060], egim: [1.05, 0.55], wMax: 0.52, beta: 0.78,
             dav: {yuru: 0.28, otla: 0.32, bak: 0.14, su: 0.12, dinlen: 0.14}, bas: 1.6, basSal: 0.045, kulak: [2, 5, 0.4, 0.5], kuyruk: 1.0, otlaEgik: 0.16, otlaMax: 1.0},
    buzagi: {ad: "Buzağı", s: 0.62, vMax: 0.50, f0: 0.50, f1: 0.62, adimY: [0.095, 0.080], egim: [1.15, 0.65], wMax: 0.70, beta: 0.74,
             dav: {yuru: 0.40, otla: 0.12, bak: 0.30, su: 0.04, dinlen: 0.14}, bas: 2.4, basSal: 0.06, kulak: [1.2, 3.5, 0.5, 0.6], kuyruk: 1.3, otlaEgik: 0.10, anne: "inek"},
    koyun:  {ad: "Koyun",  s: 0.56, vMax: 0.40, f0: 0.55, f1: 0.70, adimY: [0.055, 0.050], egim: [0.90, 0.50], wMax: 0.65, beta: 0.76,
             dav: {yuru: 0.24, otla: 0.52, bak: 0.14, su: 0.04, dinlen: 0.06}, bas: 2.0, basSal: 0.035, kulak: [2.5, 6, 0.3, 0.4], kuyruk: 0.5, otlaEgik: 0.10, suru: true},
    ceylan: {ad: "Ceylan", s: 0.45, vMax: 0.70, f0: 0.45, f1: 0.60, adimY: [0.115, 0.095], egim: [1.30, 0.75], wMax: 0.75, beta: 0.72,
             dav: {yuru: 0.30, otla: 0.28, bak: 0.34, su: 0.04, dinlen: 0.04}, bas: 3.2, basSal: 0.03, kulak: [0.8, 2.5, 0.6, 0.7], kuyruk: 1.6, otlaEgik: 0.12, tetik: true},
    keci:   {ad: "Keçi",   s: 0.52, vMax: 0.45, f0: 0.50, f1: 0.65, adimY: [0.070, 0.060], egim: [1.00, 0.55], wMax: 0.70, beta: 0.75,
             dav: {yuru: 0.32, otla: 0.30, bak: 0.24, su: 0.04, dinlen: 0.10}, bas: 2.6, basSal: 0.05, kulak: [1.5, 4, 0.4, 0.5], kuyruk: 1.4, otlaEgik: 0.12}
  };
  const SURU = [["inek", -2, 1, 0.4], ["inek", 3, -4, 2.2], ["buzagi", -3.5, 2.6, 0.2], ["koyun", -5, -3, 1.0], ["koyun", -6.2, -2, 0.8], ["koyun", -5.6, -4.4, 1.3],
                ["ceylan", 5.5, 4.5, -2.5], ["ceylan", 7, 3, -2.0], ["keci", 1, 5.5, -1.0], ["keci", 2.6, 6.8, -0.6]];

  /* ---------------- arazi ---------------- */
  const zemin = (x, z) => 0.22 * Math.sin(0.23 * x + 0.4) * Math.cos(0.19 * z) + 0.10 * Math.sin(0.47 * x + 0.31 * z) + 0.05 * Math.cos(0.8 * z - 0.3 * x);
  const ALAN = 11;
  const YALAK = {x: 4.2, z: 2.6, yon: -0.6, su: 0.42};

  /* ---------------- GLB ---------------- */
  function b64(s) { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; }
  function glbOku(buf) {
    const dv = new DataView(buf); let o = 12, json = null, bin = null;
    while (o < buf.byteLength) { const n = dv.getUint32(o, true), t = dv.getUint32(o + 4, true); if (t === 0x4E4F534A) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, o + 8, n))); else if (t === 0x004E4942) bin = buf.slice(o + 8, o + 8 + n); o += 8 + n; }
    const KAC = {SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16}, TIP = {5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array, 5121: Uint8Array};
    function eris(i, yuzer) {
      const a = json.accessors[i], bv = json.bufferViews[a.bufferView], n = KAC[a.type], T = TIP[a.componentType], bpe = T.BYTES_PER_ELEMENT;
      const bo = (bv.byteOffset || 0) + (a.byteOffset || 0), st = bv.byteStride || n * bpe, out = new T(a.count * n), dvb = new DataView(bin);
      for (let k = 0; k < a.count; k++) for (let c = 0; c < n; c++) { const p = bo + k * st + c * bpe; out[k * n + c] = bpe === 4 ? (T === Float32Array ? dvb.getFloat32(p, true) : dvb.getUint32(p, true)) : bpe === 2 ? dvb.getUint16(p, true) : dvb.getUint8(p); }
      if (yuzer && T !== Float32Array) { const f = new Float32Array(out.length), bol = a.normalized ? (T === Uint8Array ? 255 : 65535) : 1; for (let k = 0; k < out.length; k++) f[k] = out[k] / bol; return f; }
      return out;
    }
    const meshNode = json.nodes.findIndex(n => n.mesh != null && n.skin != null);
    const pr = json.meshes[json.nodes[meshNode].mesh].primitives[0], at = pr.attributes;
    const skin = json.skins[json.nodes[meshNode].skin];
    const mt = json.materials[pr.material], bt = mt.pbrMetallicRoughness.baseColorTexture, im = json.images[json.textures[bt.index].source], ibv = json.bufferViews[im.bufferView];
    return {
      json, P: eris(at.POSITION, true), N: eris(at.NORMAL, true), T: eris(at.TEXCOORD_0, true), J: eris(at.JOINTS_0, true), Wt: eris(at.WEIGHTS_0, true),
      I: eris(pr.indices), joints: skin.joints, IBM: eris(skin.inverseBindMatrices, true),
      resim: new Blob([new Uint8Array(bin, ibv.byteOffset || 0, ibv.byteLength)], {type: im.mimeType})
    };
  }
  // ölçeği modele göm: köşeler, düğüm konumları, ters bağlama matrisi konumları, iskelet bilgisi × s
  function olcekle(G, bilgi, s) {
    for (let i = 0; i < G.P.length; i++) G.P[i] *= s;
    G.json.nodes.forEach(n => { if (n.translation) n.translation = n.translation.map(v => v * s); });
    for (let k = 0; k < G.IBM.length / 16; k++) { G.IBM[k * 16 + 12] *= s; G.IBM[k * 16 + 13] *= s; G.IBM[k * 16 + 14] *= s; }
    const b = JSON.parse(JSON.stringify(bilgi)); b.H *= s; b.L *= s; b.kes *= s;
    Object.values(b.kemik).forEach(k => { k.bas = k.bas.map(v => v * s); k.uc = k.uc.map(v => v * s); });
    return b;
  }

  /* ---------------- iskelet ---------------- */
  const blend = p => [p[0], p[2], -p[1]];
  function iskeletKur(G, bilgi) {
    const nodes = G.json.nodes, ebeveyn = new Array(nodes.length).fill(-1);
    nodes.forEach((n, i) => (n.children || []).forEach(c => { ebeveyn[c] = i; }));
    const sira = []; const gez = i => { sira.push(i); (nodes[i].children || []).forEach(gez); };
    nodes.forEach((n, i) => { if (ebeveyn[i] < 0) gez(i); });
    const ad = {}; nodes.forEach((n, i) => { ad[n.name] = i; });
    const rt = nodes.map(n => n.translation || [0, 0, 0]), rr = nodes.map(n => n.rotation || [0, 0, 0, 1]);
    const S = {nodes, ebeveyn, sira, ad, rt, rr, Gq: nodes.map(() => [0, 0, 0, 1]), Gp: nodes.map(() => [0, 0, 0]), L: rr.map(q => q.slice()), T: rt.map(t => t.slice())};
    S.fk = function (deg) {
      for (const i of sira) {
        const e = ebeveyn[i], pq = e < 0 ? [0, 0, 0, 1] : S.Gq[e], pp = e < 0 ? [0, 0, 0] : S.Gp[e];
        S.L[i] = rr[i].slice(); S.T[i] = rt[i].slice();
        S.Gp[i] = v3.add(pp, qr(pq, S.T[i])); S.Gq[i] = qm(pq, S.L[i]);
        if (deg) deg(i, pq, pp);
      }
    };
    S.kureselAta = (i, pq, hedefQ) => { S.L[i] = qm(qi(pq), hedefQ); S.Gq[i] = hedefQ; };
    S.kayKuresel = (i, pq, pp, ofs) => { S.T[i] = v3.add(rt[i], qr(qi(pq), ofs)); S.Gp[i] = v3.add(pp, qr(pq, S.T[i])); };
    S.fk(null);
    S.Gq0 = S.Gq.map(q => q.slice()); S.Gp0 = S.Gp.map(p => p.slice());
    S.uc0 = {}; Object.keys(bilgi.kemik).forEach(n => { S.uc0[n] = blend(bilgi.kemik[n].uc); });
    S.uyum = v3.len(v3.sub(blend(bilgi.kemik.Hips.bas), S.Gp0[ad.Hips]));
    return S;
  }

  /* ---------------- WebGL ---------------- */
  const cv = document.getElementById("sahne"), gl = cv.getContext("webgl", {antialias: true});
  if (!gl) { document.getElementById("durum").textContent = "WebGL yok"; return; }
  gl.getExtension("OES_element_index_uint");
  function prg(vs, fs) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const loc = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); for (let i = 0; i < n; i++) { const a = gl.getActiveAttrib(p, i); loc[a.name] = gl.getAttribLocation(p, a.name); }
    const u = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < u; i++) { const a = gl.getActiveUniform(p, i); const nm = a.name.replace(/\[0\]$/, ""); loc[nm] = gl.getUniformLocation(p, a.name); }
    return {p, loc};
  }
  const AYDIN = "uniform vec3 u_isik; uniform vec3 u_goz;" +
    "vec3 aydin(vec3 c, vec3 n, vec3 w){ float d = max(dot(n, u_isik), 0.0); float yuk = n.y * 0.5 + 0.5;" +
    " vec3 ort = mix(vec3(0.60, 0.56, 0.44), vec3(0.86, 0.90, 0.98), yuk); float kenar = pow(1.0 - max(dot(n, normalize(u_goz - w)), 0.0), 3.0) * 0.12;" +
    " return min(c * (ort * 0.84 + vec3(1.0, 0.95, 0.84) * d * 0.45) + kenar, vec3(1.0)); }";
  const PH = prg(
    "attribute vec3 a_p; attribute vec3 a_n; attribute vec2 a_t; attribute vec4 a_j; attribute vec4 a_w; uniform mat4 u_vp; uniform mat4 u_m; uniform mat4 u_k[23];" +
    "varying vec3 v_n; varying vec2 v_t; varying vec3 v_w;" +
    "void main(){ mat4 s = u_k[int(a_j.x)] * a_w.x + u_k[int(a_j.y)] * a_w.y + u_k[int(a_j.z)] * a_w.z + u_k[int(a_j.w)] * a_w.w;" +
    " vec4 w = u_m * s * vec4(a_p, 1.0); v_w = w.xyz; v_n = normalize((u_m * s * vec4(a_n, 0.0)).xyz); v_t = a_t; gl_Position = u_vp * w; }",
    "precision mediump float; varying vec3 v_n; varying vec2 v_t; varying vec3 v_w; uniform sampler2D u_tex; uniform float u_tuy;" + AYDIN +
    // v003 TÜY GÖRÜNÜMÜ: (1) dokuya işlenmiş parlak lekeleri bastır, (2) ince tüy taneciği, (3) yumuşak sarmal ışık, (4) beyaz kenar parlaması yerine renkli kadife ışığı
    "float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }" +
    "void main(){ vec3 t = texture2D(u_tex, v_t).rgb; vec3 n = normalize(v_n);" +
    " if (u_tuy < 0.5) { gl_FragColor = vec4(aydin(t, n, v_w), 1.0); return; }" +
    " float l = dot(t, vec3(0.3, 0.59, 0.11)); vec3 ort = t;" +
    " t = mix(t, t * 0.80 + 0.06, smoothstep(0.50, 0.95, l) * 0.7);" +
    " float tane = h(floor(v_t * 1400.0)) * 0.6 + h(floor(v_t * 700.0 + 3.1)) * 0.4; t *= 0.90 + 0.16 * tane;" +
    " float d = max((dot(n, u_isik) + 0.45) / 1.45, 0.0); float yuk = n.y * 0.5 + 0.5; vec3 g = normalize(u_goz - v_w); float ndv = max(dot(n, g), 0.0);" +
    " vec3 amb = mix(vec3(0.58, 0.54, 0.42), vec3(0.84, 0.88, 0.96), yuk);" +
    " vec3 c = t * (amb * 0.70 + vec3(1.0, 0.94, 0.82) * d * 0.52);" +
    " c += ort * pow(1.0 - ndv, 2.2) * 0.22 * (0.6 + 0.4 * d);" +
    " gl_FragColor = vec4(min(c, vec3(1.0)), 1.0); }");
  const PZ = prg(
    "attribute vec3 a_p; attribute vec3 a_c; attribute vec3 a_n; uniform mat4 u_vp; varying vec3 v_c; varying vec3 v_w; varying vec3 v_n;" +
    "void main(){ v_c = a_c; v_w = a_p; v_n = a_n; gl_Position = u_vp * vec4(a_p, 1.0); }",
    "precision mediump float; varying vec3 v_c; varying vec3 v_w; varying vec3 v_n;" + AYDIN + "void main(){ gl_FragColor = vec4(aydin(v_c, normalize(v_n), v_w), 1.0); }");
  const PG = prg(
    "attribute vec2 a_q; uniform mat4 u_vp; uniform vec3 u_mer; uniform vec3 u_ex; uniform vec3 u_ez; varying vec2 v_q;" +
    "void main(){ v_q = a_q; gl_Position = u_vp * vec4(u_mer + u_ex * a_q.x + u_ez * a_q.y, 1.0); }",
    "precision mediump float; varying vec2 v_q; uniform float u_a; void main(){ float r = length(v_q); float k = smoothstep(1.0, 0.15, r); gl_FragColor = vec4(0.10, 0.14, 0.05, k * u_a); }");
  const PC = prg("attribute vec3 a_p; uniform mat4 u_vp; void main(){ gl_Position = u_vp * vec4(a_p, 1.0); gl_PointSize = 7.0; }",
    "precision mediump float; uniform vec3 u_r; void main(){ gl_FragColor = vec4(u_r, 1.0); }");
  const tampon = (d, t) => { const b = gl.createBuffer(); gl.bindBuffer(t || gl.ARRAY_BUFFER, b); gl.bufferData(t || gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
  function ozBagla(P, ad, b, n) { const l = P.loc[ad]; if (l == null || l < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 0, 0); }
  const ISIK = v3.norm([-0.45, 0.8, 0.4]);

  function araziKur() {
    const n = 140, boy = 44, P = [], C = [], N = [], I = [], r = tohumlu(7);
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const x = -boy / 2 + boy * i / n, z = -boy / 2 + boy * j / n, y = zemin(x, z), e = 0.05;
      P.push(x, y, z); const nn = v3.norm([(zemin(x - e, z) - zemin(x + e, z)) / (2 * e), 1, (zemin(x, z - e) - zemin(x, z + e)) / (2 * e)]); N.push(nn[0], nn[1], nn[2]);
      const g = 0.5 + 0.5 * Math.sin(x * 1.7 + Math.sin(z * 1.3) * 2) * Math.cos(z * 1.1), s = r() * 0.06;
      C.push(0.36 + 0.10 * g + s, 0.58 + 0.12 * g + s, 0.20 + 0.05 * g);
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; I.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); }
    return {p: tampon(new Float32Array(P)), c: tampon(new Float32Array(C)), n: tampon(new Float32Array(N)), i: tampon(new Uint32Array(I), gl.ELEMENT_ARRAY_BUFFER), adet: I.length};
  }
  function kutuKur(kutular) {
    const P = [], C = [], N = [], I = [];
    kutular.forEach(([m, h, c, yw]) => {
      const cs = Math.cos(yw), sn = Math.sin(yw), dn = v => [v[0] * cs + v[2] * sn, v[1], -v[0] * sn + v[2] * cs];
      const yuz = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 1, 0], [0, 0, -1]], [[0, 1, 0], [0, 0, 1], [1, 0, 0]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [0, 1, 0], [1, 0, 0]]];
      yuz.forEach(([n, u, v]) => {
        const b = P.length / 3, cnt = [n[0] * h[0], n[1] * h[1], n[2] * h[2]];
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, bb]) => { const p = dn([cnt[0] + u[0] * h[0] * a + v[0] * h[0] * bb, cnt[1] + u[1] * h[1] * a + v[1] * h[1] * bb, cnt[2] + u[2] * h[2] * a + v[2] * h[2] * bb]); P.push(m[0] + p[0], m[1] + p[1], m[2] + p[2]); const nn = dn(n); N.push(nn[0], nn[1], nn[2]); C.push(c[0], c[1], c[2]); });
        I.push(b, b + 1, b + 2, b, b + 2, b + 3);
      });
    });
    return {p: tampon(new Float32Array(P)), c: tampon(new Float32Array(C)), n: tampon(new Float32Array(N)), i: tampon(new Uint32Array(I), gl.ELEMENT_ARRAY_BUFFER), adet: I.length};
  }
  const ARAZI = araziKur();
  const yalakY = zemin(YALAK.x, YALAK.z);
  const ODUN = [0.55, 0.36, 0.2], SU = [0.30, 0.55, 0.75];
  const NESNE = kutuKur([
    [[YALAK.x, yalakY + 0.22, YALAK.z], [0.35, 0.22, 0.9], ODUN, YALAK.yon],
    [[YALAK.x, yalakY + 0.43, YALAK.z], [0.28, 0.01, 0.82], SU, YALAK.yon]
  ].concat(Array.from({length: 28}, (_, k) => { const a = k / 28 * Math.PI * 2, x = Math.cos(a) * (ALAN + 2), z = Math.sin(a) * (ALAN + 2); return [[x, zemin(x, z) + 0.45, z], [0.07, 0.45, 0.07], ODUN, a]; })));
  const KARE = tampon(new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]));

  /* ---------------- tür modelleri ---------------- */
  const TM = {};
  Object.keys(TUR).forEach(tur => {
    const M = MODELLER[tur]; if (!M) return;
    const A = TUR[tur], G = glbOku(b64(M.glb)), bilgi = olcekle(G, M.bilgi, A.s), S = iskeletKur(G, bilgi);
    const MB = {p: tampon(G.P), n: tampon(G.N), t: tampon(G.T), j: tampon(G.J), w: tampon(G.Wt), i: tampon(G.I instanceof Uint32Array ? G.I : new Uint32Array(G.I), gl.ELEMENT_ARRAY_BUFFER), adet: G.I.length};
    const T = {tur, A, G, S, MB, TX: gl.createTexture(), hazir: false, Hb: bilgi.H, Lb: bilgi.L, K: n => S.ad[n]};
    createImageBitmap(G.resim).then(r => { gl.bindTexture(gl.TEXTURE_2D, T.TX); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, r); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); T.hazir = true; });
    T.bacak0 = ["HL", "FL", "HR", "FR"].map((a, k) => {
      const up = T.K(a + "_up"), lo = T.K(a + "_lo"), cn = T.K(a + "_cn");
      const s0 = S.Gp0[up], e0 = S.Gp0[lo], w0 = S.Gp0[cn], h0 = S.uc0[a + "_cn"];
      return {ad: a, on: a[0] === "F", sol: a[1] === "L", up, lo, cn, l1: v3.len(v3.sub(e0, s0)), l2: v3.len(v3.sub(w0, e0)), l3: v3.len(v3.sub(h0, w0)),
        d1: v3.sub(e0, s0), d2: v3.sub(w0, e0), d3: v3.sub(h0, w0), ev: h0.slice(), faz: [0, 0.25, 0.5, 0.75][k]};
    });
    T.HOOFY = Math.min(...T.bacak0.map(b => b.ev[1]));
    T.BAS = T.K("Head");
    T.burunYerel = qr(qi(S.Gq0[T.BAS]), v3.sub(S.uc0.Head, S.Gp0[T.BAS]));
    T.boyX = T.bacak0[1].ev[0] - T.bacak0[0].ev[0];
    T.r = T.Lb * 0.36;                                  // çarpışma yarıçapı
    TM[tur] = T;
  });

  /* ---------------- hayvan durumu ---------------- */
  const tohum0 = Number(Q.get("tohum")) || 3, yalniz = Q.get("yalniz");
  const HAYVAN = [];
  SURU.forEach(([tur, x, z, yaw], k) => {
    if (!TM[tur] || (yalniz && yalniz !== tur)) return;
    const T = TM[tur], c = {T, A: T.A, tur, r: tohumlu(tohum0 * 977 + k * 131), x, z, yaw, v: 0, w: 0, faz: 0.9 - k * 0.37, f: 0.6, zorDurum: null,
      dav: {tip: "bak", sure: 1, t: 0}, bas: {yaw: 0, pit: 0, hedYaw: 0, hedPit: 0, otla: 0, otlaHed: 0}, kulak: [{t: 3}, {t: 4}],
      kuy: {a: 0, flik: 0, ft: 3}, govde: {pit: 0, rol: 0, y: 0}, zaman: k * 1.7, km: new Float32Array(23 * 16),
      olc: {kayma: 0, havada: 0, gomulme: 0, adim: 0, kare: 0, ulasmaz: 0}};
    c.B = T.bacak0.map(b => Object.assign({}, b, {durum: "bas", ayak: null, kalk: null, in: null, s: 0, tsw: 0.5, egim: 0, hata: 0, asim: 0}));
    c.faz = ((c.faz % 1) + 1) % 1;
    HAYVAN.push(c);
  });
  const ileri = yaw => [Math.cos(yaw), 0, -Math.sin(yaw)];
  const dunyaya = (c, p) => { const cs = Math.cos(c.yaw), sn = Math.sin(c.yaw); return [c.x + p[0] * cs + p[2] * sn, p[1], c.z - p[0] * sn + p[2] * cs]; };
  const modele = (c, w, yZemin) => { const dx = w[0] - c.x, dz = w[2] - c.z, cs = Math.cos(c.yaw), sn = Math.sin(c.yaw); return [dx * cs - dz * sn, w[1] - yZemin, dx * sn + dz * cs]; };
  function evDunya(c, b, x, z, yaw) { const cs = Math.cos(yaw), sn = Math.sin(yaw), p = [x + b.ev[0] * cs + b.ev[2] * sn, 0, z - b.ev[0] * sn + b.ev[2] * cs]; p[1] = zemin(p[0], p[2]) + c.T.HOOFY; return p; }
  HAYVAN.forEach(c => c.B.forEach(b => { b.ayak = evDunya(c, b, c.x, c.z, c.yaw); }));

  /* ---------------- davranış ---------------- */
  const DAVSURE = {yuru: [5, 9], bak: [3, 6], otla: [7, 13], su: [5, 8], dinlen: [6, 10]};
  function bosYer(c, hx, hz) {
    if (Math.hypot(hx, hz) > ALAN - 1.5) return false;
    if (Math.hypot(hx - YALAK.x, hz - YALAK.z) < 1.4 + c.T.Lb * 0.5) return false;
    return !HAYVAN.some(o => o !== c && Math.hypot(o.x - hx, o.z - hz) < (o.T.r + c.T.r) * 1.6);
  }
  function yeniDav(c) {
    const A = c.A; let tip = c.zorDurum;
    if (!tip) { let r = c.r(), top = 0; for (const [k, p] of Object.entries(A.dav)) { top += p; if (r < top) { tip = k; break; } } tip = tip || "bak"; }
    const [a, b] = DAVSURE[tip]; const d = {tip, sure: a + (b - a) * c.r(), hedef: null, varis: false, t: 0};
    if (tip === "yuru") {
      let mx = 0, mz = 0, yaricap = ALAN - 3;
      const anne = A.anne && HAYVAN.find(o => o.tur === A.anne);
      const suru = A.suru && HAYVAN.filter(o => o.tur === c.tur && o !== c);
      if (anne) { mx = anne.x; mz = anne.z; yaricap = 2.2; }
      else if (suru && suru.length) { mx = suru.reduce((s, o) => s + o.x, 0) / suru.length; mz = suru.reduce((s, o) => s + o.z, 0) / suru.length; yaricap = 3.0; if (c.r() < 0.3) { mx *= 0.6; mz *= 0.6; yaricap = 5; } }
      for (let k = 0; k < 30; k++) { const ang = c.r() * Math.PI * 2, rr = (anne ? 1.2 : 1.5) + c.r() * (yaricap - 1), hx = mx + Math.cos(ang) * rr, hz = mz + Math.sin(ang) * rr; if (Math.hypot(hx - c.x, hz - c.z) > c.T.Lb * 1.2 && bosYer(c, hx, hz)) { d.hedef = [hx, hz]; break; } }
      if (!d.hedef) d.hedef = [c.x * 0.5, c.z * 0.5];
      d.sure = 40;
    }
    if (tip === "su") {
      const bas = c.T.S.uc0.Head[0];                  // burnun model x'i
      const f = ileri(YALAK.yon), yanY = [f[2], 0, -f[0]], kayd = (HAYVAN.indexOf(c) % 3 - 1) * 0.55;
      d.hedef = [YALAK.x - f[0] * (bas + 0.2) + yanY[0] * kayd, YALAK.z - f[2] * (bas + 0.2) + yanY[2] * kayd]; d.bakYaw = YALAK.yon; d.sure = 50;
      if (HAYVAN.some(o => o !== c && o.dav.tip === "su")) { d.tip = "otla"; d.sure = 6; }
    }
    c.dav = d;
  }
  function davIsle(c, dt) {
    const d = c.dav, A = c.A, T = c.T; d.t += dt; d.sure -= dt;
    // duran hayvan biri çok yaklaştıysa birkaç adım uzaklaşır (kimse kimsenin içine girmez)
    if (d.tip !== "yuru" && !(d.tip === "su" && !d.varis) && d.t > 0.8 && !c.zorDurum) {
      const o = HAYVAN.find(o => o !== c && Math.hypot(o.x - c.x, o.z - c.z) < (o.T.r + T.r) * 0.95);
      if (o) { const ux = c.x - o.x, uz = c.z - o.z, l = Math.hypot(ux, uz) || 1; c.dav = {tip: "yuru", sure: 12, t: 0, varis: false, hedef: [c.x + ux / l * (o.T.r + T.r) * 1.2, c.z + uz / l * (o.T.r + T.r) * 1.2]}; return; }
    }
    let vHed = 0, yawHed = null;
    if ((d.tip === "yuru" || d.tip === "su") && d.hedef && !d.varis) {
      let dx = d.hedef[0] - c.x, dz = d.hedef[1] - c.z; const mes = Math.hypot(dx, dz);
      // diğer hayvanlardan kaçın (önündeyse yana sap)
      let ix = dx / (mes || 1), iz = dz / (mes || 1), yavas = 1;
      HAYVAN.forEach(o => {
        if (o === c) return; const ox = o.x - c.x, oz = o.z - c.z, od = Math.hypot(ox, oz), sinir = (o.T.r + T.r) * 1.9;
        if (od < sinir && od > 1e-3) {
          const onde = (ox * ix + oz * iz) / od; if (onde < -0.5 && od > sinir * 0.6) return;
          const g = (sinir - od) / sinir; ix -= ox / od * g * 2.6; iz -= oz / od * g * 2.6; if (onde > 0.3 && od < sinir * 0.75) yavas = Math.min(yavas, 0.25);
        }
      });
      yawHed = Math.atan2(-iz, ix); const fark = Math.abs(yeAci(yawHed - c.yaw));
      vHed = kis(mes * 0.5, 0, A.vMax) * kis(1.25 - fark, 0.15, 1) * yavas;
      if (mes < 0.3 * A.s + 0.05) { d.varis = true; d.sure = d.tip === "su" ? 5 + 3 * c.r() : 0.1; }
    }
    if (d.tip === "su" && d.varis) yawHed = d.bakYaw;
    if (d.tip === "otla" && d.t > 2 && (d.t % 5) < 1.4) vHed = 0.12 * A.s;
    let wHed = 0;
    const wMax = (0.22 + 0.30 * kis(c.v / A.vMax, 0, 1)) * A.wMax / 0.52;
    if (yawHed != null) wHed = kis(yeAci(yawHed - c.yaw) * 1.2, -wMax, wMax) * (d.tip === "su" && d.varis ? 0.6 : 1);
    const geri = Math.max(...c.B.map(x => x.durum === "bas" ? (x.hata || 0) : 0));
    if (geri > 0.30 * A.s) vHed *= 0.45;
    const ivV = 0.28 * Math.sqrt(A.s) * (A.tetik ? 1.4 : 1), ivW = 0.9 * A.wMax / 0.52;
    c.w += kis(wHed - c.w, -ivW * dt, ivW * dt);
    c.v += kis(vHed - c.v, -ivV * dt, ivV * dt);
    const b = c.bas;
    if (d.tip === "bak" || d.tip === "dinlen") {
      if (!d.bt || d.t > d.bt) {
        d.bt = d.t + (A.tetik ? 0.7 + c.r() * 1.4 : 1.5 + c.r() * 2.5);
        b.hedYaw = (c.r() - 0.5) * (d.tip === "bak" ? (A.tetik ? 1.6 : 1.3) : 0.5);
        b.hedPit = d.tip === "dinlen" ? 0.22 : A.tetik ? -0.18 - c.r() * 0.12 : (c.r() - 0.6) * 0.3;
      }
    } else if (d.tip === "yuru" || (d.tip === "su" && !d.varis)) { b.hedYaw = kis(c.w * 0.9, -0.5, 0.5); b.hedPit = A.tetik ? -0.08 : 0.05; }
    b.otlaHed = (d.tip === "otla" && d.t > 0.6) || (d.tip === "su" && d.varis) ? 1 : 0;
    if (b.otlaHed) {
      b.hedYaw = Math.sin(d.t * 0.5) * 0.12;
      if (A.tetik && (d.t % 4.5) > 3.6) b.otlaHed = 0;   // ceylan otlarken ara sıra başını kaldırıp etrafı kollar
    }
    if (d.sure <= 0) yeniDav(c);
  }

  /* ---------------- yürüyüş + IK ---------------- */
  function yuruIsle(c, dt) {
    const A = c.A, T = c.T, B = c.B, HOOFY = T.HOOFY, Hb = T.Hb;
    c.yaw += c.w * dt; const fw = ileri(c.yaw); c.x += fw[0] * c.v * dt; c.z += fw[2] * c.v * dt;
    const vOran = kis(c.v / A.vMax, 0, 1);
    c.f = A.f0 + A.f1 * Math.max(vOran, kis(Math.abs(c.w) / A.wMax, 0, 1) * 0.7);
    const beta = A.beta - 0.12 * vOran;
    const tsw = (1 - beta) / c.f, tst = beta / c.f;
    const esik = 0.16 * A.s, acilEsik = 0.30 * A.s, kucuk = 0.03 * A.s;
    let gerek = 0;
    B.forEach(b => { const ev = evDunya(c, b, c.x, c.z, c.yaw); b.hata = Math.hypot(ev[0] - b.ayak[0], ev[2] - b.ayak[2]); if (b.durum === "bas" && b.hata > esik) gerek++; });
    const yurur = c.v > 0.04 * A.s || Math.abs(c.w) > 0.05;
    if (yurur || gerek || B.some(b => b.durum === "sal")) {
      const f0 = c.faz; c.faz += c.f * dt;
      B.forEach(b => {
        const a0 = (f0 + b.faz) % 1, a1 = (c.faz + b.faz) % 1;
        const sal = B.filter(x => x.durum === "sal").length, komsuSal = B.some(x => x !== b && x.durum === "sal" && (x.sol === b.sol || x.on === b.on));
        const acil = b.durum === "bas" && b.hata > acilEsik && sal < 2 && !komsuSal;
        if (b.durum === "bas" && (acil || (a1 < a0 && (yurur || b.hata > esik) && !(b.hata < kucuk && !yurur)))) {
          const Ts = tsw, px = c.x + fw[0] * c.v * Ts, pz = c.z + fw[2] * c.v * Ts, py = c.yaw + c.w * Ts;
          const ev = evDunya(c, b, px, pz, py), fT = ileri(py), ileriPay = c.v * tst * 0.5;
          b.in = [ev[0] + fT[0] * ileriPay, 0, ev[2] + fT[2] * ileriPay]; b.in[1] = zemin(b.in[0], b.in[2]) + HOOFY;
          b.kalk = b.ayak.slice(); b.durum = "sal"; b.s = 0; b.tsw = Ts; c.olc.adim++;
        }
      });
    }
    B.forEach(b => {
      if (b.durum !== "sal") return;
      b.s += dt / b.tsw;
      if (b.s >= 1) { b.s = 1; b.durum = "bas"; b.ayak = b.in.slice(); b.egim = 0; return; }
      const u = 0.5 - 0.5 * Math.cos(Math.PI * b.s), yuks = A.adimY[b.on ? 0 : 1] * Hb * Math.pow(Math.sin(Math.PI * b.s), 0.85) * kis(Math.hypot(b.in[0] - b.kalk[0], b.in[2] - b.kalk[2]) / (0.25 * A.s), 0.35, 1);
      const p = v3.lerp(b.kalk, b.in, u); p[1] = zemin(p[0], p[2]) + HOOFY + yuks; b.ayak = p;
      b.egim = A.egim[b.on ? 0 : 1] * Math.sin(Math.PI * Math.min(1, b.s * 1.25));
    });
    const evler = B.map(b => evDunya(c, b, c.x, c.z, c.yaw));
    const yOn = (evler[1][1] + evler[3][1]) / 2, yArka = (evler[0][1] + evler[2][1]) / 2;
    const pitHed = Math.atan2(yOn - yArka, T.boyX), yOrt = (yOn + yArka) / 2 - HOOFY;
    const salSol = B.filter(b => b.durum === "sal" && b.sol).length, salSag = B.filter(b => b.durum === "sal" && !b.sol).length;
    const yuk = B.reduce((a, b) => a + (b.durum === "sal" ? Math.sin(Math.PI * b.s) : 0), 0);
    c.govde.pit = yumusa(c.govde.pit, pitHed, 4, dt);
    c.govde.rol = yumusa(c.govde.rol, (salSol - salSag) * 0.025 + (yurur ? 0 : Math.sin(c.zaman * 0.35) * 0.012), 5, dt);
    c.govde.yuks = yumusa(c.govde.yuks || 0, -0.012 * Hb * yuk * vOran, 8, dt);
    c.govde.yan = yumusa(c.govde.yan || 0, ((salSol - salSag) * 0.012 + (yurur ? 0 : Math.sin(c.zaman * 0.35) * 0.01)) * A.s, 4, dt);
    const asim = Math.max(...B.map(x => x.asim || 0));
    c.govde.ek = yumusa(c.govde.ek || 0, -asim * 1.3, 10, dt);
    // yumuşak ayrılma: iki hayvan iç içe geçmeye başlarsa gövdeler yavaşça birbirinden uzaklaşır (ayaklar IK ile yetişir)
    HAYVAN.forEach(o => { if (o === c) return; const ox = c.x - o.x, oz = c.z - o.z, od = Math.hypot(ox, oz) || 1e-3, en = (o.T.r + T.r) * 0.75;
      if (od < en) { const itme = Math.min(0.25 * A.s, (en - od)) * 1.5 * dt; c.x += ox / od * itme; c.z += oz / od * itme; } });
    c.yZemin = zemin(c.x, c.z); c.govde.y = yOrt - c.yZemin;
  }

  function kulakKuyruk(c, dt) {
    const [k0, k1, g0, g1] = c.A.kulak;
    c.kulak.forEach(k => { k.t -= dt; if (k.t < 0) { k.t = k0 + c.r() * k1; k.dur = 0; k.yon = c.r() < 0.5 ? 1 : -1; k.guc = g0 + c.r() * g1; } k.dur = (k.dur || 0) + dt; k.a = k.dur < 0.45 ? Math.sin(k.dur / 0.45 * Math.PI) * (k.guc || 0) * (k.yon || 1) : 0; });
    const t = c.kuy; t.ft -= dt; if (t.ft < 0) { t.ft = (c.A.tetik ? 1.2 : 2.5) + c.r() * 6; t.flik = 1; t.fyon = c.r() < 0.5 ? 1 : -1; }
    t.flik = Math.max(0, t.flik - dt * (c.A.tetik ? 2.2 : 1.1));
    t.a = yumusa(t.a, -c.w * 0.9, 2, dt);
  }

  function pozla(c) {
    const T = c.T, S = T.S, A = c.A, K = T.K, B = c.B, Hb = T.Hb;
    const DQ = i => qm(S.Gq[i], qi(S.Gq0[i]));
    const yukari = [0, 1, 0], ileriM = [1, 0, 0], yanM = [0, 0, 1];
    const govdeQ = qm(qa(yanM, c.govde.pit - A.otlaEgik * c.bas.otla), qa(ileriM, c.govde.rol));
    const b = c.bas, t = c.zaman, yurur = c.v > 0.04 * A.s;
    const basSall = yurur ? Math.sin(c.faz * Math.PI * 4 + 0.6) * A.basSal * kis(c.v / A.vMax, 0, 1) : 0;
    const cig = b.otla > 0.6 ? Math.max(0, Math.sin(t * 7.5)) * 0.05 : 0;
    const egik = b.otla * (b.otlaAci || 1.0);
    S.fk((i, pq, pp) => {
      const n = S.nodes[i].name;
      if (n === "Hips") {
        S.kayKuresel(i, pq, pp, [0, c.govde.y + (c.govde.yuks || 0) + (c.govde.ek || 0) - 0.035 * Hb, c.govde.yan || 0]);
        S.kureselAta(i, pq, qm(govdeQ, S.Gq[i]));
      } else if (n === "Chest") {
        S.kureselAta(i, pq, qm(qa(ileriM, -c.govde.rol * 0.6), S.Gq[i]));
      } else if (n === "Neck1" || n === "Neck2" || n === "Head") {
        // otlama bükümü çoğunlukla boyun dibinden (Neck1); baş ve kulak/boynuz kafatasıyla birlikte, kopmadan döner
        const pay = n === "Neck1" ? 0.72 : n === "Neck2" ? 0.22 : 0.10, payBak = n === "Neck1" ? 0.5 : n === "Neck2" ? 0.25 : 0.25;
        const up = qr(DQ(K("Hips")), yukari), ilr = qr(DQ(K("Hips")), ileriM), eks = v3.cross(up, ilr);
        const pit = (egik + basSall) * pay * 1.12 + b.pit * payBak + (n === "Head" ? cig : 0);
        S.kureselAta(i, pq, qm(qa(up, b.yaw * payBak), qm(qa(eks, pit), S.Gq[i])));
      } else if (n === "EarL" || n === "EarR") {
        const k = c.kulak[n === "EarL" ? 0 : 1], ilr = qr(DQ(T.BAS), [1, 0, 0]), yanB = qr(DQ(T.BAS), [0, 0, 1]);
        // baş eğilince kulaklar yerçekimiyle sarkar (dimdik havaya kalkmaz)
        const sark = -(b.pit + egik) * 0.55;
        S.kureselAta(i, pq, qm(qa(ilr, (k.a || 0) * (n === "EarL" ? 1 : -1)), qm(qa(yanB, sark * 0), S.Gq[i])));
      } else if (n.startsWith("Tail")) {
        const k = +n[4], up = qr(DQ(K("Hips")), yukari), yan = qr(DQ(K("Hips")), yanM);
        const dalga = (Math.sin(t * 1.6 - k * 0.7) * 0.10 + Math.sin(t * 0.63 + 1.3) * 0.06) * A.kuyruk;
        const flik = c.kuy.flik > 0 ? Math.sin((1 - c.kuy.flik) * Math.PI * 3 - k * 0.8) * 0.55 * c.kuy.flik * c.kuy.fyon * A.kuyruk : 0;
        S.kureselAta(i, pq, qm(qa(up, (dalga + flik + c.kuy.a * 0.4) * (0.5 + 0.35 * k)), qm(qa(yan, (yurur ? -0.05 : 0) * k), S.Gq[i])));
      } else if (n.endsWith("_up")) {
        legIK(c, B.find(x => x.up === i), i, pq, DQ(K("Hips")));
      } else if (n.endsWith("_lo") || n.endsWith("_cn")) {
        const bc = B.find(x => x.lo === i || x.cn === i);
        S.kureselAta(i, pq, n.endsWith("_lo") ? bc.qLo : bc.qCn);
      }
    });
    B.forEach(bc => { bc.fk = v3.add(S.Gp[bc.cn], qr(S.Gq[bc.cn], qr(qi(S.Gq0[bc.cn]), bc.d3))); });
    c.burunM = v3.add(S.Gp[T.BAS], qr(S.Gq[T.BAS], T.burunYerel));
    T.G.joints.forEach((ni, k) => { c.km.set(m4m(m4trs(S.Gp[ni], S.Gq[ni], [1, 1, 1]), T.G.IBM.subarray(k * 16, k * 16 + 16)), k * 16); });
    if (c.iskeletIste) {
      const L = [];
      S.sira.forEach(i => { const e = S.ebeveyn[i]; if (e >= 0 && T.G.joints.indexOf(e) >= 0 && T.G.joints.indexOf(i) >= 0) L.push(...dunyaya(c, v3.add(S.Gp[e], [0, c.yZemin, 0])), ...dunyaya(c, v3.add(S.Gp[i], [0, c.yZemin, 0]))); });
      B.forEach(bc => L.push(...dunyaya(c, v3.add(S.Gp[bc.cn], [0, c.yZemin, 0])), ...dunyaya(c, v3.add(bc.fk, [0, c.yZemin, 0]))));
      c.iskeletCizgi = L;
    }
  }
  function legIK(c, bc, i, pq, hq) {
    const S = c.T.S, Sx = S.Gp[i], fM = qr(hq, [1, 0, 0]), nM = qr(hq, [0, 0, 1]);
    const T = modele(c, bc.ayak, c.yZemin);
    const c0 = v3.norm(qr(hq, bc.d3));
    let cdir = v3.norm(v3.sub(v3.mul(c0, Math.cos(bc.egim)), v3.mul(fM, Math.sin(bc.egim))));
    const mx = bc.l1 + bc.l2 - 1e-4, mn = Math.abs(bc.l1 - bc.l2) + 1e-3, rahat = mx * 0.985;
    const dST = v3.norm(v3.sub(T, Sx));
    bc.asim = bc.durum === "bas" || bc.s > 0.8 ? Math.max(0, v3.len(v3.sub(T, Sx)) - (bc.l1 + bc.l2 + bc.l3) * 0.975) : 0;
    if (v3.len(v3.sub(v3.sub(T, v3.mul(cdir, bc.l3)), Sx)) > rahat) {
      for (let k = 1; k <= 20; k++) { const cd = v3.norm(v3.lerp(cdir, dST, k / 20)); if (v3.len(v3.sub(v3.sub(T, v3.mul(cd, bc.l3)), Sx)) <= rahat || k === 20) { cdir = cd; break; } }
    }
    const Wt = v3.sub(T, v3.mul(cdir, bc.l3));
    const D = v3.sub(Wt, Sx), dir = v3.norm(D); let dist = v3.len(D);
    if (dist > mx) { c.olc.ulasmaz = Math.max(c.olc.ulasmaz, dist - mx); if (dist - mx > 0.005) c.olc.ulKare = (c.olc.ulKare || 0) + 1; dist = mx; }
    dist = Math.max(dist, mn);
    const a = (bc.l1 * bc.l1 - bc.l2 * bc.l2 + dist * dist) / (2 * dist), h = Math.sqrt(Math.max(0, bc.l1 * bc.l1 - a * a));
    let pole = bc.on ? v3.mul(fM, -1) : fM; pole = v3.norm(v3.sub(pole, v3.mul(dir, v3.dot(pole, dir))));
    const E = v3.add(v3.add(Sx, v3.mul(dir, a)), v3.mul(pole, h)), Wr = v3.add(Sx, v3.mul(dir, dist));
    const hedef = (d0, dNew, b0) => qm(qm(cerceve(dNew, nM), qi(cerceve(d0, [0, 0, 1]))), S.Gq0[b0]);
    S.kureselAta(i, pq, hedef(bc.d1, v3.sub(E, Sx), bc.up));
    bc.qLo = hedef(bc.d2, v3.sub(Wr, E), bc.lo);
    bc.qCn = hedef(bc.d3, cdir, bc.cn);
  }

  function basIsle(c, dt) {
    const b = c.bas, A = c.A;
    b.yaw = yumusa(b.yaw, b.hedYaw, A.bas, dt); b.pit = yumusa(b.pit, b.hedPit, A.bas, dt);
    b.otla = yumusa(b.otla, b.otlaHed, 1.3 * Math.sqrt(A.bas / 1.6), dt);
    if (b.otla > 0.3 && c.burunM) {
      const su = c.dav.tip === "su", w = dunyaya(c, c.burunM);
      const hedefY = su ? yalakY + YALAK.su - 0.02 - c.yZemin : zemin(w[0], w[2]) - c.yZemin + 0.04 * A.s;
      b.otlaAci = kis((b.otlaAci || 1) + (c.burunM[1] - hedefY) * 1.5 / A.s * dt, 0.4, A.otlaMax || 1.0);   // toplam boyun+baş bükümü ≈ 1.12 × bu değer (rad); fazlası başı ters çevirir
    }
  }

  function olc(c) {
    let kay = 0, hav = 0, gom = 0;
    c.B.forEach(bc => {
      if (bc.durum !== "bas") return;
      const w = dunyaya(c, [bc.fk[0], bc.fk[1] + c.yZemin, bc.fk[2]]);
      kay = Math.max(kay, Math.hypot(w[0] - bc.ayak[0], w[2] - bc.ayak[2]));
      const dz = w[1] - (zemin(w[0], w[2]) + c.T.HOOFY); hav = Math.max(hav, dz); gom = Math.max(gom, -dz);
    });
    c.olc.kayma = Math.max(c.olc.kayma, kay); c.olc.havada = Math.max(c.olc.havada, hav); c.olc.gomulme = Math.max(c.olc.gomulme, gom); c.olc.kare++;
    if (kay > 0.005) c.olc.kayKare = (c.olc.kayKare || 0) + 1;
    c.olc.anlik = {kay, hav, gom};
    // hayvanlar arası en yakın mesafe (çarpışma denetimi)
    HAYVAN.forEach(o => { if (o !== c) { const d = Math.hypot(o.x - c.x, o.z - c.z) / (o.T.r + c.T.r); c.olc.yakin = Math.min(c.olc.yakin == null ? 9 : c.olc.yakin, d); } });
  }

  function adim(c, dt) { c.zaman += dt; davIsle(c, dt); yuruIsle(c, dt); basIsle(c, dt); kulakKuyruk(c, dt); pozla(c); olc(c); }
  HAYVAN.forEach(c => { yeniDav(c); adim(c, 1 / 60); });

  /* ---------------- kamera + çizim ---------------- */
  let kamera = Q.get("kamera") || "yakin", hiz = Number(Q.get("hiz")) || 1, iskeletGoster = Q.get("iskelet") === "1", izGoster = Q.get("iz") === "1";
  let secili = kis(Number(Q.get("hayvan")) || 0, 0, Math.max(0, HAYVAN.length - 1));
  const izler = [];
  const camDur = {p: null, h: null};
  function kameraMat(c, aspect, dt) {
    const s = c.A.s, fw = ileri(c.yaw), yan = [fw[2], 0, -fw[0]], mer = [c.x, c.yZemin + 1.0 * s, c.z];
    let goz, hedef = mer, P;
    if (kamera === "yan") { goz = v3.add(mer, v3.add(v3.mul(yan, -6.2 * s), [0, 0.15 * s, 0])); P = perspektif(0.6, aspect, 0.05, 200); }
    else if (kamera === "uzak") { goz = v3.add(mer, v3.add(v3.mul(fw, -7), v3.add(v3.mul(yan, -12), [0, 9, 0]))); P = perspektif(0.55, aspect, 0.1, 300); }
    else if (kamera === "genel") { hedef = [0, 0, 0]; goz = [-4, 15, 19]; P = perspektif(0.75, aspect, 0.1, 300); }
    else if (kamera === "oyun") { const el = Math.asin(0.625), az = Math.PI / 4, d = 30; goz = v3.add(mer, [Math.cos(el) * Math.sin(az) * d, Math.sin(el) * d, Math.cos(el) * Math.cos(az) * d]); P = orto(4.5, aspect, 0.1, 200); }
    else { goz = v3.add(mer, v3.add(v3.mul(fw, 2.2 * s), v3.add(v3.mul(yan, -3.6 * s), [0, 0.9 * s, 0]))); P = perspektif(0.75, aspect, 0.05, 200); }
    if (!camDur.p || kamera !== camDur.k || c !== camDur.c) { camDur.p = goz; camDur.h = hedef; camDur.k = kamera; camDur.c = c; }
    camDur.p = v3.lerp(camDur.p, goz, 1 - Math.exp(-2.5 * dt)); camDur.h = v3.lerp(camDur.h, hedef, 1 - Math.exp(-4 * dt));
    return {vp: m4m(P, bak(camDur.p, camDur.h, [0, 1, 0])), goz: camDur.p};
  }
  function leke(x, z, rx, rz, a, f) {
    const y = zemin(x, z) + 0.01; gl.uniform3fv(PG.loc.u_mer, [x, y, z]);
    const ex = v3.mul(f, rx), ez = v3.mul([f[2], 0, -f[0]], rz); ex[1] = zemin(x + ex[0], z + ex[2]) - y + 0.01; ez[1] = zemin(x + ez[0], z + ez[2]) - y + 0.01;
    gl.uniform3fv(PG.loc.u_ex, ex); gl.uniform3fv(PG.loc.u_ez, ez); gl.uniform1f(PG.loc.u_a, a); gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
  function ciz(dt) {
    const w = cv.clientWidth * (W.devicePixelRatio || 1), h = cv.clientHeight * (W.devicePixelRatio || 1);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0.78, 0.88, 0.96, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
    const sc = HAYVAN[secili]; if (!sc) return;
    const {vp, goz} = kameraMat(sc, cv.width / cv.height, dt);
    gl.useProgram(PZ.p); gl.uniformMatrix4fv(PZ.loc.u_vp, false, vp); gl.uniform3fv(PZ.loc.u_isik, ISIK); gl.uniform3fv(PZ.loc.u_goz, goz);
    [ARAZI, NESNE].forEach(o => { ozBagla(PZ, "a_p", o.p, 3); ozBagla(PZ, "a_c", o.c, 3); ozBagla(PZ, "a_n", o.n, 3); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, o.i); gl.drawElements(gl.TRIANGLES, o.adet, gl.UNSIGNED_INT, 0); });
    // temas gölgeleri
    gl.useProgram(PG.p); gl.uniformMatrix4fv(PG.loc.u_vp, false, vp); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -2); ozBagla(PG, "a_q", KARE, 2);
    HAYVAN.forEach(c => {
      const s = c.A.s, fw = ileri(c.yaw), gm = dunyaya(c, [-0.15 * s, 0, 0]);
      leke(gm[0], gm[2], 1.25 * s, 0.55 * s * (c.tur === "koyun" ? 1.3 : 1), 0.32, fw);
      c.B.forEach(bc => { const ws = dunyaya(c, [bc.fk[0], 0, bc.fk[2]]), yuk = bc.ayak[1] - zemin(bc.ayak[0], bc.ayak[2]) - c.T.HOOFY; leke(ws[0], ws[2], 0.13 * s, 0.11 * s, 0.5 * kis(1 - yuk / (0.15 * s), 0.15, 1), fw); });
    });
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(true); gl.disable(gl.BLEND);
    // hayvanlar
    gl.useProgram(PH.p); gl.uniformMatrix4fv(PH.loc.u_vp, false, vp); gl.uniform3fv(PH.loc.u_isik, ISIK); gl.uniform3fv(PH.loc.u_goz, goz);
    gl.activeTexture(gl.TEXTURE0); gl.uniform1i(PH.loc.u_tex, 0); gl.uniform1f(PH.loc.u_tuy, Q.get("tuy") === "0" ? 0 : 1);
    Object.values(TM).forEach(T => {
      if (!T.hazir) return;
      const MB = T.MB;
      ozBagla(PH, "a_p", MB.p, 3); ozBagla(PH, "a_n", MB.n, 3); ozBagla(PH, "a_t", MB.t, 2); ozBagla(PH, "a_j", MB.j, 4); ozBagla(PH, "a_w", MB.w, 4);
      gl.bindTexture(gl.TEXTURE_2D, T.TX); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, MB.i);
      HAYVAN.forEach(c => {
        if (c.T !== T) return;
        gl.uniformMatrix4fv(PH.loc.u_m, false, m4trs([c.x, c.yZemin, c.z], qa([0, 1, 0], c.yaw), [1, 1, 1]));
        gl.uniformMatrix4fv(PH.loc.u_k, false, c.km);
        gl.drawElements(gl.TRIANGLES, MB.adet, gl.UNSIGNED_INT, 0);
      });
    });
    [PH.loc.a_j, PH.loc.a_w, PH.loc.a_t].forEach(l => { if (l != null && l >= 0) gl.disableVertexAttribArray(l); });
    if (iskeletGoster || izGoster) {
      gl.useProgram(PC.p); gl.uniformMatrix4fv(PC.loc.u_vp, false, vp); gl.disable(gl.DEPTH_TEST);
      if (iskeletGoster && sc.iskeletCizgi) { const b = tampon(new Float32Array(sc.iskeletCizgi)); ozBagla(PC, "a_p", b, 3); gl.uniform3fv(PC.loc.u_r, [1, 0.15, 0.55]); gl.drawArrays(gl.LINES, 0, sc.iskeletCizgi.length / 3); gl.drawArrays(gl.POINTS, 0, sc.iskeletCizgi.length / 3); gl.deleteBuffer(b); }
      if (izGoster && izler.length) { const b = tampon(new Float32Array(izler.flat())); ozBagla(PC, "a_p", b, 3); gl.uniform3fv(PC.loc.u_r, [0.95, 0.2, 0.1]); gl.drawArrays(gl.POINTS, 0, izler.length); gl.deleteBuffer(b); }
      gl.enable(gl.DEPTH_TEST);
    }
  }

  /* ---------------- arayüz + döngü ---------------- */
  const durumEl = document.getElementById("durum"), hayEl = document.getElementById("hayvanlar");
  if (hayEl) HAYVAN.forEach((c, k) => { const b = document.createElement("button"); b.dataset.hayvan = k; b.textContent = c.A.ad + " " + (HAYVAN.slice(0, k).filter(o => o.tur === c.tur).length + 1); b.onclick = () => { secili = k; isaretle(); }; hayEl.appendChild(b); });
  document.querySelectorAll("[data-kamera]").forEach(b => b.onclick = () => { kamera = b.dataset.kamera; isaretle(); });
  document.querySelectorAll("[data-durum]").forEach(b => b.onclick = () => { const c = HAYVAN[secili]; c.zorDurum = b.dataset.durum === "serbest" ? null : b.dataset.durum; yeniDav(c); isaretle(); });
  const hizEl = document.getElementById("hiz"); if (hizEl) { hizEl.value = hiz; hizEl.oninput = () => { hiz = Number(hizEl.value); }; }
  const iskEl = document.getElementById("iskelet"); if (iskEl) { iskEl.checked = iskeletGoster; iskEl.onchange = () => { iskeletGoster = iskEl.checked; }; }
  const izEl = document.getElementById("iz"); if (izEl) { izEl.checked = izGoster; izEl.onchange = () => { izGoster = izEl.checked; izler.length = 0; }; }
  function isaretle() {
    HAYVAN.forEach((c, k) => { c.iskeletIste = k === secili; });
    document.querySelectorAll("[data-kamera]").forEach(b => b.classList.toggle("secili", b.dataset.kamera === kamera));
    document.querySelectorAll("[data-hayvan]").forEach(b => b.classList.toggle("secili", +b.dataset.hayvan === secili));
    const c = HAYVAN[secili]; document.querySelectorAll("[data-durum]").forEach(b => b.classList.toggle("secili", ((c && c.zorDurum) || "serbest") === b.dataset.durum));
  }
  isaretle();
  const zorla = Q.get("durum"); if (zorla && HAYVAN[secili]) { HAYVAN[secili].zorDurum = zorla; yeniDav(HAYVAN[secili]); isaretle(); }
  const ADLAR = {yuru: "yürüyor", bak: "durup bakıyor", otla: "otluyor", su: "su içiyor", dinlen: "dinleniyor"};
  const DT = 1 / 60;
  function hepsiAdim() { HAYVAN.forEach(c => adim(c, DT)); const c = HAYVAN[secili]; if (izGoster && c && c.olc.kare % 6 === 0) { c.B.forEach(bc => { if (bc.durum === "bas") izler.push(bc.ayak.slice()); }); if (izler.length > 1500) izler.splice(0, izler.length - 1500); } }
  const on = Number(Q.get("on")) || 0;
  for (let k = 0; k < on * 60; k++) hepsiAdim();
  if (Q.get("olcum") === "1") {
    const sure = Number(Q.get("olcumSure")) || 180; HAYVAN.forEach(c => { c.olc = {kayma: 0, havada: 0, gomulme: 0, adim: 0, kare: 0, ulasmaz: 0}; });
    for (let k = 0; k < sure * 60; k++) hepsiAdim();
    const rap = {sure_sn: sure};
    HAYVAN.forEach((c, k) => { const o = c.olc; rap[k + "_" + c.tur] = {adim: o.adim, kayma_mm: +(o.kayma * 1000).toFixed(1), havada_mm: +(o.havada * 1000).toFixed(1), gomulme_mm: +(o.gomulme * 1000).toFixed(1), ulasmaz_mm: +(o.ulasmaz * 1000).toFixed(1), kayan_kare_yuzde: +((o.kayKare || 0) / o.kare * 100).toFixed(2), en_yakin_komsu_oran: +(o.yakin || 0).toFixed(2), iskelet_uyum_mm: +(c.T.S.uyum * 1000).toFixed(1)}; });
    document.getElementById("sonuc").textContent = JSON.stringify(rap);
  }
  let son = performance.now(), fpsS = 0, fpsT = 0, fps = 0, birikim = 0;
  function dongu(now) {
    const gercek = Math.min(0.1, (now - son) / 1000); son = now; fpsS++; fpsT += gercek; if (fpsT > 0.5) { fps = fpsS / fpsT; fpsS = 0; fpsT = 0; }
    birikim += gercek * hiz; let n = 0;
    while (birikim >= DT && n < 8) { hepsiAdim(); birikim -= DT; n++; }
    ciz(gercek);
    const c = HAYVAN[secili];
    if (durumEl && c) { const a = c.olc.anlik || {kay: 0, hav: 0, gom: 0}; durumEl.textContent = `${c.A.ad}: ${ADLAR[c.dav.tip]} · burun ${c.burunM ? c.burunM[1].toFixed(2) : "-"} · otla ${c.bas.otla.toFixed(2)}/${(c.bas.otlaAci || 1).toFixed(2)} · hız ${c.v.toFixed(2)} · adım ${(c.v / c.f).toFixed(2)} · ${fps.toFixed(0)} FPS · basan toynak kayması ${(a.kay * 1000).toFixed(1)} mm · havada ${(a.hav * 1000).toFixed(1)} mm · gömülme ${(a.gom * 1000).toFixed(1)} mm`; }
    requestAnimationFrame(dongu);
  }
  requestAnimationFrame(dongu);
  W.PV_YURUYUS = {HAYVAN, TM};
})(window);
