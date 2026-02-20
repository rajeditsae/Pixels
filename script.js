
let img = new Image();
img.src = "your_photo.png";

let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let revealParticles = [];
let revealing = false;
let pixelsPerFrame = 250;

// Load image + prepare canvas
img.onload = () => {
    const maxW = 350;
    const scale = maxW / img.width;

    canvas.width = img.width * scale;
    canvas.height = img.height * scale;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    window.fullW = img.width;
    window.fullH = img.height;

    window.offCanvas = document.createElement("canvas");
    offCanvas.width = img.width;
    offCanvas.height = img.height;
    window.offCtx = offCanvas.getContext("2d");
    offCtx.drawImage(img, 0, 0);
};

function startReveal() {
    if (revealing) return;

    let count = parseInt(document.getElementById("followerInput").value);
    if (isNaN(count) || count < 1) return alert("Enter valid number!");

    revealParticles = [];

    for (let i = 0; i < count; i++) {
        let x = Math.floor(Math.random() * fullW);
        let y = Math.floor(Math.random() * fullH);

        let sx = Math.floor((x / fullW) * canvas.width);
        let sy = Math.floor((y / fullH) * canvas.height);

        // animated particle falling into place
        revealParticles.push({
            x: Math.random() * canvas.width,   // start from random top
            y: -10,
            targetX: sx,
            targetY: sy,
            speed: 2 + Math.random() * 3,
            color: offCtx.getImageData(x, y, 1, 1).data
        });
    }

    revealing = true;
    animate();
}

function animate() {
    if (!revealing) return;

    let cleared = false;

    for (let i = 0; i < pixelsPerFrame; i++) {
        const p = revealParticles.shift();
        if (!p) {
            revealing = false;
            return;
        }

        // particle animation falling effect
        let interval = setInterval(() => {
            ctx.fillStyle = "black";
            ctx.fillRect(p.x, p.y, 2, 2);

            if (p.y < p.targetY) {
                p.y += p.speed;
                p.x += (p.targetX - p.x) * 0.1;
                ctx.fillStyle = "white";
                ctx.fillRect(p.x, p.y, 2, 2);
            } else {
                // final pixel draw
                ctx.fillStyle = `rgb(${p.color[0]},${p.color[1]},${p.color[2]})`;
                ctx.fillRect(p.targetX, p.targetY, 1, 1);
                clearInterval(interval);
            }
        }, 5);
    }

    requestAnimationFrame(animate);
}
