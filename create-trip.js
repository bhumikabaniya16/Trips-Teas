// Protect page
if (!localStorage.getItem("userId")) {
  window.location.href = "index.html";
}

function logout() {
  localStorage.removeItem("userId");
  window.location.href = "index.html";
}

document.getElementById("tripForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const tripName = document.getElementById("tripName").value;
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;
  const error = document.getElementById("error");

  error.innerText = "";

  if (!tripName || !startDate || !endDate) {
    error.innerText = "Please fill all required fields";
    return;
  }

  if (startDate > endDate) {
    error.innerText = "End date must be after start date";
    return;
  }

  // TEMP: simulate success
  alert("Trip created successfully!");

  // Redirect to trips dashboard
  window.location.href = "trips.html";
});
