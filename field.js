// All positions in the gesture simulation are CSS pixels. The mesh and the
// particle pass share the same eased cursor, trailing point and wave origin.
function makeField() {
  const canvas = document.querySelector("#lattice");
  const ctx = canvas.getContext("2d");
  const tau = 2 * Math.PI;
  const center = { x: 0, y: 0, r: 0 };
  const pos = { x: 0, y: 0, wx: 0, wy: 0, ox: 0, oy: 0, last: -1e5 };
  let w,
    h,
    size,
    phone,
    press = 0,
    scan = 0,
    initialized = false,
    grid = [];
  let nextGrid = 0;
  function layout(width, height, mobile) {
    w = width;
    h = height;
    phone = mobile;
    size = mobile
      ? Math.min(h * 0.65, w * 1.24)
      : Math.min(0.96 * h, 0.665 * w);
    const top = mobile ? h * 0.34 - size * 0.41 : h * 0.52 - size * 0.444;
    const root = document.documentElement.style;
    root.setProperty("--portrait-width", size * 0.8 + "px");
    root.setProperty("--portrait-top", top + "px");
    center.x = w * 0.5;
    center.y = h * (mobile ? 0.39 : 0.5);
    center.r = size * 0.193;
    const pixel = Math.min(
      devicePixelRatio,
      2.25,
      Math.sqrt(4800000 / (w * h)),
    );
    canvas.width = Math.round(w * pixel);
    canvas.height = Math.round(h * pixel);
    ctx.setTransform(pixel, 0, 0, pixel, 0, 0);
    initialized = false;
    nextGrid = 0;
    grid = [];
    const span = Math.ceil((Math.hypot(w, h) / size) * 6) + 5;
    for (let k = -span; k <= span; k++) {
      for (let axis = 0; axis < 2; axis++) {
        const line = [];
        for (let j = -span * 5; j <= span * 5; j++) {
          const u = (k + 0.5) / 10.5,
            v = j / 52.5;
          const factor = (1 - 0.54 * Math.exp(-4.05 * (u * u + v * v))) * size;
          line.push((axis ? u : v) * factor, (axis ? v : u) * factor);
        }
        grid.push(line);
      }
    }
  }
  function pulse(x, y, now) {
    pos.ox = x;
    pos.oy = y;
    pos.last = now;
    nextGrid = 0;
  }
  function update(
    now,
    dt,
    rawX,
    rawY,
    last,
    held,
    scanning,
    reduce,
    progress,
    opening,
    gl,
  ) {
    const age = Math.max(0, (now - pos.last) * 0.001);
    const t = reduce ? 0 : now * 0.001;
    const lag = (d) => 1 - Math.exp(-dt / d);
    const pull = reduce ? 0 : held ? 1 : 1 - smooth(1600, 3400, now - last);
    press = reduce ? 0 : mix(press, +held, lag(110));
    scan = reduce ? +scanning : mix(scan, +scanning, lag(230));
    if (Math.abs(scan - scanning) < 0.001) scan = +scanning;
    const restingX = center.x + size * (-0.068 + 0.072 * Math.sin(t * 0.68));
    const restingY =
      center.y + size * ((phone ? 0.078 : 0.165) + 0.042 * Math.cos(t * 0.76));
    const lock = smooth(0, 0.305, progress);
    const tx = mix(mix(restingX, rawX, pull), center.x, lock);
    const ty = mix(mix(restingY, rawY, pull), center.y, lock);
    if (!initialized || reduce) {
      pos.x = pos.wx = tx;
      pos.y = pos.wy = ty;
      initialized = true;
    }
    const speed = lag(39 + 48 * (1 - pull));
    pos.x = mix(pos.x, tx, speed);
    pos.y = mix(pos.y, ty, speed);
    pos.wx = mix(pos.wx, pos.x, lag(138));
    pos.wy = mix(pos.wy, pos.y, lag(138));
    const x = mix(pos.x, center.x, lock);
    const y = mix(pos.y, center.y, lock);
    const dx = (x - pos.wx) * (1 - lock),
      dy = (y - pos.wy) * (1 - lock);
    const cap = Math.min(1, (0.28 * size) / Math.max(1, Math.hypot(dx, dy)));
    const radius = mix(
      size * (0.112 + 0.006 * Math.sin(t * 1.72) - 0.051 * press),
      opening.radius + size * 0.003,
      smooth(0.09, 0.35, progress),
    );
    const f = {
      x,
      y,
      dx: dx * cap,
      dy: dy * cap,
      ox: pos.ox,
      oy: pos.oy,
      age: reduce ? 3 : age,
      t,
      press,
      scan,
      size,
      radius,
      opacity: reduce ? 0 : 1 - smooth(0.34, 0.61, progress),
      progress,
      reduce,
      w,
      h,
    };
    if (progress < 0.67 && (now >= nextGrid || reduce || !gl)) {
      drawGrid(f);
      nextGrid = now + (pull > 0.05 || age < 1.5 || progress > 0 ? 0 : 30);
      if (!gl && !reduce) simpleRing(f);
    }
    return f;
  }
  function drawGrid(f) {
    const { x, y, t, dx, dy, ox, oy, age, progress } = f;
    const turn = progress * 0.8 + 0.028 * Math.sin(t * 0.37);
    const co = Math.cos(turn),
      si = Math.sin(turn);
    const mag = 1 + 0.62 * smooth(0, 0.65, progress);
    const driftX = (x - center.x) * 0.047,
      driftY = (y - center.y) * 0.047;
    const L = dx * dx + dy * dy + 0.00001;
    const wave = 1 - smooth(0.45, 1.48, age);
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = phone ? 0.69 : 0.83;
    ctx.strokeStyle = scan > 0.5 ? "#76ccdf65" : "#80b8cb4b";
    ctx.beginPath();
    const scale = 1 / size;
    for (const line of grid) {
      for (let i = 0; i < line.length; i += 2) {
        const a = line[i],
          b = line[i + 1];
        const u = center.x + driftX + mag * (a * co - b * si);
        const v = center.y + driftY + mag * (b * co + a * si);
        const ax = u - x,
          ay = v - y;
        const b0 = clamp(-(ax * dx + ay * dy) / L);
        const ex = ax + dx * b0,
          ey = ay + dy * b0;
        const k = Math.exp(-(ex * ex + ey * ey) * scale * scale * 19);
        const lens = (0.64 - press * 1.35) * k;
        let px = u + ex * lens - ey * 0.27 * k,
          py = v + ey * lens + ex * 0.27 * k;
        if (wave > 0) {
          const d = Math.sqrt((u - ox) ** 2 + (v - oy) ** 2);
          const z = (d * scale - 0.7 * age) * 21;
          const kick = (wave * Math.exp(-z * z) * size * 0.032) / (d + 2);
          px += (u - ox) * kick;
          py += (v - oy) * kick;
        }
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
    }
    ctx.stroke();
    if (f.scan > 0.01) {
      ctx.save();
      ctx.globalAlpha = f.scan;
      const y = h * (0.5 - 0.46 * Math.cos(t * 0.88));
      const beam = ctx.createLinearGradient(0, y - 80, 0, y + 12);
      beam.addColorStop(0, "#5bdaff00");
      beam.addColorStop(0.86, "#5bdaff28");
      beam.addColorStop(0.88, "#a9efffcd");
      beam.addColorStop(0.91, "#5bdaff20");
      beam.addColorStop(1, "#5bdaff00");
      ctx.fillStyle = beam;
      ctx.fillRect(0, y - 80, w, 92);
      ctx.restore();
    }
  }
  // Lightweight path for devices where WebGL could not start.
  function simpleRing(f) {
    ctx.save();
    for (let i = 0; i < 1000; i++) {
      const a = i * 2.399963 + f.t * 0.61;
      const r =
        f.radius *
        (1 + 0.14 * Math.sin(8 * a + i * 0.34) + 0.2 * Math.cos(i * 876));
      ctx.fillStyle = i % 3 === 0 ? "#ffb95c" : "#a9edff";
      ctx.fillRect(f.x + r * Math.cos(a), f.y + r * Math.sin(a), 1.55, 1.55);
    }
    ctx.restore();
  }
  return { layout, update, center, pulse };
}

// A torus of warm and cool grains orbits the pointer. Its outer grains trail
// behind the leading edge and pass through the ring during a press.
function attachField(T, scene) {
  const uniforms = {
    screenSize: { value: new T.Vector2() },
    hand: { value: new T.Vector2() },
    tail: { value: new T.Vector2() },
    origin: { value: new T.Vector2() },
    clock: { value: 0 },
    age: { value: 3 },
    extent: { value: 0 },
    resolution: { value: 1 },
    press: { value: 0 },
    scan: { value: 0 },
    radius: { value: 0 },
    opacity: { value: 0 },
    progress: { value: 0 },
  };
  const common = `
    uniform vec2 screenSize,hand,tail,origin;
    uniform float clock,age,extent,resolution,press,scan,radius,opacity,progress;
    const float tau=6.28318530718;
    vec4 projectPixel(vec2 v){return vec4(v/screenSize*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);}
    float bell(float n){return exp(-n*n);}
    float waveAt(vec2 v){
      return (1.-smoothstep(.42,1.46,age))*bell((length(v-origin)/extent-.7*age)*42.);
    }
  `;
  // A transparent wash behind the ribbons gives them depth on pale stone.
  const pool = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      vertexShader:
        common +
        `
      varying vec2 st;
      void main(){
        st=position.xy*2.35;
        gl_Position=projectPixel(hand+st*radius);
      }`,
      fragmentShader:
        common +
        `
      varying vec2 st;
      void main(){
        float d=length(st);
        float inner=1.-smoothstep(.57,1.22,d);
        float haze=bell((d-1.)*3.1);
        vec3 rim=mix(vec3(.92,.53,.15),vec3(.04,.66,.95),scan);
        vec3 tint=mix(vec3(.005,.036,.066),rim,.46*haze);
        gl_FragColor=vec4(tint,opacity*(.52*inner+.25*haze)*(1.-smoothstep(.08,.35,progress)));
      }`,
    }),
  );
  pool.frustumCulled = false;
  pool.renderOrder = 3;
  scene.add(pool);
  const geometry = new T.BufferGeometry();
  const n = 62500,
    seeds = new Float32Array(n * 3);
  let seed = 873;
  function random() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let j = 0; j < n * 3; j++) seeds[j] = random();
  geometry.setAttribute("position", new T.BufferAttribute(seeds, 3));
  const grains = new T.Points(
    geometry,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader:
        common +
        `
      varying vec4 light;
      void main(){
        float u=position.x,q=position.y,k=position.z;
        float t=clock;
        float index=float(gl_VertexID);
        float strength=0.;
        float dia=1.;
        vec2 p;
        vec3 ice=vec3(.19,.68,1.);
        vec3 gold=vec3(1.,.48,.09);
        vec3 col=mix(ice,gold,step(.39,k));
        if(index<11400.){
          float slow=q*q;
          float direction=mix(1.,-1.,step(.75,k));
          float a=tau*u+(t*.69+t*.31*slow)*direction+4.7*progress+1.1*press;
          float b=tau*q+3.*a+direction*t*.92;
          float ring=.93+.1*sin(a*3.+t*.76)+.053*sin(7.*a-t*.47);
          float noise=fract(k*193.764)-.5;
          float filament=cos(b)*(.09+.13*k)+noise*(.09+.43*slow);
          float lift=sin(b)*(.13+.09*k);
          float fan=smoothstep(.85,1.,q);
          float fall=fract(u*41.7+t*.32);
          float radial=ring+filament+fan*(.15+.66*fall);
          float speed=length(tail)/extent;
          float twist=press*(.75+k*3.2)+1.4*fan*fall;
          a+=twist;
          vec2 dir=vec2(cos(a),sin(a));
          p=hand+dir*radius*radial-tail*slow*(.36+.87*fan);
          p.y+=radius*lift*.33;
          float glint=pow(.5+.5*cos(3.*a-t*1.15+b*.18),3.);
          float spark=pow(.5+.5*cos(t*2.9+tau*q*11.),9.);
          float brightness=.27+.58*glint+.43*spark;
          strength=brightness*(1.-.77*fan)*(.54+.35*k);
          dia=(.85+q*.69+spark*1.22+glint*.42)*(1.+.55*press);
          col=mix(mix(ice,vec3(.67,.91,1.),k),mix(gold,vec3(1.,.91,.64),glint),step(.38,k));
          col=mix(col,vec3(.12,.86,1.),.76*scan);
          col+=vec3(.35,.25,.21)*spark;
          if(index<970.){
            // Scatter a second, finer arc to read the direction of movement.
            float angle=tau*u-t*.43;
            p=hand+vec2(cos(angle),sin(angle))*radius*(1.48+.036*k+.016*cos(5.*angle+t))-tail*.18;
            strength*=.61*max(0.,sin(angle*2.+t));
            dia*=.85;
          }
        } else {
          p=position.xy*screenSize;
          vec2 diff=p-hand;
          float s=clamp(-dot(diff,tail)/(.0001+dot(tail,tail)),0.,1.);
          vec2 r=diff+s*tail;
          float nearHand=bell(length(r)/extent*4.8);
          float crest=waveAt(p);
          float dust=smoothstep(.92,1.,k);
          float line=bell((p.y/screenSize.y-(.5-.46*cos(t*.88)))*30.)*scan;
          vec2 perp=vec2(-r.y,r.x);
          p+=nearHand*(perp*(.28+k)+r*(.21+k*.5-press*1.8));
          p+=dust*vec2(sin(t*.32+q*79.),cos(t*.42+u*47.))*extent*.035;
          p+=crest*(p-origin)*(.028+.052*k);
          strength=.39*nearHand+.9*crest+.63*line+.39*dust;
          strength*=.25+.75*pow(.5+.5*cos(t*1.85+u*143.),2.);
          dia=.79+.81*k+1.1*crest+.76*dust+.56*line;
          col=mix(col,ice,scan);
          if(k>.95)col+=vec3(.22,.26,.23);
          if(progress>0.){
            float collect=smoothstep(0.,.33,progress);
            float angle=tau*u+collect*(3.+3.*q)+.22*t;
            float petal=abs(sin(angle*8.));
            vec2 flower=hand+vec2(cos(angle),sin(angle))*radius*(.43+.52*petal+.15*q);
            p=mix(p,flower,collect);
            strength+=collect*.34*(1.-smoothstep(.26,.43,progress));
          }
        }
        light=vec4(col,strength*opacity);
        gl_Position=projectPixel(p);
        gl_PointSize=clamp(dia*resolution*clamp(extent/770.,.72,1.54),1.,9.);
      }`,
      fragmentShader: `
      varying vec4 light;
      void main(){
        vec2 v=gl_PointCoord*2.-1.;
        float h=1.-smoothstep(.12,1.,dot(v,v));
        gl_FragColor=vec4(light.rgb,light.a*h);
      }`,
    }),
  );
  grains.frustumCulled = false;
  grains.renderOrder = 4;
  scene.add(grains);
  return (f, dpr) => {
    pool.visible = grains.visible = !!f && f.opacity > 0.0001;
    if (!grains.visible) return;
    uniforms.screenSize.value.set(f.w, f.h);
    uniforms.hand.value.set(f.x, f.y);
    uniforms.tail.value.set(f.dx, f.dy);
    uniforms.origin.value.set(f.ox, f.oy);
    uniforms.extent.value = f.size;
    uniforms.resolution.value = dpr;
    uniforms.clock.value = f.t;
    for (const key of ["age", "press", "scan", "radius", "opacity", "progress"])
      uniforms[key].value = f[key];
  };
}
