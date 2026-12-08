let inputBox;
let submitBtn;
let strips = [];
let r, g, b;

function setup() {
  createCanvas(windowWidth, windowHeight);

  r = color(162, 95, 101, 200);
  g = color(155, 193, 147, 200);
  b = color(143, 178, 200, 200);

  inputBox = createInput('');
  inputBox.attribute('placeholder', 'How are you feeling today?');
  inputBox.attribute('maxlength', '90');
  inputBox.style('width', '320px');
  inputBox.style('padding', '8px 12px');

  inputBox.elt.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  });

  submitBtn = createButton('DONE');
  submitBtn.style('padding', '8px 14px');
  submitBtn.style('margin-left', '8px');
  submitBtn.mousePressed(handleSubmit);

  positionControls();
}

function positionControls() {
  let startX = max(20, (windowWidth - 430) / 2);
  let startY = windowHeight - 70;
  inputBox.position(startX, startY);
  submitBtn.position(startX + 332, startY);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  positionControls();
}

function handleSubmit() {
  let val = inputBox.value().trim();
  if (val.length > 0) {
    strips.push(new EmotionStrip(val));
    inputBox.value('');
  }
}

function draw() {
  background(250, 249, 246);

  for (let s of strips) {
    s.display();
  }
}

class EmotionStrip {
  constructor(txt) {
    this.txt = txt;
    this.col = random([r, g, b]);
    this.fontSize = 14;
    this.padX = 28;
    this.maxW = min(width * 0.75, 560);

    push();
    textFont('helvetica');
    textSize(this.fontSize);
    const rawW = textWidth(this.txt) + this.padX;
    this.w = constrain(rawW, 90, this.maxW);
    pop();

    this.isTwoLine = rawW > this.maxW;
    this.h = this.isTwoLine ? 52 : 36;

    this.x = random(24, max(24, width - this.w - 24));
    this.y = random(24, max(24, height - this.h - 90));
  }

  display() {
    push();
    translate(this.x, this.y);
    fill(this.col);
    noStroke();
    rect(0, 0, this.w, this.h, 2);

    fill(250, 247, 244, 210);
    textFont('helvetica');
    textSize(this.fontSize);
    textAlign(LEFT, CENTER);

    if (this.isTwoLine) {
      text(this.txt, 14, 6, this.w - 28, this.h - 12);
    } else {
      text(this.txt, 14, this.h / 2 + 1);
    }
    pop();
  }
}