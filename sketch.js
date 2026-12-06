let cam;

let palette = [];
let darkColor;
let midColor;
let lightColor;

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
  frameRate(30);

  cam = createCapture(VIDEO);
  cam.size(128,72);
  cam.hide();

  noStroke();

  colorMode(RGB, 255);

 
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  noStroke();
}

function draw() {
  background(0);

  cam.loadPixels();

  if (cam.pixels.length === 0) return;

  let pixelW = width / cam.width;
  let pixelH = height / cam.height;

  let vividness = 3;
  let cellSize = min(pixelW, pixelH);
  

  let mouseAmount = constrain(map(mouseX, 0, width, 0, 1), 0, 1);
  
  // Electric blue to royal purple shadows
  darkColor = lerpColor(color(25, 60, 255), color(75, 0, 255), mouseAmount);
  
  // Neon purple to hot pink midtones
  midColor = lerpColor(color(192, 0, 255), color(255, 0, 159), mouseAmount);

  // Bright pink to luminous gold highlights
  lightColor = lerpColor(color(255, 128, 223), color(255, 248, 100), mouseAmount);

  // Generate 256 colors between darkColor and lightColor
  for (let i = 0; i < 256; i++) {
   
    if (i <128) {
      palette[i] = lerpColor(darkColor, midColor, i / 127);
    }
    else {
      palette[i] = lerpColor(midColor, lightColor, (i - 128) / 127);
    }
}



  
  for (let y = 0; y < cam.height; y++) {
    for (let x = 0; x < cam.width; x++) {

      let index = (x + y * cam.width) * 4;


      let r = cam.pixels[index];
      let g = cam.pixels[index + 1];
      let b = cam.pixels[index + 2];

      let pixelBrightness = (r * 0.299 + g * 0.587 + b * 0.114);

      pixelBrightness = pow(pixelBrightness / 255, 0.7) * 255;

     /* Actual Color Webcam option
      let vividR = constrain(pixelBrightness + (r - pixelBrightness) * vividness, 0, 255);
      let vividG = constrain(pixelBrightness + (g - pixelBrightness) * vividness, 0, 255);
      let vividB = constrain(pixelBrightness + (b - pixelBrightness) * vividness, 0, 255);

      fill(vividR, vividG, vividB);

      */

      //lerp palette color option
      fill(palette[floor(pixelBrightness)]);

      let bubbleSize =  map(pixelBrightness, 0, 255, cellSize * 0.45, cellSize * 1.1);

      /* Circle Option:
      
      circle(x * pixelW + pixelW / 2, y * pixelH + pixelH / 2, bubbleSize);

      */

      let cx = x * pixelW + pixelW / 2;
      let cy = y * pixelH + pixelH / 2;
      let s = bubbleSize / 2;
      /* Triangle Option - all triangles upward
      triangle(
        cx, cy - s,
        cx - s, cy + s,
        cx + s, cy + s);
        */

      //this triangle option checks whether sum of 
      // pixel's X & Y coord. is even/odd
      //even = upward, odd = downward
      if ((x + y) % 2 === 0) {
        triangle(
          cx, cy - s,
          cx - s, cy + s,
          cx + s, cy + s);
        } 
      
      else {
        triangle(
          cx, cy + s,
          cx - s, 
          cy - s,
          cx + s, 
          cy - s);
      }
    }
  }
}
