// Desktop pet: wanders the page and swaps animations
(function () {
  const SIZE = 150;   // cat size in pixels
  const SPEED = 60;   // pixels per second
  const moving = ["wheel", "happy-dance"];
  const resting = ["alarm", "headphones", "paw-dance", "rocking-chair", "shy", "tumble"];

  const cat = document.createElement("img");
  cat.alt = "";
  cat.style.cssText = `position:fixed; left:0; top:0; width:${SIZE}px; height:${SIZE}px;
    z-index:9000; pointer-events:none; user-select:none;`;
  document.body.appendChild(cat);

  // Preload so switching doesn't flicker
  [...moving, ...resting].forEach(n => { new Image().src = `Cat/${n}.webp`; });

  const maxX = () => Math.max(0, window.innerWidth - SIZE);
  const maxY = () => Math.max(0, window.innerHeight - SIZE);
  const random = max => Math.random() * max;

  let x = random(maxX()), y = maxY(), current = "";

  function play(list) {
    const choices = list.filter(n => n !== current);
    current = choices[Math.floor(random(choices.length))];
    cat.src = `Cat/${current}.webp`;
  }

  function place() {
    cat.style.transform = `translate(${x}px, ${y}px)`;
  }

  function rest() {
    play(resting);
    setTimeout(wander, 4000 + random(5000));
  }

  function wander() {
    const targetX = random(maxX()), targetY = random(maxY());
    play(moving);
    let last = performance.now();

    requestAnimationFrame(function step(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      // keep the target on screen if the window shrinks
      const dx = Math.min(targetX, maxX()) - x;
      const dy = Math.min(targetY, maxY()) - y;
      const distance = Math.hypot(dx, dy);
      const move = SPEED * dt;

      if (distance <= move) {
        x += dx; y += dy;
        place();
        rest();
        return;
      }
      x += (dx / distance) * move;
      y += (dy / distance) * move;
      place();
      requestAnimationFrame(step);
    });
  }

  window.addEventListener("resize", () => {
    x = Math.min(x, maxX());
    y = Math.min(y, maxY());
    place();
  });

  place();
  rest();
})();
