/* The same bookplates appear on the display and in the lesson gallery. */
const projects = [
  { title:"Logic", tag:"Deduction", year:"I", color:"#823123", action:["Reveal conclusion","Hide conclusion"],
    copy:"All swans are birds. All birds are animals. If both premises are true, what must follow? Reveal the conclusion to see how the two claims fit together.",
    answer:"All swans are animals. The middle term, birds, links the two premises and drops out of the conclusion." },
  { title:"Nature", tag:"Four causes", year:"II", color:"#1e4b40", action:["Explain the bowl","Show questions"],
    copy:"Consider a bowl. For Aristotle, a full explanation can involve its material, its form, the source of its change and the end it serves.",
    answer:"Clay is the material. A hollow shape gives the bowl its form. A potter’s craft brings it into being. Its purpose here is to hold grain." },
  { title:"Ethics", tag:"Character", year:"III", color:"#273650", action:["Find courage","Show extremes"],
    copy:"How much fear is fitting in the face of danger? Compare cowardice and rashness, then consider the judgment a courageous response takes.",
    answer:"Courage means facing the right danger, at the right time, for a worthy reason. Where that lies depends on the person and the situation." },
];
function surface(w,h){
  const c=document.createElement("canvas");
  c.width=w;c.height=h;return c;
}
function label(c,txt,x,y,size,font="monospace",weight=400) {
  c.font=weight+" "+size+"px "+font; c.fillText(txt,x,y);
}
const classical="Georgia, 'Times New Roman', serif";
function arc(c,r,x=0,y=0,filled=false) {
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);filled?c.fill():c.stroke();
}
function base(c,i){
  c.fillStyle=projects[i].color;c.fillRect(0,0,1440,900);
  const light=c.createRadialGradient(960,340,0,960,410,960);
  light.addColorStop(0,"#ffce7638");light.addColorStop(1,"#100a0590");
  c.fillStyle=light;c.fillRect(0,0,1440,900);
  c.strokeStyle="#f1d3a58f";c.lineWidth=1.5;
  c.strokeRect(27,27,1386,846);c.strokeRect(36,36,1368,828);
  c.fillStyle="#f6d4a6"; c.letterSpacing="4px";
  label(c,"THE LYCEUM     /     "+projects[i].year,77,103,26);
  c.letterSpacing="0px";c.fillStyle="#fff0cd";
}
function cover(i){
  const page=surface(1440,900), c=page.getContext("2d");
  base(c,i);
  label(c,projects[i].title,65,450,187,classical);
  label(c,projects[i].tag,80,536,48,classical);
  label(c,["PRIOR ANALYTICS","PHYSICS  ·  BOOK II","NICOMACHEAN ETHICS  ·  BOOK II"][i],80,812,26);
  c.translate(983,450);
  c.lineWidth=2;
  arc(c,335); arc(c,320);
  for(let j=0;j<160;j++){
    c.rotate(Math.PI/80);
    c.fillRect(0,302,1.4,j%5===0?14:5);
  }
  c.strokeStyle="#f8ce8b";c.lineWidth=2;
  if(i===0){
    for(let j=0;j<64;j++){
      c.rotate(Math.PI/32);
      arc(c,158,129,0);
    }
    arc(c,24,0,0,true);
  }else if(i===1){
    for(let j=0;j<100;j++){
      c.rotate(2.399963);
      c.save();c.translate(25*Math.sqrt(j),0);c.rotate(-.62);
      c.beginPath();c.ellipse(0,0,18+j*.24,7,0,0,6.29);c.stroke();c.restore();
    }
  }else{
    for(let j=-24;j<=24;j++){
      c.beginPath();c.ellipse(0,0,283,Math.abs(j)*9.4,j*.017,0,6.29);c.stroke();
    }
    c.fillStyle="#ffe9ba";arc(c,39,0,0,true);
  }
  return page;
}
function monitor(c,i,t,alt){
  c.save();base(c,i);
  c.textAlign="center";c.lineWidth=3;c.strokeStyle="#f8d4a8";
  const breathe=Math.sin(t*1.3)*7;
  if(i===0){
    const words=["ANIMALS","BIRDS","SWANS"];
    for(let j=0;j<3;j++){
      const r=297-j*104;
      arc(c,r,720,427+j*(27+breathe));
      label(c,words[j],720,192+j*146,28);
    }
    label(c,alt?"All swans are animals.":"What follows?",720,820,52,classical);
  }else if(i===1){
    const words=alt?["Clay","Hollow shape","Potter’s craft","To hold grain"]:
      ["Made of what?","What form?","Made by what?","What purpose?"];
    c.save();c.translate(720,445+breathe);
    for(let j=0;j<=32;j++){
      const k=j/32;
      c.beginPath();c.ellipse(0,-74+161*k,184-90*k*k,42-20*k,0,0,6.29);c.stroke();
    }
    c.restore();
    words.forEach((s,j)=>{
      const a=j*Math.PI/2;
      const x=Math.sin(a),y=-Math.cos(a);
      c.beginPath();c.moveTo(720+x*211,445+y*156);c.lineTo(720+x*321,445+y*210);c.stroke();
      label(c,s,720+x*474,462+y*279,49,classical);
    });
  }else{
    c.beginPath();c.arc(720,552,327,Math.PI,2*Math.PI);c.stroke();
    const a=alt?-.22:.99*Math.cos(t*.72);
    c.save();c.translate(720,552);c.rotate(a);c.fillRect(-3,-302,6,302);
    arc(c,14,0,-314,true);c.restore();arc(c,14,720,552,true);
    label(c,"Cowardice",361,637,48,classical);label(c,"Rashness",1079,637,48,classical);
    label(c,alt?"Courage takes judgment":"Which response fits?",720,779,61,classical);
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
    dpr = min(devicePixelRatio, 1.7, Math.sqrt(3700000 / (w * h)));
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
  const lit = (color, metalness = 0.3, roughness = 0.5) =>
    new T.MeshStandardMaterial({ color, roughness, metalness });
  const flat = (color) => new T.MeshBasicMaterial({ color });
  function mapped(canvas) {
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = min(4, renderer.capabilities.getMaxAnisotropy());
    return new T.MeshBasicMaterial({ map });
  }
  const desk = group(scene), pages = group(scene);
  // The portrait is a separate still image. A field of stars and an engraved
  // astronomical dial sit behind it, turning independently of the text.
  const dial=group(scene), ecliptic=group(dial), meridians=group(dial);
  function geometry(vertices){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
    return g;
  }
  function circle(parent,radius,opacity,tilt=0,phase=0) {
    const v=[];
    for(let i=0;i<300;i++) {
      const a=i*2*PI/300;
      v.push(radius*cos(a),radius*sin(a),0);
    }
    const ring=new T.LineLoop(geometry(v),new T.LineBasicMaterial({
      color:0xe5b772, transparent:true, opacity,depthWrite:false
    }));
    ring.rotation.order="ZXY";ring.rotation.z=phase;ring.rotation.x=tilt;
    parent.add(ring);
  }
  const ticks=[],stars=[];
  for(let i=0;i<360;i++){
    const a=i*PI/180, length=i%30===0?.057:i%5===0?.029:.009;
    for(const r of [1.,1.-length])ticks.push(r*cos(a),r*sin(a),0);
  }
  for(let i=0;i<1500;i++){
    const a=i*2.399963, r=.42+Math.sqrt(i/1500)*2.3;
    stars.push(cos(a)*r,sin(a)*r,-.2);
  }
  const sky=new T.Points(geometry(stars),new T.PointsMaterial({
    color:0xe6b36b,size:1.6,sizeAttenuation:false,transparent:true,opacity:.54,depthWrite:false
  }));
  dial.add(sky);
  ecliptic.add(new T.LineSegments(geometry(ticks),new T.LineBasicMaterial({
    color:0xe6b36b,transparent:true,opacity:.56,depthWrite:false
  })));
  circle(ecliptic,1.015,.51);circle(ecliptic,1.036,.22);circle(ecliptic,.936,.28);
  for(let i=0;i<4;i++){
    circle(meridians,1.12,.28,.93,i*PI/4);
    const moon=mesh(ecliptic,new T.SphereGeometry(i===1?.033:.017,18,14),flat(0xf3cb89),
      Math.cos(i*PI/2)*1.015,Math.sin(i*PI/2)*1.015,0);
    circle(moon,.055,.6);
  }
  // The hinge runs along the rear of the deck. All dimensions are relative to the 4-unit chassis.
  scene.add(new T.HemisphereLight(0xffffff, 0x8093ad, 2.15));
  function sun(x, y, z, color, power) {
    let l = new T.DirectionalLight(color, power);
    l.position.set(x, y, z);
    scene.add(l);
  }
  sun(-2, 4, 1, 0xffffff, 3.1);
  sun(4, 0.8, -3, 0xffdfa8, 4);
  sun(2, 1, 5, 0xffffff, 1.1);
  function plate(parent, width, height, thick, r, mat, x, y, z) {
    const path = new T.Shape(),
      a = width / 2 - r,
      b = height / 2 - r;
    path.moveTo(-a, -height / 2);
    path.lineTo(a, -height / 2);
    path.absarc(a, -b, r, -PI / 2, 0);
    path.absarc(a, b, r, 0, PI / 2);
    path.absarc(-a, b, r, PI / 2, PI);
    path.absarc(-a, -b, r, PI, PI * 1.5);
    const geo = new T.ExtrudeGeometry(path, {
      depth: thick,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.009,
      bevelThickness: 0.008,
      curveSegments: 6,
    });
    geo.translate(0, 0, -thick / 2);
    return mesh(parent, geo, mat, x, y, z);
  }
  const aluminum = lit(0xc3a57d, 0.57, 0.32),
    coal = lit(0x13151b, 0.42),
    black = flat(0x07090c);
  const deck = group(desk);
  deck.rotation.x = -PI / 2;
  plate(deck, 4, 2.56, 0.116, 0.145, aluminum, 0, 0, -0.068);
  plate(deck, 3.58, 1.29, 0.008, 0.06, coal, 0, 0.45, 0.001);
  plate(deck, 1.55, 0.86, 0.004, 0.065, lit(0x666e79), 0, -0.72, 0.001);
  plate(deck, 1.527, 0.837, 0.004, 0.058, aluminum, 0, -0.72, 0.006);
  plate(deck, 0.7, 0.052, 0.005, 0.023, lit(0x555963), 0, -1.265, -0.008);
  const keys = surface(1500, 540),
    key = keys.getContext("2d");
  key.fillStyle = "#15171a";
  key.fillRect(0, 0, 1500, 540);
  const rows = [
    "esc 1 2 3 4 5 6 7 8 9 0 - + del",
    "tab Q W E R T Y U I O P [ ] |",
    'caps A S D F G H J K L : " enter',
    "shift Z X C V B N M , . / shift",
    "fn ctrl opt cmd _ cmd opt ← ↑ ↓ →",
  ];
  rows.forEach((line, j) => {
    let x = 12;
    const list = line.split(" "),
      weight = (l) => (l === "_" ? 5 : l.length > 1 ? 1.45 : 1);
    const unit = 1476 / list.reduce((a, l) => a + weight(l), 0);
    for (let l of list) {
      let width = unit * weight(l);
      key.fillStyle = "#08090b";
      key.beginPath();
      key.roundRect(x, 10 + j * 104, width - 6, 99, 12);
      key.fill();
      key.fillStyle = "#242629";
      key.strokeStyle = "#565659";
      key.beginPath();
      key.roundRect(x + 1, 9 + j * 104, width - 9, 91, 11);
      key.fill();
      key.stroke();
      key.fillStyle = "#dce1ea";
      key.textAlign = "center";
      label(
        key,
        l === "_" ? "" : l,
        x + width / 2 - 4,
        64 + j * 104,
        24,
        "Arial",
      );
      x += width;
    }
  });
  mesh(deck, new T.PlaneGeometry(3.55, 1.27), mapped(keys), 0, 0.45, 0.018);
  // A continuous axle joins the lid to the rear lip of the deck.
  const axle = new T.CylinderGeometry(0.053, 0.053, 3.48, 24);
  axle.rotateZ(PI / 2);
  mesh(desk, axle, coal, 0, 0.036, -1.243);
  const hinge = group(desk);
  hinge.position.set(0, 0.074, -1.26);
  plate(hinge, 4, 2.55, 0.062, 0.137, aluminum, 0, 1.275, 0);
  plate(hinge, 3.964, 2.515, 0.009, 0.12, black, 0, 1.275, 0.036);
  const lid = surface(1024, 650),
    paint = lid.getContext("2d");
  let gradient = paint.createLinearGradient(10, 0, 710, 760);
  ["#654125","#ac8358","#d9c09a","#b8976e","#865d33"].forEach((v, i) =>
    gradient.addColorStop(i / 4, v),
  );
  paint.fillStyle = gradient;
  paint.beginPath();
  paint.roundRect(0, 0, 1024, 650, 32);
  paint.fill();
  paint.fillStyle = "#202529";
  paint.save();
  paint.translate(512,325); paint.rotate(PI);
  paint.textAlign="center";
  paint.strokeStyle="#49341d";paint.lineWidth=4;
  arc(paint,75);arc(paint,66);
  label(paint,"Α",0,33,99,classical);
  paint.restore();
  const outer = mapped(lid);
  outer.alphaTest = 0.4;
  mesh(
    hinge,
    new T.PlaneGeometry(4, 2.55),
    outer,
    0,
    1.275,
    -0.041,
  ).rotation.y = PI;
  const screen = mapped(posters[0]);
  const display = mesh(hinge, new T.PlaneGeometry(3.84, 2.4), screen, 0, 1.285, 0.051);
  const center = new T.Vector3();
  mesh(hinge, new T.CircleGeometry(0.013, 14), flat(0x354357), 0, 2.515, 0.05);
  const shadow = surface(256, 128),
    pen = shadow.getContext("2d");
  pen.scale(2, 1);
  const shade = pen.createRadialGradient(64, 64, 1, 64, 64, 64);
  shade.addColorStop(0, "#0008");
  shade.addColorStop(1, "#0000");
  pen.fillStyle = shade;
  pen.fillRect(0, 0, 128, 128);
  const sm = mapped(shadow);
  sm.transparent = true;
  const blob = mesh(scene, new T.PlaneGeometry(1, 1), sm, 0, 0, -500);
  const cards = posters.map((p, i) => {
    const m = i === 0 ? screen.clone() : mapped(p);
    m.side = T.DoubleSide;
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
    stage: {value:0}, spin: {value:0}, density: {value:1},
    tilt: {value: new T.Vector2()},
    inkA: {value:new T.Vector3(.97,.58,.19)},
    inkB: {value:new T.Vector3(.91,.23,.07)},
    inkC: {value:new T.Vector3(1.,.89,.63)}
  };
  const paths = new T.Points(geometry(track), new T.ShaderMaterial({
    uniforms:clock, transparent:true, depthWrite:false, depthTest:false,
    blending:T.AdditiveBlending,
    vertexShader:`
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
    fragmentShader:`
      varying vec3 emission;
      void main(){
        vec2 c=gl_PointCoord-.5;
        float light=1.-smoothstep(.005,.25,dot(c,c));
        gl_FragColor=vec4(emission,light);
      }`
  }));
  paths.frustumCulled=false;
  orbitScene.add(paths);
  function drawOrbit(v, t, x, y, reduced) {
    clock.stage.value = reduced ? .49 : v;
    clock.spin.value = t * .56;
    clock.tilt.value.set(x,y);
    clock.density.value = dpr * (small ? .72 : 1);
    paths.scale.setScalar(min(h*.37, w*(small?.38:.265)) * (reduced ? 1 : mix(.45,1,smooth(0,.15,v))));
    view.style.opacity=smooth(0,.13,v)*(1-smooth(.91,1,v));
    renderer.render(orbitScene,camera);
  }
  // The stoa uses a single instanced mesh for each stone profile.
  let hall;
  function corridor(){
    const world=new T.Scene(),eye=new T.PerspectiveCamera(61,1,.05,110);
    world.fog=new T.FogExp2(0xf1bd76,.036);
    world.background=new T.Color(0xffdfaa);
    const shafts=[],mouldings=[],stone=[],tiles=[],inlay=[];
    for(let row=0;row<20;row++){
      const z=6-row*4;
      for(let side of [-1,1]){
        const x=side*3.3;
        shafts.push([x,.24,z,1,6.9,1]);
        for(let [y,r,h] of [[-3.21,.8,.22],[-3,.7,.17],[3.5,.58,.1],[3.71,.78,.28]])mouldings.push([x,y,z,r,h,r]);
        for(let y of [-3.43,3.96])stone.push([x,y,z,1.64,.28,1.64]);
        stone.push([x,4.36,z,1.8,.62,4.02]);
        stone.push([x,4.66,z,2.1,.14,4.02]);
        stone.push([side*4.44,-3.36,z,.36,.46,4.02]);
        inlay.push([side*1.78,-3.54,z,.04,.021,3.99]);
        inlay.push([side*1.89,-3.54,z,.07,.02,3.99]);
      }
      for(let j=-2;j<=2;j++){
        for(let d of [-1,1]) tiles.push([j*2,-3.66,z+d,1.99,.21,1.99]);
      }
      stone.push([0,4.64,z,7.4,.32,.66]);
      stone.push([0,5.03,z,8.5,.35,4.01]);
    }
    function batch(data,geo,color){
      const mat=new T.MeshStandardMaterial({color,roughness:.76});
      const parts=new T.InstancedMesh(geo,mat,data.length);
      const dummy=new T.Object3D();
      data.forEach(([x,y,z,a,b,c],i)=>{
        dummy.position.set(x,y,z);dummy.scale.set(a,b,c);dummy.updateMatrix();
        parts.setMatrixAt(i,dummy.matrix);
        parts.setColorAt(i,new T.Color().setScalar(.86+.14*sin(42.38*i)));
      });
      world.add(parts);
    }
    const column=new T.CylinderGeometry(.53,.67,1,120,1);
    const pos=column.attributes.position;
    for(let k=0;k<pos.count;k++){
      const x=pos.getX(k),z=pos.getZ(k);
      const r=1-.067*Math.abs(sin(10*Math.atan2(z,x)));
      pos.setX(k,x*r);pos.setZ(k,z*r);
    }
    column.computeVertexNormals();
    batch(shafts,column,0xe5be87);
    batch(mouldings,new T.CylinderGeometry(.95,1,40,1),0xc99f6f);
    batch(stone,new T.BoxGeometry(),0xbe9262);
    batch(tiles,new T.BoxGeometry(),0xeed6a7);
    batch(inlay,new T.BoxGeometry(),0x804d26);
    const sun=new T.DirectionalLight(0xffe3a5,3.2);
    sun.position.set(7,5,-3);
    world.add(sun,new T.HemisphereLight(0xf7dfb7,0xd28a59,1.12));
    const shade=new T.MeshBasicMaterial({color:0x3b240e,opacity:.32,transparent:true,depthWrite:false});
    for(let i=0;i<20;i++){
      const stripe=mesh(world,new T.PlaneGeometry(10.4,1.2),shade,0,-3.51,6-i*4+1.1);
      stripe.rotation.order="YXZ";stripe.rotation.set(-PI/2,.33,0);
    }
    const dust=[];
    for(let i=0;i<3200;i++)dust.push(Math.random()*10-5,Math.random()*8-3.5,Math.random()*-74);
    const motes=new T.Points(geometry(dust),new T.PointsMaterial({color:0xfff7d5,size:1.8,transparent:true,opacity:.78,sizeAttenuation:false}));
    world.add(motes);
    return(v,time,px,py)=>{
      eye.aspect=w/h;
      eye.fov=(small?76:62)+10*sin(PI*v);
      eye.updateProjectionMatrix();
      const z=3-v*61;
      eye.position.set(1.2*sin(v*2*PI)+px*.38,-.68+.34*cos(v*3*PI)+py*.3,z);
      eye.lookAt(-.8*cos(v*3*PI)+px*.85,py*.65,z-7);
      eye.rotateZ(.065*sin(v*2*PI));
      motes.position.y=.26*sin(time*.43);
      renderer.render(world,eye);
    };
  }
  function render({
    p, px, py, power, scan, time, arrival, reduce, hover,

  }) {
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
      drawOrbit(range(4.86,4.86 + orbitLength,p),t,mx,my,reduce);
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
    dial.visible=p<.64;
    desk.visible=p>.37 && p<2.55;
    blob.visible=desk.visible;
    pages.visible=p>=2.55;
    if(dial.visible){
      const radius=small?min(w*.54,h*.32):min(w*.312,h*.483);
      const turn=reduce?0:(1-arrival)*1.24+p*1.9;
      dial.scale.setScalar(radius*(1+turn*.31));
      dial.position.set(0,small?h*.13:-h*.023,0);
      dial.rotation.set(-my*.26,mx*.26,turn);
      ecliptic.rotation.z=t*.063+scan*PI*.48;
      meridians.rotation.set(my*.48+scan*.67,mx*.58+scan*.67,-t*.079);
      sky.rotation.z=-t*.014;
      view.style.opacity=1-smooth(.1,.51,p);
      if(desk.visible) view.style.opacity=smooth(.37,.61,p);
      if (p>.37) dial.visible=false;
    }
    if (desk.visible) {
      const { open, zoom } = laptopPose(p, reduce);
      const fly = reduce ? 1 : smooth(0.37, 1.01, p);
      const framing = small
        ? min(w * mix(0.181, 0.176, open), h * 0.16)
        : min(workW * mix(0.272, 0.198, open), h * mix(0.204, 0.158, open));
      const scale = mix(framing, (workW * (1 + hover * 0.041)) / 3.84, zoom);
      desk.scale.setScalar(scale);

      // The lid stays fully open during the push in. Bring the camera
      // square to the display, then follow its actual centre to the origin.
      const square = smooth(0, 0.86, zoom);
      const tilt = mix(mix(0.77, 0.295, open), 0.14, square);
      const yaw = mix(-0.47, -0.06, open) + mx * 0.061;
      const roll = -0.21 * (1 - open) - 0.26 * (1 - fly) + my * 0.025;
      desk.rotation.set(tilt, yaw * (1 - square), roll * (1 - square));
      hinge.rotation.x = mix(PI * 0.5, -0.14, open);
      center.copy(display.position).applyEuler(hinge.rotation)
        .add(hinge.position).applyEuler(desk.rotation).multiplyScalar(scale);
      const frameY = -scale * mix(0.13, 1.17, open) + tFloat(t, reduce) * 4;
      desk.position.set(
        -center.x * square,
        -h * (1 - fly) + mix(frameY, -center.y, square),
        0,
      );
      screen.color.setScalar(reduce ? 1 : smooth(1.36, 1.86, p));
      blob.scale.set(6 * scale, 1.45 * scale, 1);
      blob.position.y = desk.position.y - scale * (1.55 * sin(tilt) + 0.25);
      sm.opacity = (1 - zoom) * fly * 0.68;

      // Pull the crop in around the actual plane as it approaches the viewer.
      // At the splice all four corners coincide with the first project.
      if (zoom > 0.32) {
        const margin = 1 - smooth(0.32, 0.99, zoom);
        const x = max(0, w / 2 - scale * (1.92 + margin * 0.78));
        const y = max(0, h / 2 - scale * (1.2 + margin * 1.8));
        view.style.clipPath = "inset(" + y + "px " + x + "px)";
      }
    }
    if (pages.visible) {
      const progress = smooth(2.67, 3.43, p) + smooth(3.69, 4.45, p);
      const start = smooth(2.55, 2.88, p),
        exit = smooth(4.63, 4.87, p);
      pages.scale.setScalar(1 + 0.93 * exit);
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
        card.material.transparent = small;
        card.material.opacity = small ? 1 - smooth(0.29, 0.71, dist) : 1;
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
function tFloat(t, reduced) {
  return reduced ? 0 : Math.sin(t * 1.25);
}
