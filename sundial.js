// The two drawing planes let the fine orbit lines pass behind the marble
// and cross in front of the shoulders. The image itself always stays still.
function makeSundial() {
  const box = document.querySelector(".frontispiece");
  const back = document.querySelector("#dial").getContext("2d");
  const front = document.querySelector("#meridian").getContext("2d");
  const seal = document.querySelector(".turn");
  const sun = document.querySelector(".helios");
  const tau = 2 * Math.PI;
  const palette = ["#cd4626", "#316b59", "#354875"];
  const d = { x: 0, y: 0, r: 0 };
  let w,
    h,
    small,
    dpr,
    turn = 0,
    goal = 0,
    theme = 0,
    preview = null,
    offset = 0;

  function layout(width, height, portrait) {
    w = width;
    h = height;
    small = portrait;
    dpr = Math.min(window.devicePixelRatio, 2, Math.sqrt(4200000 / (w * h)));
    d.x = w * (small ? 0.5 : 0.754);
    d.y = h * (small ? 0.318 : 0.53);
    d.r = small
      ? Math.min(0.365 * w, 0.171 * h)
      : Math.min(0.193 * w, 0.355 * h);
    const widthOfBust = small ? 3.08 * d.r : Math.min(w * 0.735, h * 1.16);
    const top = d.y - d.r * 1.09 - widthOfBust * 0.146;
    const sealX = small ? d.x + d.r * 0.92 : d.x - d.r * 0.96;
    const sealY = small ? d.y + d.r * 0.72 : d.y + d.r * 0.73;
    const vars = {
      "--origin-x": d.x,
      "--origin-y": d.y,
      "--radius": d.r,
      "--marble-width": widthOfBust,
      "--marble-top": top,
      "--seal-x": sealX,
      "--seal-y": sealY,
    };
    for (const [name, value] of Object.entries(vars))
      document.documentElement.style.setProperty(name, value + "px");
    for (const c of [back, front]) {
      c.canvas.width = Math.round(w * dpr);
      c.canvas.height = Math.round(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, dpr * d.x, dpr * d.y);
    }
  }
  function colour() {
    sun.style.backgroundColor = palette[preview ?? theme];
    box.dataset.theme = preview ?? theme;
  }
  function wind() {
    goal += tau / 3;
    theme = (theme + 1) % 3;
    colour();
    redraw = true;
    seal.querySelector("i").style.rotate = goal + "rad";
  }
  seal.onclick = wind;
  for (const b of document.querySelectorAll("[data-lesson]")) {
    const enter = () => {
      preview = +b.dataset.lesson;
      colour();
    };
    const leave = () => {
      preview = null;
      colour();
    };
    b.addEventListener("pointerenter", enter);
    b.addEventListener("focus", enter);
    b.addEventListener("blur", leave);
    b.addEventListener("pointerleave", leave);
  }
  function line(c, x1, y1, x2, y2) {
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
  }
  function dot(c, x, y, r, fill) {
    c.fillStyle = fill;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
  }
  function star(c, x, y, r, angle, fill) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.fillStyle = fill;
    c.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (tau * i) / 16,
        length = i % 2 ? 0.19 * r : (i % 4 ? 0.54 : 1) * r;
      c.lineTo(Math.cos(a) * length, Math.sin(a) * length);
    }
    c.closePath();
    c.fill();
    c.restore();
  }
  function draw(now, dt, x, y, beat, reduce) {
    const t = reduce ? 0 : now / 1000;
    const r = d.r;
    turn = reduce ? goal : turn + (goal - turn) * (1 - Math.exp(-dt / 365));
    offset = reduce ? 0 : offset + dt * 0.000045;
    const spin = offset + turn + (reduce ? 0 : beat * 1.4);
    const dx = reduce ? 0 : x * 0.12,
      dy = reduce ? 0 : y * 0.11;
    for (const c of [back, front]) c.clearRect(-d.x, -d.y, w, h);
    const c = back;
    c.save();
    c.rotate(spin * 0.5 + dx);
    c.lineWidth = 0.85;
    c.strokeStyle = "#41312291";
    for (const a of [1.065, 1.24]) {
      c.beginPath();
      c.arc(0, 0, r * a, 0, tau);
      c.stroke();
    }
    // An engraved solar scale with long ticks every 15 degrees.
    for (let i = 0; i < 240; i++) {
      c.rotate(tau / 240);
      const major = i % 10 === 0;
      c.strokeStyle = major ? "#281d11bf" : "#3f2d1b70";
      line(c, r * 1.065, 0, r * (major ? 1.118 : 1.084), 0);
      if (i % 40 === 0) star(c, r * 1.24, 0, 0.041 * r, 0, "#211c17");
    }
    c.restore();
    c.save();
    c.rotate(-spin * 0.33 + dy);
    c.strokeStyle = "#5f402b55";
    c.lineWidth = 0.8;
    c.setLineDash([1.8, 5.4]);
    c.beginPath();
    c.arc(0, 0, r * 1.41, 0, tau);
    c.stroke();
    c.setLineDash([]);
    for (let i = 0; i < 8; i++) {
      c.rotate(tau / 8);
      dot(c, 1.41 * r, 0, i % 2 ? 1.65 : 3.3, i % 2 ? "#1d1916" : "#b44325");
    }
    c.restore();
    // Parallel engraved lines wrap around the lower half of the sun.
    c.save();
    c.rotate(dx * 0.35 + Math.sin(t * 0.27) * 0.042);
    for (let i = 0; i < 50; i++) {
      const y = r * (0.065 + 0.0185 * i),
        edge = Math.sqrt(Math.max(0, r * r - y * y));
      c.strokeStyle = "#401b1643";
      c.lineWidth = 0.5 + i * 0.045;
      line(c, -edge, y, edge, y);
    }
    c.restore();
    const phase = spin - 0.83;
    dot(
      back,
      r * 1.065 * Math.cos(phase),
      r * 1.065 * Math.sin(phase),
      0.025 * r,
      "#211c17",
    );
    // An inclined orbital path with one dark and one ivory satellite.
    const tilt = -0.38 + dy + 0.1 * Math.sin(t * 0.45) + 0.12 * Math.sin(turn);
    const minor = 0.455 + dx + 0.053 * Math.sin(t * 0.4 + turn);
    for (const [c, first] of [
      [back, Math.PI],
      [front, 0],
    ]) {
      c.save();
      c.rotate(tilt);
      c.lineWidth = small ? 0.9 : 1.12;
      c.strokeStyle = c === back ? "#291e16b5" : "#392b20bf";
      c.beginPath();
      c.ellipse(0, 0.085 * r, r * 1.42, r * minor, 0, first, first + Math.PI);
      c.stroke();
      if (c === front) {
        c.strokeStyle = "#ffedc3c9";
        c.lineWidth = 1.1;
        c.beginPath();
        c.ellipse(0, 0.085 * r, r * 1.42, r * minor, 0, 0.83, 2.23);
        c.stroke();
      }
      for (let j = 0; j < 2; j++) {
        const a =
          (((spin * 2.65 + t * 0.11 + Math.PI * j + 0.35) % tau) + tau) % tau;
        if (a < first || a >= first + Math.PI) continue;
        const sx = r * 1.42 * Math.cos(a),
          sy = r * (0.085 + minor * Math.sin(a));
        dot(c, sx, sy, r * 0.023, "#f7edda");
        dot(c, sx, sy, r * 0.016, "#211b14");
      }
      c.restore();
    }
    const accent = palette[preview ?? theme];
    star(back, -1.12 * r, -0.66 * r, 0.065 * r, -spin * 0.42, accent);
    star(back, 1.24 * r, 0.48 * r, 0.045 * r, spin * 0.62, "#211b14");
  }
  return { layout, draw, wind, center: d };
}
