document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");

  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      const user = document.getElementById("username").value;
      const pass = document.getElementById("password").value;

      // สมมติ username = user, password = 1234
      if (user === "รวิสรา" && pass === "260848") {
        window.location.href = "index.html"; // ✅ เข้าหน้าเค้ก
      } else {
        alert("❌ Username หรือ Password ไม่ถูกต้อง");
      }
    });
  }
});

const flames = [
  document.getElementById("flame1"),
  document.getElementById("flame2"),
  document.getElementById("flame3")
];
const song = document.getElementById("song");

// เล่นเพลง
song.play().catch(() => console.log("Autoplay blocked, user interaction required."));

// confetti ตอนเปิดเว็บ
launchConfetti();
function launchConfetti() {
  confetti({
    particleCount: 200,
    spread: 120,
    origin: { y: 0.6 }
  });
}

// เป่าเทียน (ดับทั้งหมด)
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") blowCandles();
});
flames.forEach(f => f.addEventListener("click", blowCandles));

function blowCandles() {
  let anyOn = false;
  flames.forEach(f => {
    if (f.style.display !== "none") {
      f.style.display = "none";
      anyOn = true;
    }
  });
  if (anyOn) {
    launchConfetti();
    alert("✨ Wish Granted! ✨");
  }
}

// ลูกกวาด/คัพเค้กโปรยไม่หยุด
const symbols = ["🍭","🍬","🧁","🍫","🍩"];
function dropCandy() {
  const candy = document.createElement("div");
  candy.classList.add("candy");
  candy.textContent = symbols[Math.floor(Math.random()*symbols.length)];
  candy.style.left = Math.random() * window.innerWidth + "px";
  candy.style.fontSize = (20 + Math.random()*25) + "px";
  candy.style.animationDuration = (3 + Math.random()*4) + "s";
  document.body.appendChild(candy);

  setTimeout(() => {
    candy.remove();
  }, 7000);
}
setInterval(dropCandy, 500);
