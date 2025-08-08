function saveSettings() {
  const classroom = document.getElementById("classroomInput").value;
  const phone = document.getElementById("phonesInput").value;
  localStorage.setItem("classroom", classroom);
  localStorage.setItem("phone", phone);
  alert("Configuración guardada.");
}

function sendCode(color) {
  const classroom = localStorage.getItem("classroom") || "área no especificada";
  const phone = localStorage.getItem("phone");
  if (!phone) {
    alert("Por favor guarda un número de teléfono en la configuración.");
    return;
  }
  const message = `Código ${color} en el ${classroom}`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}