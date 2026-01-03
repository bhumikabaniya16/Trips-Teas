document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  error.innerText = "";

  if (!email || !password) {
    error.innerText = "All fields are required";
    return;
  }

  fetch("http://localhost:3000/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        error.innerText = data.error;
      } else {
        // ✅ LOGIN SUCCESS
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("token", data.token);

        window.location.href = "itinerary.html";
      }
    })
    .catch(() => {
      error.innerText = "Server error. Please try again.";
    });
});
