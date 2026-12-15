let inputBox;
let submitBtn;
let strips = [];
let selectedColorKey = null;

const DEFAULT_PLACEHOLDER = 'How are you feeling today?';

let palette = [
  { key: 'r', rgb: [162, 95, 101], text: [110, 42, 50], placeholder: 'Anger & Disgust' },
  { key: 'g', rgb: [155, 193, 147], text: [58, 105, 56], placeholder: 'Embarrassment & Guilt' },
  { key: 'b', rgb: [143, 178, 200], text: [48, 86, 118], placeholder: 'Sadness & Distress' }
];

function setup() {
  createCanvas(windowWidth, windowHeight);

  inputBox = createInput('');
  inputBox.attribute('placeholder', DEFAULT_PLACEHOLDER);
  inputBox.attribute('maxlength', '200');
  inputBox.style('width', '320px');
  inputBox.style('padding', '8px 12px');
  inputBox.parent('controls');

  inputBox.elt.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  });

  submitBtn = createButton('DONE');
  submitBtn.mousePressed(handleSubmit);
  submitBtn.parent('controls');
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

const colorChips = document.querySelectorAll('.color-chip');

function resetSelection() {
  selectedColorKey = null;
  if (inputBox) {
    inputBox.attribute('placeholder', DEFAULT_PLACEHOLDER);
  }
  colorChips.forEach((c) => {
    c.classList.remove('is-selected');
    c.setAttribute('aria-pressed', 'false');
  });
}

function handleSubmit() {
  let val = inputBox.value().trim();
  if (val.length > 0) {
    strips.push(new EmotionStrip(val, selectedColorKey));
    inputBox.value('');
    resetSelection();
  }
}

function draw() {
  background(250, 249, 246);

  for (let s of strips) {
    s.display();
  }
}

class EmotionStrip {
  constructor(txt, colorKey = null) {
    this.txt = txt;

    const picked = colorKey
      ? palette.find((item) => item.key === colorKey) || random(palette)
      : random(palette);
    this.rgb = picked.rgb;
    this.col = color(this.rgb[0], this.rgb[1], this.rgb[2], 200);
    this.textCol = color(picked.text[0], picked.text[1], picked.text[2], 200);

    this.fontSize = 15;
    this.lineH = 20;
    this.padX = 28;
    this.padY = 16;
    this.maxW = min(width * 0.75, 560);

    push();
    textFont('helvetica');
    textSize(this.fontSize);
    textLeading(this.lineH);

    const innerMaxW = this.maxW - this.padX;
    const rawW = textWidth(this.txt) + this.padX;

    if (rawW <= this.maxW) {
      this.w = max(90, rawW);
      this.lines = [this.txt];
    } else {
      this.w = this.maxW;
      this.lines = this.wrapLines(this.txt, innerMaxW, 3);
    }
    pop();

    this.lineCount = this.lines.length;
    this.h = max(36, this.lineCount * this.lineH + this.padY);

    this.x = random(24, max(24, width - this.w - 24));
    this.y = random(24, max(24, height - this.h - 90));
  }

  wrapLines(str, maxLineW, maxLines = Infinity) {
    const result = [];
    const tokens = str.split(/(\s+)/);
    let current = '';

    for (let token of tokens) {
      if (!token) continue;
      const candidate = current + token;

      if (textWidth(candidate) <= maxLineW) {
        current = candidate;
      } else {
        if (current.trim().length > 0) {
          result.push(current.trimEnd());
          if (result.length === maxLines) return result;
          current = token.trimStart();
        } else {
          current = token;
        }

        while (textWidth(current) > maxLineW && current.length > 1) {
          let cut = current.length - 1;
          while (cut > 1 && textWidth(current.slice(0, cut)) > maxLineW) {
            cut--;
          }
          result.push(current.slice(0, cut));
          if (result.length === maxLines) return result;
          current = current.slice(cut).trimStart();
        }
      }
    }

    if (current.trim().length > 0 && result.length < maxLines) {
      result.push(current.trimEnd());
    }
    return result.length ? result : [str];
  }

  display() {
    push();
    translate(this.x, this.y);
    fill(this.col);
    noStroke();
    rect(0, 0, this.w, this.h, 2);

    fill(this.textCol);
    textFont('helvetica');
    textSize(this.fontSize);
    textLeading(this.lineH);
    textAlign(LEFT, TOP);

    const startY = (this.h - this.lineCount * this.lineH) / 2;
    for (let i = 0; i < this.lines.length; i++) {
      text(this.lines[i], this.padX / 2, startY + i * this.lineH);
    }
    pop();
  }
}

const infoBtn = document.getElementById('infoBtn');
const infoModal = document.getElementById('infoModal');
const closeInfoBtn = document.getElementById('closeInfoBtn');

function openInfo() {
  infoModal.hidden = false;
}

function closeInfo() {
  infoModal.hidden = true;
}

infoBtn.addEventListener('click', openInfo);
closeInfoBtn.addEventListener('click', closeInfo);

infoModal.addEventListener('click', (e) => {
  if (e.target === infoModal) closeInfo();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !infoModal.hidden) closeInfo();
});

colorChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    selectedColorKey = chip.dataset.key;

    const picked = palette.find((item) => item.key === selectedColorKey);
    if (picked && inputBox) {
      inputBox.attribute('placeholder', picked.placeholder);
    }

    colorChips.forEach((c) => {
      const active = c === chip;
      c.classList.toggle('is-selected', active);
      c.setAttribute('aria-pressed', String(active));
    });
  });
});
