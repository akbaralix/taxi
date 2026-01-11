const stopbtns = document.getElementById("stopbtn");
const count = document.getElementById("count");
const time = document.getElementById("time");
const starts = document.getElementById("start");
const endBox = document.getElementById("end");
const overlay = document.querySelector(".owerlay");

let s = 0;
let i = 3000;

let timeInterval = null;
let countInterval = null;
let isRunning = false;

function main() {
  s++;
  time.textContent = formatTime(s);
}

function setCount() {
  i += 200;
  count.textContent = i;
}

function formatTime(seconds) {
  let mins = Math.floor(seconds / 60);
  let secs = seconds % 60;

  let misStr = mins < 10 ? "0" + mins : mins;
  let secStr = secs < 10 ? "0" + secs : secs;

  return `${misStr}:${secStr}`;
}

function start() {
  if (!isRunning) {
    timeInterval = setInterval(main, 1000);
    countInterval = setInterval(setCount, 5600);

    starts.textContent = "✅ Yakunlash";
    stopbtns.textContent = "⏹️ To'xtatish";
    stopbtns.style.display = "block";
    endBox.style.display = "none";
    overlay.style.display = "none";

    isRunning = true;
  } else {
    clearInterval(timeInterval);
    clearInterval(countInterval);

    endBox.innerHTML = `
        <h2>Manzilga yetib keldingiz</h2><br/>
      <div class="maine">
      <p>💰 Summa: <b style="color: #0eb527">${i} so'm</b></p>
      <p>⏱️ Vaqt: ${formatTime(s)}</p>
      </div>
        <button onclick="theend()">Yopish</button>
      `;

    endBox.style.display = "block";
    overlay.style.display = "block";

    starts.textContent = "▶️ Boshlash";
    isRunning = false;
  }
}

function stopbtn() {
  if (isRunning) {
    clearInterval(timeInterval);
    clearInterval(countInterval);
    stopbtns.textContent = "▶️ Davom etish";
    isRunning = false;
  } else {
    timeInterval = setInterval(main, 1000);
    countInterval = setInterval(setCount, 5000);
    stopbtns.textContent = "⏹️ To'xtatish";
    isRunning = true;
  }
}

function theend() {
  endBox.style.display = "none";
  overlay.style.display = "none";
  stopbtns.style.display = "none";

  i = 3000;
  s = 0;

  time.textContent = s;
  count.textContent = i;
}
