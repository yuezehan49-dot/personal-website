const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

$("#year").textContent = new Date().getFullYear();

// 导航跟随当前阅读位置，手机菜单在选中或移开焦点后收回。
const header = $(".site-header");
const menuButton = $(".menu-toggle");
const links = $$(".nav-links a");
const sections = links.map(link => $(link.hash));

function setMenu(open) {
  header.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
}
menuButton.onclick = () => setMenu(!header.classList.contains("open"));
document.addEventListener("click", e => {
  if (!menuButton.contains(e.target)) setMenu(false);
});
header.addEventListener("focusout", e => {
  if (!header.contains(e.relatedTarget)) setMenu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && header.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

function trackSection() {
  header.classList.toggle("scrolled", scrollY > 24);
  const nearEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  let current = sections.findLastIndex(el => el.getBoundingClientRect().top <= header.offsetHeight + 36);
  if (nearEnd) {
    const target = links.findIndex(link => link.hash === location.hash);
    // 高屏上，手记和关于可能同时完整显示。保留访客点选的章节。
    current = target >= 0 && sections[target].getBoundingClientRect().top >= header.offsetHeight - 2
      ? target : sections.length - 1;
  }
  links.forEach((link, i) => {
    if (i === current && !link.hasAttribute("aria-current")) link.setAttribute("aria-current", "location");
    else if (i !== current) link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", trackSection, {passive: true});
window.addEventListener("resize", trackSection);
window.addEventListener("hashchange", trackSection);
trackSection();

// 只在访客选择时切换风景。
const scenes = $$(".scene");
const names = ["暮色灯塔", "星河入海", "晨帆初起"];
let sceneIndex = 0;
function switchScene(step) {
  sceneIndex = (sceneIndex + step + scenes.length) % scenes.length;
  scenes.forEach((image, i) => image.classList.toggle("visible", i === sceneIndex));
  $(".counter b").textContent = String(sceneIndex + 1).padStart(2, "0");
  $(".progress").style.setProperty("--offset", sceneIndex * 100 + "%");
  $("#scene-name").textContent = names[sceneIndex];
}
$(".previous").onclick = () => switchScene(-1);
$(".next").onclick = () => switchScene(1);
for (const [x, y] of [[6,23],[24,8],[41,19],[49,32],[57,12],[68,26],[75,17],[93,22],[29,21],[14,14],[35,6],[59,27]]) {
  const star = document.createElement("i");
  star.style.cssText = 'left:' + x + '%;top:' + y + '%;animation-delay:-' + (x % 7) + 's';
  $(".twinkles").append(star);
}

$$("[data-view]").forEach(button => {
  button.onclick = () => {
    $(".works").dataset.layout = button.dataset.view;
    $$("[data-view]").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
    trackSection();
  };
});

$$("[data-project]").forEach(button => {
  button.onclick = () => {
    const dialog = document.getElementById(button.dataset.project);
    dialog.showModal();
    if (dialog.id === "constellation") drawStars();
  };
});
$$("dialog").forEach(dialog => {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
});

// 海浪声由三层不同频段和起伏周期的噪声合成，两处播放键共用同一音源。
let sound;
const volume = $("#volume");
function createWaves() {
  const context = new AudioContext();
  const output = context.createGain();
  output.gain.value = 0;
  output.connect(context.destination);
  const noise = context.createBuffer(2, context.sampleRate * 9, context.sampleRate);
  for (let channel = 0; channel < noise.numberOfChannels; channel++) {
    const data = noise.getChannelData(channel);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  for (const [freq, period, level, start] of [[215, 8.9, 0.8, 0], [670, 6.2, 0.37, 3], [2550, 4.7, 0.075, 7]]) {
    const source = context.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = freq;
    filter.Q.value = -3;
    const layer = context.createGain();
    layer.gain.value = level;
    const swell = context.createOscillator();
    swell.frequency.value = 1 / period;
    const depth = context.createGain();
    depth.gain.value = level * .76;
    swell.connect(depth).connect(layer.gain);
    source.connect(filter).connect(layer).connect(output);
    swell.start();
    source.start(0, start);
  }
  return {context, output, playing: false};
}
function setVolume() {
  if (!sound) return;
  const {context, output, playing} = sound;
  output.gain.setTargetAtTime(playing ? volume.value / 100 : 0, context.currentTime, .08);
}
volume.oninput = setVolume;
const playButtons = $$("[data-audio]");
let suspendDelay;
async function toggleWaves() {
  try {
    sound ??= createWaves();
    clearTimeout(suspendDelay);
    const { context } = sound;
    if (!sound.playing) await context.resume();
    sound.playing = !sound.playing;
    setVolume();
    if (!sound.playing) suspendDelay = setTimeout(() => context.suspend(), 450);
    playButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(sound.playing));
      const short = button.classList.contains("sound-toggle");
      button.querySelector(".sound-label").textContent = short
        ? (sound.playing ? "暂停" : "听海")
        : (sound.playing ? "暂停海浪声" : "播放海浪声");
    });
  } catch {
    const notice = $(".notice");
    ($("dialog[open]") || document.body).append(notice);
    notice.textContent = "暂时无法播放，请检查浏览器的声音权限。";
    notice.hidden = false;
    setTimeout(() => notice.hidden = true, 4000);
  }
}
playButtons.forEach(button => button.onclick = toggleWaves);

function downloadImage(canvas, filename) {
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = filename + ".png";
  link.click();
}

// 保留可直接选中的色值，便于浏览器禁止写入剪贴板时手动复制。
const colors = ["#451728", "#923443", "#DE544A", "#FF9556", "#FFE2A2"];
colors.forEach(color => {
  const button = document.createElement("button");
  button.style.setProperty("--color", color);
  button.textContent = color;
  button.setAttribute("aria-label", "复制 " + color);
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(color);
      $("#copy-status").textContent = "已复制 " + color;
    } catch {
      $("#copy-status").textContent = color;
      const selection = window.getSelection();
      selection.selectAllChildren($("#copy-status"));
    }
  };
  $(".swatches").append(button);
});
$("#save-palette").onclick = () => {
  const card = document.createElement("canvas");
  card.width = 1200;
  card.height = 540;
  const ctx = card.getContext("2d");
  ctx.fillStyle = "#080F1E";
  ctx.fillRect(0, 0, card.width, card.height);
  ctx.font = "26px monospace";
  ctx.textAlign = "center";
  colors.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.fillRect(i * 240, 0, 240, 445);
    ctx.fillText(color, i * 240 + 120, 502);
  });
  downloadImage(card, "暮屿-落日色卡");
};

