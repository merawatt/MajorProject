document.addEventListener("DOMContentLoaded", function () {
  const flashMsg = document.querySelector(".alert-success.flash-msg"); // for success
  if (flashMsg) {
    setTimeout(function () {
      flashMsg.style.transition = "opacity 0.5s";
      flashMsg.style.opacity = "0";
      setTimeout(() => flashMsg.remove(), 500);
    }, 5000);
  }
});
