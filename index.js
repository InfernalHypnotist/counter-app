const subtractBtn = document.getElementById("subtractBtn");
const resetBtn = document.getElementById("resetBtn");
const addBtn = document.getElementById("addBtn");
const countLabel = document.getElementById("countLabel");

let counter = 0;

subtractBtn.onclick = function(){
    counter--;
    countLabel.textContent = counter;
}

resetBtn.onclick = function(){
    counter = 0;
    countLabel.textContent = counter;
}

addBtn.onclick = function(){
    counter++;
    countLabel.textContent = counter;
}