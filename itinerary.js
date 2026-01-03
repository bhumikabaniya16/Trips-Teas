let budgetChart;

// Protect page
if (!localStorage.getItem("userId")) {
  window.location.href = "index.html";
}

function logout() {
  localStorage.removeItem("userId");
  window.location.href = "index.html";
}

const stopsList = document.getElementById("stopsList");
const stopForm = document.getElementById("stopForm");
const error = document.getElementById("error");

let stops = [];

// Add city
stopForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const city = cityName.value;
  const start = startDate.value;
  const end = endDate.value;

  error.innerText = "";

  if (!city || !start || !end) {
    error.innerText = "All fields are required";
    return;
  }

  if (start > end) {
    error.innerText = "End date must be after start date";
    return;
  }

  stops.push({ city, start, end, activities: [], budget: 0 });
  renderStops();
  stopForm.reset();
});

// Render UI
function renderStops() {
  stopsList.innerHTML = "";

  if (stops.length === 0) {
    stopsList.innerHTML = "<p class='empty'>No cities added yet</p>";
    renderChart();
    return;
  }

  stops.forEach((stop, index) => {
    const div = document.createElement("div");
    div.className = "stop-item";

    const activitiesHTML = stop.activities
      .map((a, i) =>
        `<li>${a}<span onclick="removeActivity(${index},${i})">✖</span></li>`
      ).join("");

    div.innerHTML = `
      <h3>📍 ${stop.city}</h3>
      <div class="timeline">
        <span>${stop.start}</span>
        <span class="line"></span>
        <span>${stop.end}</span>
      </div>

      <div class="activity-box">
        <input placeholder="Add activity"
          onkeydown="if(event.key==='Enter') addActivity(${index}, this)">
        <ul>${activitiesHTML}</ul>
      </div>

      <div class="budget-box">
        <label>💰 Budget (₹)</label>
        <input type="number" value="${stop.budget}"
          oninput="updateBudget(${index}, this.value)">
      </div>

      <button onclick="removeStop(${index})">Remove City</button>
    `;

    stopsList.appendChild(div);
  });

  updateTotalBudget();
}

// Actions
function removeStop(i) {
  stops.splice(i, 1);
  renderStops();
}

function addActivity(i, input) {
  if (!input.value.trim()) return;
  stops[i].activities.push(input.value);
  renderStops();
}

function removeActivity(i, j) {
  stops[i].activities.splice(j, 1);
  renderStops();
}

function updateBudget(i, value) {
  stops[i].budget = Number(value) || 0;
  updateTotalBudget();
}

function updateTotalBudget() {
  const total = stops.reduce((s, x) => s + x.budget, 0);
  totalBudget.innerText = total;
  renderChart();
}

// Chart
function renderChart() {
  const ctx = document.getElementById("budgetChart");
  if (!ctx) return;

  if (budgetChart) budgetChart.destroy();

  budgetChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: stops.map(s => s.city),
      datasets: [{
        data: stops.map(s => s.budget),
        backgroundColor: [
          "#667eea","#764ba2","#48bb78","#f6ad55","#e53e3e"
        ]
      }]
    },
    options: {
      plugins: { legend: { position: "bottom" } }
    }
  });
}