// 连星图用固定分辨率绘制，保存在访客自己的设备上。
const sky = $("#constellation canvas");
const backdrop = $("#projects article:last-child img");
const points = [];
const cursor = {x: sky.width / 2, y: sky.height / 2};
let showCursor = false;
function drawStars(canvas = sky) {
  const ctx = canvas.getContext("2d");
  const {width, height} = canvas;
  if (canvas === sky && backdrop.naturalWidth) {
    const ratio = height / backdrop.naturalHeight;
    const scaledWidth = ratio * backdrop.naturalWidth;
    ctx.drawImage(backdrop, (width - scaledWidth) / 2, 0, scaledWidth, height);
    ctx.fillStyle = "rgba(7,12,35,.28)";
  } else {
    // 直接用 file:// 打开时，部分浏览器不允许导出包含本地图片的画布。
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#0B153D");
    gradient.addColorStop(1, "#705898");
    ctx.fillStyle = gradient;
  }
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#fff2cb";
  ctx.lineWidth = 3;
  ctx.beginPath();
  points.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.stroke();
  ctx.save();
  ctx.fillStyle = "#ffedbf";
  ctx.shadowColor = "#ffcd77";
  ctx.shadowBlur = 24;
  for (const p of points) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  if (showCursor) {
    ctx.beginPath();
    ctx.arc(cursor.x, cursor.y, 19, 0, Math.PI * 2);
    ctx.stroke();
  }
  $$("#constellation .panel-row button").forEach(b => b.disabled = !points.length);
}
backdrop.addEventListener("load", () => drawStars());
sky.onclick = e => {
  const rect = sky.getBoundingClientRect();
  showCursor = false;
  cursor.x = (e.clientX - rect.left) * sky.width / rect.width;
  cursor.y = (e.clientY - rect.top) * sky.height / rect.height;
  points.push({...cursor});
  drawStars();
};
sky.onfocus = () => { showCursor = sky.matches(":focus-visible"); drawStars(); };
sky.onblur = () => { showCursor = false; drawStars(); };
sky.onkeydown = e => {
  const directions = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]};
  if (directions[e.key]) {
    const [dx, dy] = directions[e.key];
    cursor.x = Math.min(sky.width - 10, Math.max(10, cursor.x + 24 * dx));
    cursor.y = Math.min(sky.height - 10, Math.max(10, cursor.y + 24 * dy));
  } else if (e.key === "Enter" || e.key === " ") points.push({...cursor});
  else return;
  e.preventDefault();
  showCursor = true;
  drawStars();
};
$("#undo").onclick = () => { points.pop(); drawStars(); };
$("#clear").onclick = () => { points.length = 0; drawStars(); };
$("#save-stars").onclick = () => {
  try {
    downloadImage(sky, "暮屿-连星图");
  } catch (e) {
    if (e.name !== "SecurityError") throw e;
    const copy = sky.cloneNode();
    drawStars(copy);
    downloadImage(copy, "暮屿-连星图");
  }
};
