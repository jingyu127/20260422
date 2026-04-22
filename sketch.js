let angle = 0;
let radius = 180; 
let cabinCount = 8; 
let cabins = [];

// 雲朵物件 (背景飄動用)
let clouds = [
  { x: 100, y: 100, size: 50, speed: 0.2 },
  { x: 300, y: 80,  size: 70, speed: 0.15 },
  { x: 500, y: 150, size: 60, speed: 0.25 },
  { x: 50,  y: 200, size: 40, speed: 0.1 }
];

// 作品集連結資料
let portfolioData = [
  { name: "W1",   url: "https://jingyu127.github.io/week1/" },
  { name: "W2-1", url: "https://jingyu127.github.io/week2/" },
  { name: "W2-2", url: "https://jingyu127.github.io/week2-2/" },
  { name: "W3",   url: "https://jingyu127.github.io/week3/" },
  { name: "W4",   url: "https://jingyu127.github.io/week4/" },
  { name: "W5",   url: "https://jingyu127.github.io/20260324/" },
  { name: "W7-1", url: "https://jingyu127.github.io/20260407/" },
  { name: "W7-2", url: "https://jingyu127.github.io/20260413/" }
];

let cabinColors, frameColor, woodColor, woodStroke;

function setup() {
  let container = document.getElementById('canvas-container');
  let canvas = createCanvas(container.offsetWidth, container.offsetHeight);
  canvas.parent('canvas-container');
  textAlign(CENTER, CENTER);
  
  cabinColors = [
    color(100, 200, 230), color(170, 220, 80), color(255, 220, 70), color(245, 150, 180)
  ];
  frameColor = color(160, 70, 70);   
  woodColor = color(240, 225, 200);  
  woodStroke = color(80, 50, 30);    
}

function windowResized() {
  let container = document.getElementById('canvas-container');
  resizeCanvas(container.offsetWidth, container.offsetHeight);
}

function draw() {
  background(225, 245, 255); 
  
  for (let cloud of clouds) {
    drawCloud(cloud.x, cloud.y, cloud.size);
    cloud.x += cloud.speed; 
    if (cloud.x > width + 100) cloud.x = -100;
  }
  
  // 綠地
  noStroke();
  fill(200, 230, 180); 
  beginShape();
  vertex(0, height);
  vertex(0, height * 0.75);
  bezierVertex(width * 0.3, height * 0.7, width * 0.7, height * 0.8, width, height * 0.75);
  vertex(width, height);
  endShape(CLOSE);

  // --- 告示牌位置修正 ---
  // 左邊告示牌：x 座標調回 130，y 維持在 height-120
  drawWoodenSign(130, height - 120, 180, 70, "‖ 作品集摩天輪 ‖", "‖ 葉亭妤 ‖ 414730142 ‖", 14, 12);
  
  // 右邊告示牌：x 座標維持在 width-100，y 位置較高
  drawWoodenSign(width - 100, height - 180, 140, 60, "‖ 操作說明 ‖", "點擊車廂查看作品", 13, 11);

  push();
  translate(width / 2, height / 2);
  drawStripeLeg(-85, height * 0.4, 15, frameColor); 
  drawStripeLeg(85, height * 0.4, 15, frameColor);  
  stroke(frameColor);
  strokeWeight(5);
  noFill();
  ellipse(0, 0, radius * 2);
  for (let i = 0; i < cabinCount; i++) {
    let theta = angle + TWO_PI / cabinCount * i;
    let cx = radius * cos(theta);
    let cy = radius * sin(theta);
    stroke(frameColor);
    strokeWeight(2);
    line(0, 0, cx, cy);
  }
  for (let i = 0; i < cabinCount; i++) {
    let theta = angle + TWO_PI / cabinCount * i;
    let x = radius * cos(theta);
    let y = radius * sin(theta);
    let d = dist(mouseX - width/2, mouseY - height/2, x, y);
    push();
    translate(x, y);
    let baseColor = cabinColors[i % 4];
    if (d < 35) { scale(1.15); cursor(HAND); }
    let cw = 75, ch = 75;
    fill(baseColor);
    stroke(frameColor);
    strokeWeight(2);
    rectMode(CENTER);
    rect(0, 0, cw, ch, 37); 
    fill(255);
    arc(0, 0, cw, ch, PI, 0, CHORD); 
    line(0, 0, 0, -ch/2); 
    fill(255);
    noStroke();
    textSize(15);
    textStyle(BOLD);
    text(portfolioData[i].name, 0, ch/4); 
    pop();
    cabins[i] = { x: x + width/2, y: y + height/2 };
  }
  pop();

  push();
  translate(width / 2, height / 2);
  fill(255);
  stroke(255, 210, 0); 
  strokeWeight(4);
  ellipse(0, 0, 85, 85); 
  rotate(-HALF_PI); 
  fill(255, 150, 0); 
  noStroke();
  drawStar(0, 0, 14, 32, 5); 
  pop();

  angle += 0.007; 
  if (!isMouseOverAnyCabin()) cursor(ARROW);
}

