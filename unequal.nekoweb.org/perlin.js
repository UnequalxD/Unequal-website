// adapted from https://github.com/josephg/noisejs/blob/master/perlin.js

var gradP = new Array(512);
var perm = new Array(512);

function Grad(x, y, z) {
    this.x = x; this.y = y; this.z = z;
}

var grad3 = [new Grad(1,1,0),new Grad(-1,1,0),new Grad(1,-1,0),new Grad(-1,-1,0),
            new Grad(1,0,1),new Grad(-1,0,1),new Grad(1,0,-1),new Grad(-1,0,-1),
            new Grad(0,1,1),new Grad(0,-1,1),new Grad(0,1,-1),new Grad(0,-1,-1)];

let permBase = [];
for (let i = 0; i < 256; i++) permBase[i] = i;

for (let i = 255; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [permBase[i], permBase[j]] = [permBase[j], permBase[i]];
}

for(var i = 0; i < 256; i++) {
    var v;
    if (i & 1) {
    v = permBase[i] ^ (65536 & 255);
    } else {
    v = permBase[i] ^ ((65536>>8) & 255);
    }

    perm[i] = perm[i + 256] = v;
    gradP[i] = gradP[i + 256] = grad3[v % 12];
}

Grad.prototype.dot3 = function(x, y, z) {
    return this.x*x + this.y*y + this.z*z;
};

function fade(t) {
    return t*t*t*(t*(t*6-15)+10);
}

function lerp(a, b, t) {
    return (1-t)*a + t*b;
}

let perlin3 = function(x, y, z) {
    var X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);

    x = x - X; y = y - Y; z = z - Z;

    X = X & 255; Y = Y & 255; Z = Z & 255;

    var n000 = gradP[X+  perm[Y+  perm[Z  ]]].dot3(x,   y,     z);
    var n001 = gradP[X+  perm[Y+  perm[Z+1]]].dot3(x,   y,   z-1);
    var n010 = gradP[X+  perm[Y+1+perm[Z  ]]].dot3(x,   y-1,   z);
    var n011 = gradP[X+  perm[Y+1+perm[Z+1]]].dot3(x,   y-1, z-1);
    var n100 = gradP[X+1+perm[Y+  perm[Z  ]]].dot3(x-1,   y,   z);
    var n101 = gradP[X+1+perm[Y+  perm[Z+1]]].dot3(x-1,   y, z-1);
    var n110 = gradP[X+1+perm[Y+1+perm[Z  ]]].dot3(x-1, y-1,   z);
    var n111 = gradP[X+1+perm[Y+1+perm[Z+1]]].dot3(x-1, y-1, z-1);

    var u = fade(x);
    var v = fade(y);
    var w = fade(z);

    return lerp(
        lerp(
            lerp(n000, n100, u),
            lerp(n001, n101, u), w),
        lerp(
            lerp(n010, n110, u),
            lerp(n011, n111, u), w),
        v);
};

const canvas =  document.getElementById('noiseCanvas');
const ctx = canvas.getContext('2d');

let renderScale = 2

let w = Math.floor(window.innerWidth / renderScale);
let h = Math.floor(window.innerHeight / renderScale);
canvas.width = w;
canvas.height = h;

let scrollX = 0;
const imageData = ctx.createImageData(w, h);
const data = imageData.data;

var mouseX = 0;
var mouseY = 0;

document.addEventListener('mousemove', function(event) {
    mouseX = event.clientX; // Horizontal coordinate
    mouseY = event.clientY; // Vertical coordinate
});


function drawNoise() {
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w ; x++) {

            let screenPosX = x * renderScale;
            let screenPosY = y * renderScale;

            let delta = Math.min(Math.sqrt((screenPosX-mouseX)**2 + (screenPosY-mouseY)**2), 150)

            let value = perlin3(x * 0.005 * renderScale, y * 0.005 * renderScale, scrollX ) - 100/(delta+200);
            let colorSmooth = Math.floor((value + 1) * 0.5 * 255);
            let color = (Math.floor(colorSmooth/255 * 15)/15)*255;
            if (colorSmooth - color < 2)
            for (let dy = 0; dy < renderScale; dy++) {
                for (let dx = 0; dx < renderScale; dx++) {
                    let px = x + dx;
                    let py = y + dy;
                    if (px < w && py < h) {
                        let idx = (py * w + px) * 4;
                        data[idx + 0] = 0;
                        data[idx + 1] = 0;
                        data[idx + 2] = 200;
                        data[idx + 3] = color/2;
                    }
                }
            }
        }
    }
    ctx.putImageData(imageData, 0,  0);
    data.fill(0);
    scrollX += 0.001;
}

let lastTime = 0;

function animate(timestamp) {
    let deltaTime = (timestamp - lastTime) / 1000;
    lastTime = timestamp;
    scrollX += 0.04 * deltaTime;

    drawNoise();

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);