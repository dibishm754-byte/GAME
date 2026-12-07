(() => {
  const canvas = document.getElementById('game-canvas');
  const context = canvas.getContext('2d');
  const stage = document.querySelector('.game-stage');
  const introCard = document.getElementById('intro-card');
  const startButton = document.getElementById('start-button');
  const objective = document.getElementById('objective');
  const objectiveText = document.getElementById('objective-text');
  const lessonCard = document.getElementById('lesson-card');
  const lessonClose = document.getElementById('lesson-close');
  const lessonDone = document.getElementById('lesson-done');
  const interactionHint = document.getElementById('interaction-hint');
  const mobileControls = document.getElementById('mobile-controls');
  const progressText = document.getElementById('progress-text');
  const helpButton = document.getElementById('help-button');
  const toast = document.getElementById('toast');

  const sceneWidth = 1000;
  const sceneHeight = 600;
  const instrumentX = 455;
  const player = { x: 190, direction: 1, moving: false, walkTime: 0 };
  const keysDown = new Set();
  let started = false;
  let lessonSeen = false;
  let frameTime = 0;
  let toastTimer;

  function resizeCanvas() {
    const bounds = stage.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(bounds.width * pixelRatio);
    canvas.height = Math.round(bounds.height * pixelRatio);
    context.setTransform(
      canvas.width / sceneWidth,
      0,
      0,
      canvas.height / sceneHeight,
      0,
      0
    );
  }

  function roundedRect(x, y, width, height, radius) {
    context.beginPath();
    context.roundRect(x, y, width, height, radius);
  }

  function drawCloud(x, y, scale) {
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.fillStyle = 'rgba(238, 241, 216, .38)';
    context.beginPath();
    context.ellipse(0, 8, 41, 12, 0, 0, Math.PI * 2);
    context.ellipse(-18, 2, 20, 15, 0, 0, Math.PI * 2);
    context.ellipse(5, -4, 24, 21, 0, 0, Math.PI * 2);
    context.ellipse(28, 4, 19, 13, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function drawPine(x, ground, scale, color) {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(x, ground - 190 * scale);
    context.lineTo(x - 53 * scale, ground - 85 * scale);
    context.lineTo(x - 25 * scale, ground - 85 * scale);
    context.lineTo(x - 68 * scale, ground - 18 * scale);
    context.lineTo(x + 68 * scale, ground - 18 * scale);
    context.lineTo(x + 25 * scale, ground - 85 * scale);
    context.lineTo(x + 53 * scale, ground - 85 * scale);
    context.closePath();
    context.fill();
    context.fillRect(x - 6 * scale, ground - 20 * scale, 12 * scale, 20 * scale);
  }

  function drawTree() {
    const ground = 470;
    context.save();
    context.fillStyle = '#73573c';
    context.beginPath();
    context.moveTo(795, ground);
    context.lineTo(817, 204);
    context.lineTo(850, 198);
    context.lineTo(873, ground);
    context.closePath();
    context.fill();
    context.fillStyle = 'rgba(39, 62, 42, .42)';
    context.beginPath();
    context.moveTo(827, 450);
    context.lineTo(837, 218);
    context.lineTo(850, 214);
    context.lineTo(855, 450);
    context.closePath();
    context.fill();

    const leaves = [
      [838, 159, 102, '#254b3b'],
      [777, 183, 70, '#315a42'],
      [890, 190, 75, '#345d43'],
      [812, 120, 71, '#416b49'],
      [868, 121, 76, '#3c6747'],
      [748, 228, 57, '#3e6648'],
      [911, 229, 61, '#2f573f'],
      [837, 76, 52, '#4b7550'],
      [786, 139, 49, '#527d53'],
      [900, 146, 54, '#4b754c']
    ];
    for (const [x, y, radius, color] of leaves) {
      context.fillStyle = color;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }

    context.strokeStyle = '#73573c';
    context.lineWidth = 15;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(835, 275);
    context.quadraticCurveTo(775, 205, 755, 176);
    context.moveTo(847, 260);
    context.quadraticCurveTo(902, 205, 925, 183);
    context.stroke();
    context.restore();
  }

  function drawInstrument() {
    const baseY = 462;
    context.save();
    context.strokeStyle = '#d1c8a9';
    context.lineWidth = 3;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(instrumentX, 408);
    context.lineTo(instrumentX - 25, baseY);
    context.moveTo(instrumentX, 408);
    context.lineTo(instrumentX + 25, baseY);
    context.moveTo(instrumentX, 408);
    context.lineTo(instrumentX, baseY);
    context.stroke();

    context.fillStyle = '#d8d1b5';
    roundedRect(instrumentX - 22, 385, 44, 27, 4);
    context.fill();
    context.fillStyle = '#375646';
    roundedRect(instrumentX - 12, 391, 24, 13, 2);
    context.fill();
    context.strokeStyle = '#c8ecac';
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(instrumentX + 1, 397);
    context.lineTo(instrumentX + 52, 293);
    context.stroke();
    context.fillStyle = '#e8d59b';
    context.beginPath();
    context.arc(instrumentX + 52, 293, 3, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = 'rgba(15, 39, 39, .78)';
    roundedRect(instrumentX - 45, 468, 90, 21, 3);
    context.fill();
    context.fillStyle = '#d6e5cf';
    context.font = '9px monospace';
    context.textAlign = 'center';
    context.fillText('SIGHTING SCOPE', instrumentX, 482);
    context.restore();
  }

  function drawPlayer(time) {
    const ground = 462;
    const stride = player.moving ? Math.sin(time * 12) * 4 : 0;
    const bob = player.moving ? Math.abs(Math.sin(time * 12)) * 2 : 0;

    context.save();
    context.translate(player.x, ground - bob);
    context.scale(player.direction, 1);
    context.fillStyle = 'rgba(18, 39, 31, .25)';
    context.beginPath();
    context.ellipse(0, 4, 19, 5, 0, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = '#433c32';
    context.lineWidth = 6;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(-5, -29);
    context.lineTo(-7 + stride, -7);
    context.moveTo(5, -29);
    context.lineTo(7 - stride, -7);
    context.stroke();

    context.fillStyle = '#d69d70';
    context.fillRect(-6, -52, 12, 8);
    context.fillStyle = '#d6c6a0';
    context.beginPath();
    context.moveTo(-12, -51);
    context.lineTo(12, -51);
    context.lineTo(9, -27);
    context.lineTo(-9, -27);
    context.closePath();
    context.fill();
    context.strokeStyle = '#d6c6a0';
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(-10, -48);
    context.lineTo(-16, -33);
    context.moveTo(10, -48);
    context.lineTo(15, -36);
    context.stroke();
    context.fillStyle = '#d69d70';
    context.beginPath();
    context.arc(0, -61, 8, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#425446';
    context.beginPath();
    context.arc(0, -64, 10, Math.PI, Math.PI * 2);
    context.lineTo(9, -60);
    context.lineTo(-9, -60);
    context.fill();
    context.restore();
  }

  function drawScene(time) {
    const sky = context.createLinearGradient(0, 0, 0, sceneHeight);
    sky.addColorStop(0, '#9bb69b');
    sky.addColorStop(.55, '#b8c5a0');
    sky.addColorStop(1, '#d4c99d');
    context.fillStyle = sky;
    context.fillRect(0, 0, sceneWidth, sceneHeight);

    context.fillStyle = 'rgba(249, 226, 161, .7)';
    context.beginPath();
    context.arc(685, 108, 40, 0, Math.PI * 2);
    context.fill();
    drawCloud(170, 104, .9);
    drawCloud(518, 148, .63);

    context.fillStyle = '#82977b';
    context.beginPath();
    context.moveTo(0, 340);
    context.quadraticCurveTo(180, 236, 360, 321);
    context.quadraticCurveTo(530, 236, 710, 307);
    context.quadraticCurveTo(850, 240, 1000, 306);
    context.lineTo(1000, 480);
    context.lineTo(0, 480);
    context.fill();

    drawPine(90, 402, .85, '#4d7054');
    drawPine(230, 393, .72, '#5c7956');
    drawPine(651, 396, .81, '#557653');
    drawPine(959, 402, .9, '#4b6a4e');

    const ground = context.createLinearGradient(0, 398, 0, 600);
    ground.addColorStop(0, '#687e53');
    ground.addColorStop(1, '#344f3c');
    context.fillStyle = ground;
    context.fillRect(0, 398, sceneWidth, 202);

    context.fillStyle = '#9b906c';
    context.beginPath();
    context.moveTo(263, 600);
    context.quadraticCurveTo(325, 510, 443, 477);
    context.quadraticCurveTo(554, 440, 604, 420);
    context.lineTo(710, 420);
    context.quadraticCurveTo(613, 499, 547, 600);
    context.fill();
    context.fillStyle = 'rgba(226, 205, 154, .46)';
    context.beginPath();
    context.moveTo(286, 600);
    context.quadraticCurveTo(369, 510, 485, 470);
    context.strokeStyle = 'rgba(222, 207, 165, .5)';
    context.lineWidth = 2;
    context.stroke();

    for (let i = 0; i < 38; i += 1) {
      const x = (i * 137 + 41) % sceneWidth;
      const y = 425 + ((i * 59) % 158);
      context.fillStyle = i % 3 === 0 ? 'rgba(206, 214, 143, .75)' : 'rgba(35, 75, 48, .55)';
      context.beginPath();
      context.ellipse(x, y, 2 + (i % 3), 1.5, 0, 0, Math.PI * 2);
      context.fill();
    }

    drawTree();
    drawInstrument();

    if (started && Math.abs(player.x - instrumentX) < 82) {
      const pulse = 1 + Math.sin(time * 3) * .1;
      context.strokeStyle = 'rgba(200, 236, 172, .65)';
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(instrumentX, 399, 33 * pulse, 0, Math.PI * 2);
      context.stroke();
    }

    drawPlayer(time);
    context.fillStyle = 'rgba(19, 46, 34, .12)';
    context.fillRect(0, 0, sceneWidth, sceneHeight);
  }

  function openLesson() {
    if (!started || Math.abs(player.x - instrumentX) > 82) return;
    lessonCard.hidden = false;
    lessonSeen = true;
    objectiveText.textContent = 'Study the instrument';
    progressText.textContent = 'FIELD NOTES DISCOVERED';
  }

  function closeLesson() {
    lessonCard.hidden = true;
    if (lessonSeen) {
      objectiveText.textContent = 'Introduction complete';
      progressText.textContent = 'INTRODUCTION COMPLETE';
    }
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2600);
  }

  function update(time) {
    const elapsed = Math.min((time - frameTime) / 1000 || 0, .04);
    frameTime = time;
    const left = keysDown.has('ArrowLeft') || keysDown.has('a');
    const right = keysDown.has('ArrowRight') || keysDown.has('d');
    const direction = Number(right) - Number(left);
    player.moving = started && direction !== 0 && lessonCard.hidden;

    if (player.moving) {
      player.direction = direction;
      player.x = Math.max(50, Math.min(950, player.x + direction * 190 * elapsed));
      player.walkTime += elapsed;
    }

    const nearInstrument = Math.abs(player.x - instrumentX) < 82;
    interactionHint.hidden = !started || !nearInstrument || !lessonCard.hidden;
    drawScene(player.walkTime);
    requestAnimationFrame(update);
  }

  startButton.addEventListener('click', () => {
    started = true;
    introCard.classList.add('is-hidden');
    window.setTimeout(() => { introCard.hidden = true; }, 260);
    objective.hidden = false;
    mobileControls.hidden = false;
    progressText.textContent = 'FIND THE FIELD INSTRUMENT';
    showToast('Use ← → or A / D to walk. Press E to inspect.');
  });

  lessonClose.addEventListener('click', closeLesson);
  lessonDone.addEventListener('click', closeLesson);
  document.getElementById('mobile-interact').addEventListener('click', openLesson);

  helpButton.addEventListener('click', () => {
    showToast('Walk with ← → or A / D. Stand beside the instrument and press E.');
  });

  document.querySelectorAll('[data-move]').forEach((button) => {
    const key = button.dataset.move === '-1' ? 'ArrowLeft' : 'ArrowRight';
    button.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      keysDown.add(key);
    });
    const release = () => keysDown.delete(key);
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (['ArrowLeft', 'ArrowRight', ' '].includes(key)) event.preventDefault();
    if (key === 'Escape' && !lessonCard.hidden) {
      closeLesson();
      return;
    }
    if ((key === 'e' || key === 'Enter') && started && lessonCard.hidden) {
      openLesson();
      return;
    }
    if (['ArrowLeft', 'ArrowRight', 'a', 'd'].includes(key) && started) keysDown.add(key);
  });

  window.addEventListener('keyup', (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keysDown.delete(key);
  });
  window.addEventListener('blur', () => keysDown.clear());
  window.addEventListener('resize', resizeCanvas);
  if ('ResizeObserver' in window) new ResizeObserver(resizeCanvas).observe(stage);

  resizeCanvas();
  requestAnimationFrame(update);
})();