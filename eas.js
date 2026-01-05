const container = document.getElementById("container");
const modeText = document.getElementById("mode");

let isDrawing = false;
let isErasing = false;

// create grid (50 × 50 = 2500)
for (let i = 0; i < 2500; i++) {
  const square = document.createElement("div");
  square.classList.add("square");
  container.appendChild(square);
}

// mouse down → start action
container.addEventListener("mousedown", () => {
  isDrawing = true;
});

// mouse up → stop action
document.addEventListener("mouseup", () => {
  isDrawing = false;
});

// dblclick → toggle erase mode
container.addEventListener("dblclick", (e) => {
  e.preventDefault();
  isDrawing = false;
  isErasing = !isErasing;

  if (isErasing) {
    modeText.textContent = "MODE: ERASE";
    modeText.style.color = "#ff4444";
    modeText.style.borderColor = "#ff4444";
  } else {
    modeText.textContent = "MODE: DRAW";
    modeText.style.color = "#00ff88";
    modeText.style.borderColor = "#00ff88";
  }
});

// draw / erase
container.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;
  if (!e.target.classList.contains("square")) return;

  if (isErasing) {
    e.target.style.backgroundColor = "#222";
  } else {
    e.target.style.backgroundColor = `rgb(
      ${Math.floor(Math.random() * 256)},
      ${Math.floor(Math.random() * 256)},
      ${Math.floor(Math.random() * 256)}
    )`;
  }
});
