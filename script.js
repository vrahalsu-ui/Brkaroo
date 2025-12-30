// إنشاء غرفة
function createRoom() {
  const name = document.getElementById("createName").value.trim();

  if (!name) {
    alert("اكتب اسمك");
    return;
  }

  const roomCode = Math.random().toString(36).substring(2, 7).toUpperCase();

  localStorage.setItem("playerName", name);
  localStorage.setItem("roomCode", roomCode);

  window.location.href = "game.html";
}

// الانضمام لغرفة
function joinRoom() {
  const name = document.getElementById("joinName").value.trim();
  const code = document.getElementById("roomCode").value.trim();

  if (!name || !code) {
    alert("اكتب اسمك وكود الغرفة");
    return;
  }

  localStorage.setItem("playerName", name);
  localStorage.setItem("roomCode", code);

  window.location.href = "game.html";
}

// عند فتح صفحة game.html
if (window.location.pathname.includes("game.html")) {
  const name = localStorage.getItem("playerName");
  const room = localStorage.getItem("roomCode");

  if (!name || !room) {
    alert("ارجع وسجّل اسمك");
    window.location.href = "index.html";
  } else {
    document.getElementById("playerDisplay").textContent = "👤 " + name;
    document.getElementById("roomDisplay").textContent = "🔑 " + room;
  }
}