let s; // scale factor

function setup() {
  createCanvas(500, 130);
  stroke('white');
  strokeWeight(0.5);

  // generate random scale between 0.5 and 2 every refresh
  s = random(0.5, 7);
}

function draw() {
  background(0);

  let t = millis() * 0.003; // time for floating effect

  push();
  scale(s); // apply the random scale to everything
  // Layer 1
  for (let offset = 10; offset <= 500; offset += 10) {
    for (let y = 20; y <= 40; y++) {
      let x = offset + sin(y * 0.4) * 2 + sin(t + offset*0.05) * 2;
      let yPos = y + sin(t + offset*0.1) * 15;
      line(x, yPos, x, yPos + 1);
    }
  }

  // Layer 2
  for (let offset = 17; offset <= 500; offset += 10) {
    for (let y = 10; y <= 30; y++) {
      let x = offset + sin(y * 0.4) * 2 + sin(t + offset*0.05) * 2;
      let yPos = y + 70 + sin(t + offset*0.1) * 1;
      line(x, yPos, x, yPos + 1);
    }
  }

  // Layer 3
  for (let offset = 1; offset <= 500; offset += 10) {
    for (let y = 10; y <= 30; y++) {
      let x = offset + sin(y * 0.4) * 2 + sin(t + offset*0.05) * 2;
      let yPos = y + 50 + sin(t + offset*0.1) * 3;
      line(x, yPos, x, yPos + 1);
    }
  }

  // Layer 4
  for (let offset = 3; offset <= 500; offset += 10) {
    for (let y = 10; y <= 30; y++) {
      let x = offset + sin(y * 0.4) * 2 + sin(t + offset*0.05) * 2;
      let yPos = y + 30 + sin(t + offset*0.1) * 9;
      line(x, yPos, x, yPos + 1);
    }
  }

  // Extra Layer
  for (let offset = 3; offset <= 500; offset += 10) {
    for (let y = 10; y <= 80; y++) {
      let x = offset + sin(y * 0.4) * 2 + sin(t + offset*0.05) * 2;
      let yPos = y + 30 + sin(t + offset*0.1) * -20;
      line(x, yPos, x, yPos + 1);
    }
  }
  pop();
}
