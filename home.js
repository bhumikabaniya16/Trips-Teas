// block direct access
if (!localStorage.getItem("userId")) {
  window.location.href = "index.html";
}

function logout() {
  localStorage.removeItem("userId");
  window.location.href = "index.html";
}
