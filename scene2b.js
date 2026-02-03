// scene2b.js
// Scene 2B: second decision (branch B)

const AnswerBtn = { x: 400, y: 420, w: 360, h: 90, label: "ANSWER (1)" };
const HideBtn = { x: 400, y: 540, w: 360, h: 90, label: "HIDE (2)" };

function drawScene2B() {
  background(255, 240, 220);

  fill(0);
  textAlign(CENTER, TOP);
  textSize(36);
  text("Scene 2B", width / 2, 80);

  textSize(18);
  text("You ignore it. Someone knocks.\nDo you answer or hide?", width / 2, 170);

  drawStoryButton(AnswerBtn);
  drawStoryButton(HideBtn);

  cursor(isHover(AnswerBtn) || isHover(HideBtn) ? HAND : ARROW);
}

function scene2BMousePressed() {
  if (isHover(AnswerBtn)) currentScreen = "win";
  else if (isHover(HideBtn)) currentScreen = "lose";
}

function scene2BKeyPressed() {
  if (key === "1") currentScreen = "win";
  else if (key === "2") currentScreen = "lose";
}
