function setup(){ 
  createCanvas(400,600); 
  frameRate(30);
}

const X_origin = 166.67;

function flip(a){
  return 2*X_origin-a;
}

let fadeAlpha = 0;
let fadeState = "none";
let fadeFrame = 0;
let fadeDone = false;
let shake = false;
let shakeFrame = 0;
let shakeStartFrame = 0;
let isPlaying = true;
let shakeX = 10;
let shakeY = 2;

function draw(){ 
  background(255); 
  noStroke(); 

  // 텍스트
  if (shake) {
    if (isPlaying) {
      push();
      textAlign(CENTER, TOP);
      textSize(32);
      fill('#262626');
      textFont('Arial Black');
      text("Press To Stop Music", width / 2, 30);
      pop();
    }
    else {
      push();
      textAlign(CENTER, TOP);
      textSize(32);
      fill('#262626');
      textFont('Arial Black');
      text("Press To Play Music", width / 2, 30);
      pop();
    }
  }

  // 진동 좌표
  let tx = -50;
  let ty = -50;
  if (shake && isPlaying) {
    let shakeSpeed = 0.2;
    let t = (frameCount - shakeStartFrame) * shakeSpeed;
    tx += sin(t * 2) * shakeX;
    ty += cos(t * 2) * shakeY;
    shakeFrame++;
  }

  translate(tx, ty); 
  scale(1.5);

  // 헤드폰 곡선
  fill('#404040');
  ellipse(166.4, 163.3, 174.5, 138);

  fill('#FFFFFF');
  ellipse(166.4, 161.7, 165.5, 126);
  rect(65,160,200,100);

  // 옷
  fill('#DDD5CF');
  push();
  stroke('#262626');
  strokeWeight(2);
  quad(180,330, 365,370, 330,535, 145,495);
  quad(flip(180),330, flip(365),370, flip(330),535, flip(145),495);
  noStroke();
  rect(120, 330, 90, 160);
  pop();

  // 목
  fill('#FDDEBF');
  push();
  stroke('#262626');
  strokeWeight(4);
  ellipse(165.5, 334.7, 92, 75);
  noStroke();
  rect(119.5, 268, 92, 67);
  ellipse(165.5, 334.7, 92, 75);
  pop();

  // 헤드폰 줄
  let yPos;

  if (frameCount < 30) {
    yPos = 400 - (130 / 30) * frameCount;
  } else if (frameCount < 90) {
    yPos = 270 - (20 / 60) * (frameCount - 30);
  } else {
    yPos = 250;
    if (fadeState === "none" && !fadeDone) {
      fadeState = "out";
      fadeFrame = 0;
      fadeDone = true;
    }
  }

  push();
  fill('#404040');
  rect(95, yPos, 5, 300);
  fill(255, 255, 0);
  stroke('#404040');
  rect(96.25, yPos-15, 2.5, 15);
  pop();

  // 헤드폰 이어컵
  fill('#404040');
  rect(225, 185, 20, 70);
  rect(88, 185, 20, 70);

  // 머리카락 베이스
  fill('#262626');
  rect(97.5, 143, 138.5, 50.5);

  push();
  translate(X_origin, 139.5); 
  ellipse(0, 0, 138.5, 74);
  pop();

  // 머리카락 가르마
  fill('#FEECDA');
  push();

  let partOffset = 0;
  if (shake && isPlaying) {
    let shakeSpeed = 0.2;
    let t = (frameCount - shakeStartFrame) * shakeSpeed;
    partOffset = sin(t * 2) * 2;
  }

  translate(196 + partOffset, 175.5); 
  ellipse(0, 0, 29.5, 60);
  pop();

  // 얼굴 베이스
  rect(109, 193.5, 117, 67);
  quad(flip(204), 247.5, flip(224.5), 260, flip(195), 302.5, flip(177), 289);
  quad(204, 247.5, 224.5, 260, 195, 302.5, 177, 289);

  // 얼굴 턱
  push();
  translate(X_origin, 300); 
  ellipse(0, 0, 58, 28);
  pop();

  rect(135, 247.5, 64, 44);

  // 헤드폰
  let unitScale = 1;
  if (shake && isPlaying) {
    let shakeSpeed = 0.2;
    let t = (frameCount - shakeStartFrame) * shakeSpeed;
    unitScale = 1.15 + sin(t * 2) * 0.15;
  }

  fill('#404040');
  push();
  translate(73 + 8, 200 + 20);
  scale(unitScale);
  rect(-8, -20, 16, 40);
  pop();

  push();
  translate(244.5 + 8, 200 + 20);
  scale(unitScale);
  rect(-8, -20, 16, 40);
  pop();

  rect(79.4, 160, 4.4, 40);
  rect(249, 160, 4.4, 40);


  // 머리카락 옆 볼륨
  fill('#262626');
  push();
  translate(101.5, 160); 
  rotate(1.7); 
  ellipse(0, 0, 67, 26.7);
  pop();

  push();
  translate(flip(101.5), 160); 
  rotate(1.45); 
  ellipse(0, 0, 67, 26.7);
  pop();

  // 눈썹
  fill('#262626');
  rect(176.5, 189.5, 42, 6);

  fill('#262626');
  rect(115, 189.5, 42, 6);

  // 오른쪽 눈 아이라인
  fill('#262626');
  push();
  translate(196.4, 216.7); 
  rotate(3.1); 
  ellipse(0, 0, 31, 18.5);
  pop();

  push();
  translate(205.3, 216.4); 
  rotate(-2.8); 
  ellipse(0, 0, 31, 15);
  pop();

  // 오른쪽 눈 흰자
  fill('#F2F2F2');
  push();
  translate(197.2, 218.5); 
  rotate(-3.1); 
  ellipse(0, 0, 33, 18);
  pop();

  // 오른쪽 눈동자
  fill('#262626');
  push();
  translate(196.9,214.1); 
  ellipse(0,0,12.4,12.6);
  pop();

  // 오른쪽 눈 밑 윤곽선 
  fill('#FEECDA');
  quad(flip(113.9), 215.6, flip(130.7), 220.8, flip(128.4), 228.2, flip(111.6), 223);
  quad(flip(127.1), 219.9, flip(153.8), 218.2, flip(154.6), 232.5, flip(128), 234.1);

  // 왼쪽 눈 아이라인
  fill('#262626');
  push();
  translate(137.8, 216.7); 
  rotate(-3.1); 
  ellipse(0, 0, 31, 18.5);
  pop();

  push();
  translate(128.8, 216.4); 
  rotate(2.8); 
  ellipse(0, 0, 31, 15);
  pop();

  // 왼쪽 눈 흰자
  fill('#F2F2F2');
  push();
  translate(136.9, 218.5); 
  rotate(3.1); 
  ellipse(0, 0, 33, 18);
  pop();

  // 왼쪽 눈동자
  fill('#262626');
  push();
  translate(137.7, 214.1); 
  rotate(3.1); 
  ellipse(0, 0, 12.4, 12.6);
  pop();

  // 왼쪽 눈 밑 윤곽선
  fill('#FEECDA');
  quad(113.9, 215.6, 130.7, 220.8, 128.4, 228.2, 111.6, 223);
  quad(127.1, 219.9, 153.8, 218.2, 154.6, 232.5, 128.0, 234.1);

  // 추가 커버
  push();
  rectMode(CENTER);
  rect(X_origin, 229, 110, 15);
  pop();

  // 코
  fill('#262626');
  triangle(X_origin + 1.2, 255, X_origin - 1.2, 255, X_origin, 220);

  // 입
  push();
  translate(X_origin, 269); 
  if (isPlaying) {
    ellipse(0, 0, 54, 15);
  }
  else if (!isPlaying) {
    ellipse(0, 8, 54, 15);
  }
  pop();

  // 입술
  fill('#FEECDA');
  push();
  translate(X_origin, 267.5); 
  if (isPlaying){
    ellipse(0, 0, 52, 15);
  }
  else if (!isPlaying) {
    ellipse(0, 11, 52, 15);
  } 
  pop();
  
  push();
  if (isPlaying){
    rect(134.7, 261.8, 64.2, 7.8);
  }
  else if(!isPlaying){
    rect(134.7, 275, 64.2, 7.8);
  }
  pop();

  // 볼
  push();
  translate(225, 226); 
  ellipse(0, 0, 6, 65);
  pop();

  push();
  translate(flip(225), 226); 
  ellipse(0, 0, 6, 65);
  pop();

  // 눈물
  fill('#A6DAF4');
  push();
  if (shake &&!isPlaying) {
    ellipse(120, 218, 20, 8);
    ellipse(flip(120), 218, 20, 8);
  }
  pop();

  // 도형 깍기
  fill('#FFFFFF');
  quad(flip(101.1), 255.7, flip(107.4), 253.2, flip(113.1), 267.6, flip(106.7), 270.1);
  quad(101.1, 255.7, 107.4, 253.2, 113.1, 267.6, 106.7, 270.1);
  rect(112.5, 275, 7.5, 62);
  rect(211.3, 280, 7.5, 57);
  
  // 페이드 효과
  if (fadeState === "out") {
    fadeAlpha += 5;
    if (fadeAlpha >= 255) {
      fadeAlpha = 255;
      fadeState = "in";
      fadeFrame = 0;
      shake = true;
      shakeStartFrame = frameCount;
      shakeFrame = 0;
    }
  } else if (fadeState === "in") {
    fadeAlpha -= 2.5;
    if (fadeAlpha <= 0) {
      fadeAlpha = 0;
      fadeState = "none";
    }
  }
  if (fadeAlpha > 0) {
    push();
    noStroke();
    fill(255, fadeAlpha);
    rect(-50, -50, width*2, height*2);
    pop();
  }
}

function mousePressed() {
  if (mouseY < 60) {
    isPlaying = !isPlaying;
    return;
  }
}

function keyPressed() {
  if (key === "ArrowLeft"){
    shakeX = max(0, shakeX - 2);
  }
  if (key === "ArrowRight"){
    shakeX = max(0, shakeX + 2);
  }
  if (key === "ArrowUp"){
    shakeY = min(20, shakeY + 2);
  }
  if (key === "ArrowDown"){
    shakeY = min(20, shakeY - 2);
  }
}