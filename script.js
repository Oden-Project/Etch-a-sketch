const container = document.getElementById("container");
const newCanvas = document.getElementById("newCanvas");
const reset = document.getElementById("clearCanvas");

function createGrid(size) {
  clearCanvas();
  container.style.setProperty("--grid-size", size);

  for (let i = 0; i < size * size; i++) {
    const cell = document.createElement("div");
    cell.classList.add("grid-cell");

    cell.addEventListener("mouseover", () => {
      cell.style.backgroundColor = cellRandomColour();
    });

    cell.addEventListener("mouseenter", () => {
  let currentOpacity = parseFloat(cell.style.opacity) || 0;
  if (currentOpacity < 1) {
    cell.style.opacity = Math.min(currentOpacity + 0.1, 1).toFixed(1);
  }
});
    container.appendChild(cell);
  }
}

function cellRandomColour() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function clearCanvas() {
  container.replaceChildren();
}

function resetCanvas() {
  container.querySelectorAll(".grid-cell").forEach((cell) => {
    cell.style.backgroundColor = "#fff";
  });
}

newCanvas.addEventListener("click", () => {
  const input = prompt("Enter new canvas size (1-100):");

  if (input === null) return;

  const size = Number(input);

  if (!Number.isInteger(size) ||
      size < 1 || size > 100) {
    alert("Invalid input. Please enter a whole number between 1 and 100.");
    return;
  }

  createGrid(size);
});

reset.addEventListener("click", resetCanvas);

createGrid(16);