function setup() {
    createCanvas(600, 400);
    rectMode(CENTER);
}

function draw() {
    background(255);
    
    // 하늘 배경
    fill('#d6eeff');
    noStroke();
    rect(300, 180, 404, 270);
    
    // 지면
    fill('#f0f8ff');
    rect(300, 217.5, 404, 195);

    // 나무 그림자들
    fill('#afb8b6');
    ellipse(174, 217, 36, 13.5);
    ellipse(242, 181, 36, 13.5);
    ellipse(436, 186, 36, 13.5);
    ellipse(143, 246, 36, 13.5);

    // 외곽 사각형
    fill('#acdbfc');
    rect(95.5, 118.75, 45, 67.5);
    
    fill('#bee4ff');
    rect(222.75, 54.75, 91.5, 61.5);
    
    fill('#cae8fd');
    rect(460, 60.65, 60, 89.25);
    
    fill('#bee4ff');
    rect(499, 182, 60, 60);

    // 온천 (가장 큰 타원)
    fill('#6993b9');
    ellipse(337, 262, 309, 153);

    // 온천 주변 바위
    fill('#727579');
    ellipse(426, 205, 45, 34.5);
    
    push();
    translate(385, 191);
    rotate(0.18);
    ellipse(0, 0, 43.5, 31.5);
    pop();
    
    ellipse(347, 188, 36, 25.5);
    
    push();
    translate(307, 189);
    rotate(-0.15);
    ellipse(0, 0, 51, 36);
    pop();
    
    push();
    translate(269, 195);
    rotate(-0.17);
    ellipse(0, 0, 48, 36);
    pop();
    
    push();
    translate(234, 209);
    rotate(-0.22);
    ellipse(0, 0, 63.75, 45);
    pop();
    
    push();
    translate(199, 239);
    rotate(0.72);
    ellipse(0, 0, 48, 52.5);
    pop();
    
    push();
    translate(464, 228);
    rotate(0.72);
    ellipse(0, 0, 57, 43.5);
    pop();

    // 물결 표현 (청록 계열)
    fill('#afd4cf');
    ellipse(358, 232, 117, 33);
    
    fill('#a2cfc9');
    ellipse(295, 278, 138, 42);
    
    fill('#b0dad4');
    ellipse(430, 293, 87, 30);

    // 온천 주변 바위(양끝)
    fill('#727579');
    push();
    translate(214, 291);
    rotate(0.72);
    ellipse(0, 0, 93.75, 63.75);
    pop();

    fill('#727579');
    push();
    translate(487, 303);
    rotate(0.35);
    ellipse(0, 0, 101.25, 134.25);
    pop();

    // 물결 표현 (하이라이트)
    fill('#d6ece9');
    ellipse(312, 285, 36, 13.5);
    
    fill('#e2f7f4');
    ellipse(328, 233, 33, 9);
    
    fill('#6181aa');
    ellipse(251, 246, 30, 7.5);
    ellipse(426, 259, 30, 9);

    // 추상적 바위 및 기타 요소
    fill('#d7dde6');
    quad(93, 224, 176, 273, 202, 342, 93, 343);
    
    fill('#bfc5cf');
    triangle(162, 279, 162, 365, 372, 365);
    
    fill(255);
    triangle(401, 262, 265, 369, 401, 369);
    
    fill('#a2bfcf');
    triangle(129, 285, 129, 375, 180, 375);

    // 증기 효과 (얇은 사각형)
    fill(255);
    push();
    translate(380, 159);
    rotate(-0.06);
    quad(-186, -33.75, 57, -32.25, 119.25, -30, -121.5, -30.75);
    pop();
    
    push();
    translate(423, 172);
    rotate(-0.04);
    quad(-125.25, -33, 21, -32.25, 58.5, -30.75, -86.25, -31.5);
    pop();
    
    push();
    translate(368, 191);
    rotate(0.02);
    quad(-125.25, -33, 21, -32.25, 58.5, -30.75, -86.25, -31.5);
    pop();
    
    // 바위 위 눈
    fill('#eaeef3');
    triangle(111, 250, 111, 276, 156, 277);

    // 나뭇잎
    fill('#638877');
    triangle(173, 99, 150, 174, 196, 174);
    triangle(173, 136, 150, 211, 196, 211);

    fill('#4d776d');
    triangle(158, 72, 74, 211, 159, 211);

    fill('#5c6462');
    triangle(416, 132, 416, 177, 461, 177);

    fill('#576d67');
    triangle(243, 116, 225, 171, 259, 171);
    triangle(243, 99, 225, 153, 259, 153);  

    // 나무 기둥
    fill('#574545');
    rect(142.5, 229.375, 15, 36.75);
    rect(173.625, 214.75, 11.25, 7.5);
    
    fill('#584949');
    rect(242.75, 171.5, 13.5, 21);
    
    fill('#7a6e6e');
    noStroke();
    quad(370, 312, 480, 312, 481, 356, 315, 357);

    // 돌 명암
    fill('#9b9fa5');
    push();
    translate(488, 305);
    rotate(0.41);
    ellipse(0, 0, 78.75, 109.5);
    pop();
    
    // 쓰러진 나무
    fill('#695d5d');
    rect(435.875, 182.25, 15.75, 10.5);

    // 눈꽃
    fill(255);
    ellipse(342, 145, 22.5, 22.5);
    ellipse(365, 170, 10.5, 10.5);
    ellipse(390, 222, 19.5, 19.5);
    ellipse(121, 107, 25.5, 25.5);
    ellipse(141, 135, 13.5, 13.5);
    ellipse(126, 228, 24, 24);
    ellipse(478, 126, 18, 18);
    ellipse(210, 141, 24, 24);
    ellipse(372, 86, 21, 21);
    ellipse(390, 105, 9, 9);
    ellipse(275, 99, 33, 33);
    ellipse(267, 113, 21, 21);
    ellipse(244, 225, 18, 18);
    ellipse(204, 162, 12, 12);

    // 대기 효과 (투명도 있는 레이어들)
    fill(255, 255, 255, 82);
    push();
    translate(379, 123);
    rotate(0.11);
    ellipse(0, 0, 337.5, 153);
    pop();
    
    fill(255, 255, 255, 59);
    ellipse(232, 198, 375, 225);
    
    fill(255, 255, 255, 51);
    push();
    translate(429, 302);
    rotate(0.13);
    ellipse(0, 0, 525, 225);
    pop();
}