// 告示牌繪製
function drawWoodenSign(x, y, w, h, line1, line2, ts1, ts2) {
  push();
  translate(x, y);
  stroke(woodStroke);
  strokeWeight(2);
  fill(woodColor);
  rectMode(CORNER);
  rect(-4, h/2 - 5, 8, 40); // 支柱
  rectMode(CENTER);
  strokeWeight(2);
  fill(woodColor);
  rect(0, 0, w, h, 8); // 板面
  noStroke();
  fill(woodStroke);
  textStyle(BOLD);
  textSize(ts1);
  text(line1, 0, -h/4 + 2);
  textSize(ts2);
  text(line2, 0, h/4 - 2);
  pop();
}

function drawStripeLeg(bx, by, legW, sColor) {
  stroke(sColor); strokeWeight(2); fill(255);
  beginShape(); vertex(-legW/2, 0); vertex(legW/2, 0); vertex(bx + legW/2, by); vertex(bx - legW/2, by); endShape(CLOSE);
  noStroke(); fill(255, 150, 50); 
  let steps = 12;
  for (let s = 1; s < steps; s += 2) {
    let y1 = map(s, 0, steps, 0, by); let y2 = map(s + 1, 0, steps, 0, by);
    let x1s = map(s, 0, steps, -legW/2, bx - legW/2); let x1e = map(s, 0, steps, legW/2, bx + legW/2);
    let x2s = map(s + 1, 0, steps, -legW/2, bx - legW/2); let x2e = map(s + 1, 0, steps, legW/2, bx + legW/2);
    beginShape(); vertex(x1s, y1); vertex(x1e, y1); vertex(x2e, y2); vertex(x2s, y2); endShape(CLOSE);
  }
}

function drawStar(x, y, r1, r2, n) {
  let ang = TWO_PI / n; let halfAng = ang / 2.0;
  beginShape();
  for (let a = 0; a < TWO_PI; a += ang) {
    let sx = x + cos(a) * r2; let sy = y + sin(a) * r2; vertex(sx, sy);
    sx = x + cos(a + halfAng) * r1; sy = y + sin(a + halfAng) * r1; vertex(sx, sy);
  }
  endShape(CLOSE);
}

function drawCloud(x, y, s) {
  fill(255, 230); noStroke();
  ellipse(x, y, s, s);
  ellipse(x + s * 0.5, y + s * 0.1, s * 0.8, s * 0.8);
  ellipse(x - s * 0.3, y + s * 0.1, s * 0.7, s * 0.7);
}

function isMouseOverAnyCabin() {
  for (let i = 0; i < cabinCount; i++) {
    let d = dist(mouseX, mouseY, cabins[i].x, cabins[i].y);
    if (d < 35) return true;
  }
  return false;
}

function mousePressed() {
  for (let i = 0; i < cabinCount; i++) {
    let d = dist(mouseX, mouseY, cabins[i].x, cabins[i].y);
    if (d < 35) { document.getElementById('contentFrame').src = portfolioData[i].url; }
  }
}