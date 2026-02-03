// scene2a.js
// Scene 2A: second decision (branch A)

const FollowBtn = { x: 400, y: 420, w: 360, h: 90, label: "FOLLOW MAP (1)" };
const StayBtn = { x: 400, y: 540, w: 360, h: 90, label: "STAY SAFE (2)" };

function drawScene2A() {
  background(220, 240, 255);

  fill(0);
  textAlign(CENTER, TOP);
  textSize(36);
  text("Scene 2A", width / 2, 80);

  textSize(18);
  text("Inside is a key + a map.\nDo you follow the map or stay safe?", width / 2, 170);

  drawStoryButton(FollowBtn);
  drawStoryButton(StayBtn);

  cursor(isHover(FollowBtn) || isHover(StayBtn) ? HAND : ARROW);
}

function scene2AMousePressed() {
  if (isHover(FollowBtn)) currentScreen = "win";
  else if (isHover(StayBtn)) currentScreen = "lose";
}

function scene2AKeyPressed() {
  if (key === "1") currentScreen = "win";
  else if (key === "2") currentScreen = "lose";
}
