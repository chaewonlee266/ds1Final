let inputBox;
let submitBtn;
let strips=[];
let r,g,b

function setup() {
  createCanvas(windowWidth, windowHeight);

  r = color(162, 95, 101,200);
  g = color(155, 193, 147, 200);  // g
  b = color(143, 178, 200,200); // b  

  inputBox = createInput('');

  inputBox.attribute('placeholder', 'How are you feeling today?');
  inputBox.attribute('maxlength', '90');
  inputBox.style('width', '320px');
  inputBox.style('padding', '8px 12px');

  inputBox.elt.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  });



  submitBtn = createButton('DONE');
  submitBtn.style('padding', '8px 14px');
  submitBtn.style('margin-left', '8px');
  submitBtn.mousePressed(handleSubmit);

  
  let startX = max(20, (windowWidth - 430) / 2);
  let startY = windowHeight - 70;
  inputBox.position(startX, startY);
  submitBtn.position(startX + 332, startY);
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
    this.text = txt;
    this.w = 200;
    this.h = 30;
    this.baseX = random(24, max(48, width - this.w - 24));
    this.baseY = random(36, max(120, height - this.h - 110));
    this.col = random([r,g,b]);
  }

  display() {
    push();
    translate(this.baseX, this.baseY);
    fill(this.col);
    noStroke();
    rect(0, 0, this.w, this.h, 2);
    fill(250, 247, 244, 170);
    textFont('Georgia');
    textSize(14);
    textAlign(LEFT, CENTER);
    text(this.text, 14, this.h / 2 + 1);

    pop();
  }
}