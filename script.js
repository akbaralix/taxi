const tg = window.Telegram?.WebApp;

const statusToggle = document.getElementById("statusToggle");
const timerValue = document.getElementById("timerValue");
const earningsValue = document.getElementById("earningsValue");
const rideState = document.getElementById("rideState");
const finishRide = document.getElementById("finishRide");
const pauseShift = document.getElementById("pauseShift");
const nearbyCount = document.getElementById("nearbyCount");
const activeRideTitle = document.getElementById("activeRideTitle");
const activeRideBadge = document.getElementById("activeRideBadge");
const profileAvatar = document.getElementById("profileAvatar");
const profileName = document.getElementById("profileName");
const profileUsername = document.getElementById("profileUsername");
const profileId = document.getElementById("profileId");
const profileLanguage = document.getElementById("profileLanguage");
const profilePremium = document.getElementById("profilePremium");
const currentRegion = document.getElementById("currentRegion");
const miniAppState = document.getElementById("miniAppState");
const driverMode = document.getElementById("driverMode");

let secondsOnline = 0;
let onlineInterval = null;
let isOnline = true;

function formatTime(totalSeconds) {
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

function applyTelegramTheme() {
  if (!tg) {
    miniAppState.textContent = "Brauzer";
    return;
  }

  tg.ready();
  tg.expand();

  const params = tg.themeParams || {};
  document.body.classList.add("telegram-theme");
  document.documentElement.style.setProperty(
    "--tg-bg",
    params.bg_color || "linear-gradient(180deg, #08111d 0%, #050b14 100%)",
  );

  if (params.bg_color) {
    tg.setBackgroundColor(params.bg_color);
  }

  if (params.secondary_bg_color) {
    tg.setHeaderColor(params.secondary_bg_color);
  }
}

function applyTelegramUser() {
  const user = tg?.initDataUnsafe?.user;

  if (!user) {
    profileName.textContent = "Telegram foydalanuvchi";
    profileUsername.textContent = "@guest";
    profileId.textContent = "ID: demo";
    profileLanguage.textContent = "UZ";
    profilePremium.textContent = "Standart";
    currentRegion.textContent = "Lokatsiya backenddan olinadi";
    return;
  }

  const fullName = [user.first_name, user.last_name].filter(Boolean).join(" ");
  profileName.textContent = fullName || "Telegram foydalanuvchi";
  profileUsername.textContent = user.username ? `@${user.username}` : "Username yo'q";
  profileId.textContent = `ID: ${user.id}`;
  profileLanguage.textContent = (user.language_code || "uz").toUpperCase();
  profilePremium.textContent = user.is_premium ? "Premium" : "Standart";
  currentRegion.textContent = "Haydovchi lokatsiyasi backenddan olinadi";

  if (user.photo_url) {
    profileAvatar.src = user.photo_url;
  }
}

function sendMiniAppEvent(type, payload = {}) {
  if (!tg?.sendData) {
    return;
  }

  tg.sendData(
    JSON.stringify({
      type,
      payload,
      user: tg.initDataUnsafe?.user?.id || null,
      at: new Date().toISOString(),
    }),
  );
}

function tickOnlineTime() {
  secondsOnline += 1;
  timerValue.textContent = formatTime(secondsOnline);
}

function startShiftTimer() {
  clearInterval(onlineInterval);
  onlineInterval = setInterval(tickOnlineTime, 1000);
}

function stopShiftTimer() {
  clearInterval(onlineInterval);
}

function setStatus() {
  statusToggle.classList.toggle("offline", !isOnline);
  statusToggle.classList.toggle("online", isOnline);
  statusToggle.innerHTML = `<span class="status-dot"></span>${isOnline ? "Online" : "Offline"}`;
  driverMode.textContent = isOnline ? "Online" : "Offline";
  rideState.textContent = isOnline
    ? "Bot bilan integratsiya qilinmoqda"
    : "Haydovchi holati vaqtincha o'chirilgan";
}

function toggleStatus() {
  isOnline = !isOnline;
  setStatus();

  if (isOnline) {
    startShiftTimer();
  } else {
    stopShiftTimer();
  }

  sendMiniAppEvent("driver_status", { online: isOnline });
}

function sendPingToBot() {
  activeRideTitle.textContent = "Botga WebApp signal yuborildi";
  activeRideBadge.textContent = "Yuborildi";
  activeRideBadge.className = "ride-badge live";
  sendMiniAppEvent("webapp_ping", { online: isOnline });
}

statusToggle.addEventListener("click", toggleStatus);
pauseShift.addEventListener("click", toggleStatus);
finishRide.addEventListener("click", sendPingToBot);

applyTelegramTheme();
applyTelegramUser();
setStatus();
startShiftTimer();
timerValue.textContent = formatTime(secondsOnline);
earningsValue.textContent = "Mini App tayyor";
nearbyCount.textContent = "0 ta";
