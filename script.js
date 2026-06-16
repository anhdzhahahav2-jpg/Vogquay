const wheelData = [
    { prize: "Giải Nhất 🏆", weight: 10, color: "#e63946" }, 
    { prize: "Chúc May Mắn 🌟", weight: 1, color: "#ffb703" },
    { prize: "Giải Nhì 🥈", weight: 1, color: "#1d3557" },
    { prize: "Thêm Lượt 🔄", weight: 1, color: "#a8dadc" },
    { prize: "Giải Ba 🥉", weight: 1, color: "#457b9d" }
];

const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const spinBtn = document.getElementById("spinBtn");
const resultText = document.getElementById("resultText");
const popupOverlay = document.getElementById("popupOverlay");
const closeBtn = document.getElementById("closeBtn");

const size = canvas.width;
const center = size / 2;
const totalWeight = wheelData.reduce((sum, item) => sum + item.weight, 0);

let currentRotation = 0;
let isSpinning = false;

function drawWheel() {
    ctx.clearRect(0, 0, size, size);
    let startAngle = 0;

    for (let i = 0; i < wheelData.length; i++) {
        const arc = (wheelData[i].weight / totalWeight) * 2 * Math.PI;
        
        ctx.fillStyle = wheelData[i].color;
        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, center, startAngle, startAngle + arc);
        ctx.lineTo(center, center);
        ctx.fill();

        ctx.save();
        ctx.fillStyle = (wheelData[i].color === "#a8dadc") ? "#000" : "#fff";
        ctx.font = wheelData[i].weight > 1 ? "bold 26px Arial" : "bold 15px Arial";
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.translate(center, center);
        ctx.rotate(startAngle + arc / 2);
        ctx.fillText(wheelData[i].prize, size - 280, 0);
        ctx.restore();

        startAngle += arc;
    }
}

function spin() {
    if (isSpinning) return;
    
    wheelData[0].prize = "Giải Nhất 🏆";
    drawWheel();

    isSpinning = true;
    spinBtn.classList.add("disabled");
    resultText.innerText = "Đang quay...";

    const prizeIndex = 0; 
    const targetArc = (wheelData[0].weight / totalWeight) * 360;
    const targetDegree = 270 - (targetArc / 2); 
    const extraRotations = (Math.floor(Math.random() * 3) + 5) * 360; 

    const currentModulo = currentRotation % 360;
    currentRotation += extraRotations + (targetDegree - currentModulo);
    
    if (currentRotation <= window.lastRotation) {
        currentRotation += 360;
    }
    window.lastRotation = currentRotation;

    canvas.style.transform = `rotate(${currentRotation}deg)`;

    setTimeout(() => {
        isSpinning = false;
        spinBtn.classList.remove("disabled");

        wheelData[0].prize = "Chúc May Mắn 🌟"; 
        drawWheel(); 

        resultText.innerText = `🎁 Kết quả: Chúc May Mắn 🌟`;
        popupOverlay.classList.add("show");
    }, 5000);
}

closeBtn.addEventListener("click", () => {
    popupOverlay.classList.remove("show");
});

drawWheel();
spinBtn.addEventListener("click", spin);
