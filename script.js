const container = document.getElementById('container'); 
const totalCells = 16 * 16; 

// 1. First, create and append all 256 cells to the DOM
for (let i = 0; i < totalCells; i++) { 
  const cell = document.createElement("div"); 
  cell.classList.add("grid-cell"); 
  container.appendChild(cell); 
} 

function cellRandomColour(){ 
  const letters = '0123456789ABCDEF'; 
  let color = '#'; 
  for (let i = 0; i < 6; i++){ 
    color += letters[Math.floor(Math.random() * 16)]; 
  } 
  return color; 
} 

const gridCells = document.querySelectorAll('.grid-cell'); 

gridCells.forEach(gridCell => { 
  gridCell.addEventListener('mouseover', function() { 
    this.style.backgroundColor = cellRandomColour(); 
  }); 
});
