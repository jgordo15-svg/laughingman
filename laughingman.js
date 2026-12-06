const SQUARE_COUNT = 10;
const TIMERSPEED = 10;
const SPEED = 2;
const firstSquare = document.querySelector("#square");

firstSquare.style.left = "250px";
firstSquare.style.top = "170px";

firstSquare.addEventListener("click", () => {
    alert("Im never going back to the village");

});

   function getColor() {
    return "rgb(" + Math.floor(Math.random() * 256) + ", " +
        Math.floor(Math.random() * 256) + ", " +
        Math.floor(Math.random() * 256) + ")";
}

let box = document.querySelector("#box");
for(let i = 0; i < SQUARE_COUNT; i++) {
    let square = document.createElement("img");
    square.src = "laughing_man.jpg";
    square.alt = "Catch the Laughing man";
    square.className = "square";
    square.style.left = "225px";
    square.style.top = "175px";
    square.addEventListener("mouseover", () => {
    square.src = "orochimaru_50x50.jpg";});
square.addEventListener("mouseout", () => {
    square.src = "laughing_man.jpg";});
    box.appendChild(square);
}

firstSquare.addEventListener("mouseover", () => {
    firstSquare.style.backgroundColor = getColor();});

firstSquare.addEventListener("mouseout", () => {
    firstSquare.style.backgroundColor = "red";});

Array.from(box.children).forEach(element => {
    
    //if(element.id === "square") return;
     let dx = SPEED*(Math.random()*2-1);
    let dy = SPEED*(Math.random()*2-1);
    let x = parseInt(element.style.left);
    let y = parseInt(element.style.top);
    setInterval(()=> {
      if(x<0 || x >= 450) {
        dx *=-1;
    element.style.backgroundColor = getColor();
    element.style.borderColor = getColor(); }

        if(y<0 || y >= 450) {
        dy *=-1;
    element.style.backgroundColor = getColor();
    element.style.borderColor = getColor(); }

        x = x+dx;
      y = y+dy;
      element.style.left = x + "px";
      element.style.top = y + "px"; 

    }, TIMERSPEED);

}

);