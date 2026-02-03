// scene1.js
// Scene 1: first decision

const OpenBtn = { x: 400, y: 420, w: 320, h: 90, label: "OPEN IT (1)" };
const IgnoreBtn = { x: 400, y: 540, w: 320, h: 90, label: "IGNORE (2)" };

function drawScene1() {
  background(235);

  fill(0);
  textAlign(CENTER, TOP);
  textSize(36);
  text("Scene 1", width / 2, 80);

  textSize(18);
  text("You find a note on your door.\nDo you open it or ignore it?", width / 2, 170);

  drawStoryButton(OpenBtn);
  drawStoryButton(IgnoreBtn);

  cursor(isHover(OpenBtn) || isHover(IgnoreBtn) ? HAND : ARROW);
}

function scene1MousePressed() {
  if (isHover(OpenBtn)) currentScreen = "scene2a";
  else if (isHover(IgnoreBtn)) currentScreen = "scene2b";
}

function scene1KeyPressed() {
  if (key === "1") currentScreen = "scene2a";
  else if (key === "2") currentScreen = "scene2b";
}

// simple shared story button style
function drawStoryButton({ x, y, w, h, label }) {
  rectMode(CENTER);

  const hover = isHover({ x, y, w, h });
  noStroke();
  fill(hover ? 255 : 245);
  rect(x, y, w, h, 14);

  fill(0);
  textAlign(CENTER, CENTER);
  textSize(24);
  text(label, x, y);
}
