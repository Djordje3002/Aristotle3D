/* The gallery bookplates and lesson diagrams are drawn at display resolution. */
const projects = [
  {
    title: "Logic",
    tag: "Deduction",
    year: "I",
    color: "#823123",
    action: ["Reveal conclusion", "Hide conclusion"],
    copy: "All swans are birds. All birds are animals. If both premises are true, what must follow? Reveal the conclusion to see how the two claims fit together.",
    answer:
      "All swans are animals. The middle term, birds, links the two premises and drops out of the conclusion.",
  },
  {
    title: "Nature",
    tag: "Four causes",
    year: "II",
    color: "#1e4b40",
    action: ["Explain the bowl", "Show questions"],
    copy: "Consider a bowl. For Aristotle, a full explanation can involve its material, its form, the source of its change and the end it serves.",
    answer:
      "Clay is the material. A hollow shape gives the bowl its form. A potter’s craft brings it into being. Its purpose here is to hold grain.",
  },
  {
    title: "Ethics",
    tag: "Character",
    year: "III",
    color: "#273650",
    action: ["Find courage", "Show extremes"],
    copy: "How much fear is fitting in the face of danger? Compare cowardice and rashness, then consider the judgment a courageous response takes.",
    answer:
      "Courage means facing the right danger, at the right time, for a worthy reason. Where that lies depends on the person and the situation.",
  },
];
function surface(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}
function label(c, txt, x, y, size, font = "monospace", weight = 400) {
  c.font = weight + " " + size + "px " + font;
  c.fillText(txt, x, y);
}
const classical = "Georgia, 'Times New Roman', serif";
function arc(c, r, x = 0, y = 0, filled = false) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  filled ? c.fill() : c.stroke();
}
function base(c, i) {
  c.fillStyle = projects[i].color;
  c.fillRect(0, 0, 1440, 900);
  const light = c.createRadialGradient(960, 340, 0, 960, 410, 960);
  light.addColorStop(0, "#ffce7638");
  light.addColorStop(1, "#100a0590");
  c.fillStyle = light;
  c.fillRect(0, 0, 1440, 900);
  c.strokeStyle = "#f1d3a58f";
  c.lineWidth = 1.5;
  c.strokeRect(27, 27, 1386, 846);
  c.strokeRect(36, 36, 1368, 828);
  c.fillStyle = "#f6d4a6";
  c.letterSpacing = "4px";
  label(c, "THE LYCEUM     /     " + projects[i].year, 77, 103, 26);
  c.letterSpacing = "0px";
  c.fillStyle = "#fff0cd";
}
function cover(i) {
  const pixels = Math.min(
    1.5,
    Math.max(1, Math.ceil(((innerWidth * devicePixelRatio) / 2400) * 2) / 2),
  );
  const page = surface(1440 * pixels, 900 * pixels),
    c = page.getContext("2d");
  c.scale(pixels, pixels);
  base(c, i);
  label(c, projects[i].title, 65, 450, 187, classical);
  label(c, projects[i].tag, 80, 536, 48, classical);
  label(
    c,
    [
      "PRIOR ANALYTICS",
      "PHYSICS  ·  BOOK II",
      "NICOMACHEAN ETHICS  ·  BOOK II",
    ][i],
    80,
    812,
    26,
  );
  c.translate(983, 450);
  c.lineWidth = 2;
  arc(c, 335);
  arc(c, 320);
  for (let j = 0; j < 160; j++) {
    c.rotate(Math.PI / 80);
    c.fillRect(0, 302, 1.4, j % 5 === 0 ? 14 : 5);
  }
  c.strokeStyle = "#f8ce8b";
  c.lineWidth = 2;
  if (i === 0) {
    for (let j = 0; j < 64; j++) {
      c.rotate(Math.PI / 32);
      arc(c, 158, 129, 0);
    }
    arc(c, 24, 0, 0, true);
  } else if (i === 1) {
    for (let j = 0; j < 100; j++) {
      c.rotate(2.399963);
      c.save();
      c.translate(25 * Math.sqrt(j), 0);
      c.rotate(-0.62);
      c.beginPath();
      c.ellipse(0, 0, 18 + j * 0.24, 7, 0, 0, 6.29);
      c.stroke();
      c.restore();
    }
  } else {
    for (let j = -24; j <= 24; j++) {
      c.beginPath();
      c.ellipse(0, 0, 283, Math.abs(j) * 9.4, j * 0.017, 0, 6.29);
      c.stroke();
    }
    c.fillStyle = "#ffe9ba";
    arc(c, 39, 0, 0, true);
  }
  return page;
}
function monitor(c, i, t, alt) {
  c.save();
  base(c, i);
  c.textAlign = "center";
  c.lineWidth = 3;
  c.strokeStyle = "#f8d4a8";
  const breathe = Math.sin(t * 1.3) * 7;
  if (i === 0) {
    const words = ["ANIMALS", "BIRDS", "SWANS"];
    for (let j = 0; j < 3; j++) {
      const r = 297 - j * 104;
      arc(c, r, 720, 427 + j * (27 + breathe));
      label(c, words[j], 720, 192 + j * 146, 28);
    }
    label(
      c,
      alt ? "All swans are animals." : "What follows?",
      720,
      820,
      52,
      classical,
    );
  } else if (i === 1) {
    const words = alt
      ? ["Clay", "Hollow shape", "Potter’s craft", "To hold grain"]
      : ["Made of what?", "What form?", "Made by what?", "What purpose?"];
    c.save();
    c.translate(720, 445 + breathe);
    for (let j = 0; j <= 32; j++) {
      const k = j / 32;
      c.beginPath();
      c.ellipse(0, -74 + 161 * k, 184 - 90 * k * k, 42 - 20 * k, 0, 0, 6.29);
      c.stroke();
    }
    c.restore();
    words.forEach((s, j) => {
      const a = (j * Math.PI) / 2;
      const x = Math.sin(a),
        y = -Math.cos(a);
      c.beginPath();
      c.moveTo(720 + x * 211, 445 + y * 156);
      c.lineTo(720 + x * 321, 445 + y * 210);
      c.stroke();
      label(c, s, 720 + x * 474, 462 + y * 279, 49, classical);
    });
  } else {
    c.beginPath();
    c.arc(720, 552, 327, Math.PI, 2 * Math.PI);
    c.stroke();
    const a = alt ? -0.22 : 0.99 * Math.cos(t * 0.72);
    c.save();
    c.translate(720, 552);
    c.rotate(a);
    c.fillRect(-3, -302, 6, 302);
    arc(c, 14, 0, -314, true);
    c.restore();
    arc(c, 14, 720, 552, true);
    label(c, "Cowardice", 361, 637, 48, classical);
    label(c, "Rashness", 1079, 637, 48, classical);
    label(
      c,
      alt ? "Courage takes judgment" : "Which response fits?",
      720,
      779,
      61,
      classical,
    );
  }
  c.restore();
}
function createGraphics(view, posters) {
  const T = THREE,
    renderer = new T.WebGLRenderer({
      canvas: view,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  renderer.setClearColor(0, 0);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 6000);
  camera.position.z = 3000;
  const { sin, cos, PI, min, max, abs } = Math;
  let w, h, dpr, small;
  function resize(W, H, mobile) {
    w = W;
    h = H;
    small = mobile;
    dpr = min(devicePixelRatio, 2.4, Math.sqrt(5600000 / (w * h)));
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    Object.assign(camera, {
      left: -w / 2,
      right: w / 2,
      top: h / 2,
      bottom: -h / 2,
    });
    camera.updateProjectionMatrix();
  }
  const group = (parent) => {
    const g = new T.Group();
    parent.add(g);
    return g;
  };
  function mesh(parent, geo, mat, x = 0, y = 0, z = 0) {
    const o = new T.Mesh(geo, mat);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  function mapped(canvas) {
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = min(4, renderer.capabilities.getMaxAnisotropy());
    return new T.MeshBasicMaterial({ map });
  }
  const pages = group(scene);
  const updateField = attachField(T, scene);
  const aperture = { value: new T.Vector3() };
  function geometry(vertices) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    return g;
  }
  const cards = posters.map((p) => {
    const m = mapped(p);
    m.side = T.DoubleSide;
    // Clip only the lesson, keeping all the sparks free to cross its edge.
    m.onBeforeCompile = (program) => {
      program.uniforms.aperture = aperture;
      program.fragmentShader =
        "uniform vec3 aperture;\n" +
        program.fragmentShader.replace(
          "#include <color_fragment>",
          `#include <color_fragment>
         if (aperture.z>0.) {
           float d=distance(gl_FragCoord.xy,aperture.xy);
           diffuseColor.a*=1.-smoothstep(aperture.z-1.4,aperture.z+1.4,d);
         }`,
        );
    };
    const o = mesh(pages, new T.PlaneGeometry(1, 1, 48, 34), m);
    o.frustumCulled = false;
    return o;
  });
  // One point cloud carries the three signals from a braided loop into
  // independent orbits. The last turn stretches the tracks into a tunnel.
  const orbitScene = new T.Scene();
  const track = [];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 32; j++) {
      for (let k = 0; k < 640; k++) track.push(k / 640, j / 31, i);
    }
  }
  const clock = {
    stage: { value: 0 },
    spin: { value: 0 },
    density: { value: 1 },
    tilt: { value: new T.Vector2() },
    inkA: { value: new T.Vector3(0.97, 0.58, 0.19) },
    inkB: { value: new T.Vector3(0.91, 0.23, 0.07) },
    inkC: { value: new T.Vector3(1, 0.89, 0.63) },
  };
  const paths = new T.Points(
    geometry(track),
    new T.ShaderMaterial({
      uniforms: clock,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: T.AdditiveBlending,
      vertexShader: `
      uniform float stage,spin,density;
      uniform vec2 tilt;
      uniform vec3 inkA,inkB,inkC;
      varying vec3 emission;
      mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      void main(){
        float lane=position.z, fiber=position.y, u=position.x;
        float phase=lane*2.0943951;
        float a=u*6.2831853;
        float spread=smoothstep(.15,.54,stage);
        float tunnel=smoothstep(.56,.88,stage);
        float winding=a*3.+phase+spin*1.37+stage*10.+fiber*.88;
        float thread=fiber-.5;
        float radius=.81+.13*cos(winding)+thread*(.11+.11*sin(2.*a+spin));
        vec3 loop=vec3(radius*cos(a),radius*sin(a),.25*sin(winding));
        float ring=.77+.08*lane+.1*thread+.025*sin(4.*a+spin+fiber*3.);
        vec3 orbit=vec3(ring*cos(a),ring*sin(a),thread*.05);
        orbit.yz=rot(1.04+.32*sin(phase+spin))*orbit.yz;
        orbit.xy=rot(phase+spin*.27)*orbit.xy;
        vec3 p=mix(loop,orbit,spread);
        p.xz=rot(.33*sin(spin*.5+stage*7.)+tilt.x*.39)*p.xz;
        p.yz=rot(.2*cos(spin*.7)+tilt.y*.32)*p.yz;
        p.xy=rot(stage*5.3+spin*.17)*p.xy;
        float depth=(fiber+lane)*.333333;
        float rad=.14+pow(depth,1.67)*1.12;
        float helix=a+phase+depth*7.-spin*.36;
        vec3 tunnelPoint=vec3(rad*cos(helix),rad*sin(helix),.2*depth);
        tunnelPoint.xy+=vec2(sin(depth*4.+spin),cos(depth*4.+spin))*.09;
        p=mix(p,tunnelPoint,tunnel);
        p.xy*=3./(3.-p.z);
        p.xy*=1.+smoothstep(.79,1.,stage)*5.6;
        float d=fract(u-spin*.135-stage*1.6-phase/6.2831853+1.);
        float comet=exp(-d*11.);
        float bright=pow(max(0.,cos(a*2.+phase+spin*1.5+depth*2.)),24.);
        vec3 ink=lane<.5?inkA:(lane<1.5?inkB:inkC);
        float cut=1.-smoothstep(.865,1.,stage);
        emission=(ink+vec3(.32*comet))*(.21+comet*.64+.28*bright)*(.74+p.z*.35);
        emission*=mix(1.,.58+.34*sin(helix*3.+spin*2.+depth*8.),tunnel)*cut;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=max(1.,density*(2.1+comet*2.8+bright*1.1+tunnel*1.4));
      }`,
      fragmentShader: `
      varying vec3 emission;
      void main(){
        vec2 c=gl_PointCoord-.5;
        float light=1.-smoothstep(.005,.25,dot(c,c));
        gl_FragColor=vec4(emission,light);
      }`,
    }),
  );
  paths.frustumCulled = false;
  orbitScene.add(paths);
  function drawOrbit(v, t, x, y, reduced) {
    clock.stage.value = reduced ? 0.49 : v;
    clock.spin.value = t * 0.56;
    clock.tilt.value.set(x, y);
    clock.density.value = dpr * (small ? 0.72 : 1);
    paths.scale.setScalar(
      min(h * 0.37, w * (small ? 0.38 : 0.265)) *
        (reduced ? 1 : mix(0.45, 1, smooth(0, 0.15, v))),
    );
    view.style.opacity = smooth(0, 0.13, v) * (1 - smooth(0.91, 1, v));
    renderer.render(orbitScene, camera);
  }
  // The stoa uses a single instanced mesh for each stone profile.
  let hall;
  function corridor() {
    const world = new T.Scene(),
      eye = new T.PerspectiveCamera(61, 1, 0.05, 110);
    world.fog = new T.FogExp2(0xf1bd76, 0.036);
    world.background = new T.Color(0xffdfaa);
    const shafts = [],
      mouldings = [],
      stone = [],
      tiles = [],
      inlay = [];
    for (let row = 0; row < 20; row++) {
      const z = 6 - row * 4;
      for (let side of [-1, 1]) {
        const x = side * 3.3;
        shafts.push([x, 0.24, z, 1, 6.9, 1]);
        for (let [y, r, h] of [
          [-3.21, 0.8, 0.22],
          [-3, 0.7, 0.17],
          [3.5, 0.58, 0.1],
          [3.71, 0.78, 0.28],
        ])
          mouldings.push([x, y, z, r, h, r]);
        for (let y of [-3.43, 3.96]) stone.push([x, y, z, 1.64, 0.28, 1.64]);
        stone.push([x, 4.36, z, 1.8, 0.62, 4.02]);
        stone.push([x, 4.66, z, 2.1, 0.14, 4.02]);
        stone.push([side * 4.44, -3.36, z, 0.36, 0.46, 4.02]);
        inlay.push([side * 1.78, -3.54, z, 0.04, 0.021, 3.99]);
        inlay.push([side * 1.89, -3.54, z, 0.07, 0.02, 3.99]);
      }
      for (let j = -2; j <= 2; j++) {
        for (let d of [-1, 1])
          tiles.push([j * 2, -3.66, z + d, 1.99, 0.21, 1.99]);
      }
      stone.push([0, 4.64, z, 7.4, 0.32, 0.66]);
      stone.push([0, 5.03, z, 8.5, 0.35, 4.01]);
    }
    function batch(data, geo, color) {
      const mat = new T.MeshStandardMaterial({ color, roughness: 0.76 });
      const parts = new T.InstancedMesh(geo, mat, data.length);
      const dummy = new T.Object3D();
      data.forEach(([x, y, z, a, b, c], i) => {
        dummy.position.set(x, y, z);
        dummy.scale.set(a, b, c);
        dummy.updateMatrix();
        parts.setMatrixAt(i, dummy.matrix);
        parts.setColorAt(
          i,
          new T.Color().setScalar(0.86 + 0.14 * sin(42.38 * i)),
        );
      });
      world.add(parts);
    }
    const column = new T.CylinderGeometry(0.53, 0.67, 1, 120, 1);
    const pos = column.attributes.position;
    for (let k = 0; k < pos.count; k++) {
      const x = pos.getX(k),
        z = pos.getZ(k);
      const r = 1 - 0.067 * Math.abs(sin(10 * Math.atan2(z, x)));
      pos.setX(k, x * r);
      pos.setZ(k, z * r);
    }
    column.computeVertexNormals();
    batch(shafts, column, 0xe5be87);
    batch(mouldings, new T.CylinderGeometry(0.95, 1, 40, 1), 0xc99f6f);
    batch(stone, new T.BoxGeometry(), 0xbe9262);
    batch(tiles, new T.BoxGeometry(), 0xeed6a7);
    batch(inlay, new T.BoxGeometry(), 0x804d26);
    const sun = new T.DirectionalLight(0xffe3a5, 3.2);
    sun.position.set(7, 5, -3);
    world.add(sun, new T.HemisphereLight(0xf7dfb7, 0xd28a59, 1.12));
    const shade = new T.MeshBasicMaterial({
      color: 0x3b240e,
      opacity: 0.32,
      transparent: true,
      depthWrite: false,
    });
    for (let i = 0; i < 20; i++) {
      const stripe = mesh(
        world,
        new T.PlaneGeometry(10.4, 1.2),
        shade,
        0,
        -3.51,
        6 - i * 4 + 1.1,
      );
      stripe.rotation.order = "YXZ";
      stripe.rotation.set(-PI / 2, 0.33, 0);
    }
    const dust = [];
    for (let i = 0; i < 3200; i++)
      dust.push(
        Math.random() * 10 - 5,
        Math.random() * 8 - 3.5,
        Math.random() * -74,
      );
    const motes = new T.Points(
      geometry(dust),
      new T.PointsMaterial({
        color: 0xfff7d5,
        size: 1.8,
        transparent: true,
        opacity: 0.78,
        sizeAttenuation: false,
      }),
    );
    world.add(motes);
    return (v, time, px, py) => {
      eye.aspect = w / h;
      eye.fov = (small ? 76 : 62) + 10 * sin(PI * v);
      eye.updateProjectionMatrix();
      const z = 3 - v * 61;
      eye.position.set(
        1.2 * sin(v * 2 * PI) + px * 0.38,
        -0.68 + 0.34 * cos(v * 3 * PI) + py * 0.3,
        z,
      );
      eye.lookAt(-0.8 * cos(v * 3 * PI) + px * 0.85, py * 0.65, z - 7);
      eye.rotateZ(0.065 * sin(v * 2 * PI));
      motes.position.y = 0.26 * sin(time * 0.43);
      renderer.render(world, eye);
    };
  }
  function render({ p, px, py, time, reduce, hover, opening, effect }) {
    const t = reduce ? 0 : time,
      mx = reduce ? 0 : px,
      my = reduce ? 0 : py;
    const workW = min(w * (small ? 0.86 : 0.54), h * (small ? 0.64 : 0.92));
    view.style.maskImage =
      small && p > 2.55 && p < 4.86
        ? "linear-gradient(transparent 24%, black 29%, black 71%, transparent 76%)"
        : "none";
    view.style.opacity = 1;
    view.style.clipPath = "none";
    if (p >= 4.86 && p < 4.86 + orbitLength) {
      drawOrbit(range(4.86, 4.86 + orbitLength, p), t, mx, my, reduce);
      return;
    }
    if (p >= 4.86 + orbitLength) {
      p -= orbitLength;
      if (p >= 7.65) {
        view.style.opacity = 0;
        return;
      }
      if (!hall) hall = corridor();
      const v = reduce ? 0.31 : range(4.86, 7.73, p);
      hall(v, t, mx, my);
      const rad = reduce ? 1 : smooth(4.86, 5.14, p);
      if (rad < 1)
        view.style.clipPath = "circle(" + rad * 74 + "vmax at 50% 50%)";
      view.style.opacity = 1 - smooth(7.12, 7.65, p);
      return;
    }
    // Bring the ring to the rosette, then let the gallery take over.
    updateField(effect, dpr);
    if (opening.opacity === 0) {
      pages.visible = false;
      renderer.render(scene, camera);
      return;
    }
    pages.visible = true;
    aperture.value.set(
      (opening.irisX ?? w * 0.5) * dpr,
      (h - (opening.irisY ?? h * 0.5)) * dpr,
      opening.clip === "none" ? -1 : opening.radius * dpr,
    );
    {
      pages.position.set(opening.x - w / 2, h / 2 - opening.y, 0);
      pages.rotation.z = opening.theta;

      const progress = smooth(2.67, 3.43, p) + smooth(3.69, 4.45, p);
      const start = smooth(2.55, 2.88, p),
        exit = smooth(4.63, 4.87, p);
      pages.scale.setScalar((opening.width / workW) * (1 + 0.93 * exit));
      for (let i = 0; i < 3; i++) {
        const card = cards[i],
          geo = card.geometry,
          uv = geo.attributes.uv,
          pos = geo.attributes.position;
        let rel = i - progress;
        if (rel > 1.5) rel -= 3;
        if (rel < -1.5) rel += 3;
        const dist = abs(rel);
        card.visible =
          dist < 1.48 && (i === 0 || start > 0) && (!small || dist < 0.91);
        if (!card.visible) continue;
        const bw = workW * (1 + hover * 0.041 * (1 - min(dist, 1))),
          bh = bw / 1.6;
        const bend = reduce
          ? 0
          : start * (0.035 + sin(progress * PI) ** 2 * 0.12);
        for (let k = 0; k < pos.count; k++) {
          let u = uv.getX(k) - 0.5,
            v = uv.getY(k) - 0.5;
          const y = v - rel * (small ? 0.91 : 1.33);
          const skew = reduce ? 0 : sin(rel * PI) * 0.26;
          const side = small ? min(dist, 1) : 0;
          const x =
            u *
            bw *
            (1 - bend * 4 * v * v - 0.16 * min(1, dist)) *
            (1 - 0.22 * side);
          const cy =
            bh *
            (y * (1 - bend * 0.72 * 4 * u * u) +
              skew * u +
              rel * (1 - start) * (small ? 0 : -0.55));
          pos.setXYZ(k, x, cy, 0);
        }
        pos.needsUpdate = true;
        card.material.color.setScalar(1 - min(dist, 1) * 0.54);
        card.material.transparent = small || p < 2.55;
        card.material.opacity =
          opening.opacity * (small ? 1 - smooth(0.29, 0.71, dist) : 1);
        card.rotation.z = reduce
          ? 0
          : -0.072 * sin(progress * PI) + exit * 0.27;
      }
      view.style.opacity = 1 - exit;
    }
    renderer.render(scene, camera);
  }
  return { render, resize };
}
