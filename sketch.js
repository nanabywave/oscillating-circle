let x=150;
let speed=10;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
    background(255,255,0);
    ellipse(x, height/2, 100, 100);
  
   if(x > width || x < 0){
   speed = speed * -1;

  }
  x = x + speed;
}