let appliances = JSON.parse(localStorage.getItem("appliances")) || [];

/* Demo Data (so charts never empty) */
if (appliances.length === 0) {
  appliances = [
    { name: "Fan", power: 75, hours: 8, energy: 0.6 },
    { name: "AC", power: 1500, hours: 5, energy: 7.5 },
    { name: "TV", power: 120, hours: 4, energy: 0.48 }
  ];
}

let barChart, pieChart;

/* Add Appliance */
function addAppliance() {
  let name = document.getElementById("name").value;
  let power = document.getElementById("power").value;
  let hours = document.getElementById("hours").value;

  if (!name || !power || !hours) {
    alert("Fill all fields");
    return;
  }

  let energy = (power * hours) / 1000;

  appliances.push({ name, power, hours, energy });

  localStorage.setItem("appliances", JSON.stringify(appliances));

  document.getElementById("name").value = "";
  document.getElementById("power").value = "";
  document.getElementById("hours").value = "";

  render();
}

/* Delete */
function deleteItem(index) {
  appliances.splice(index, 1);
  localStorage.setItem("appliances", JSON.stringify(appliances));
  render();
}

/* Bill Calculation */
function calculateBill(units) {
  if (units <= 100) return units * 5;
  if (units <= 200) return 100*5 + (units-100)*7;
  return 100*5 + 100*7 + (units-200)*10;
}

/* Render */
function render() {
  let list = document.getElementById("applianceList");
  list.innerHTML = "";

  let total = 0;
  let max = 0;
  let maxName = "-";

  appliances.forEach((a, i) => {
    total += a.energy;

    if (a.energy > max) {
      max = a.energy;
      maxName = a.name;
    }

    list.innerHTML += `
      <tr>
        <td>${a.name}</td>
        <td>${a.power}</td>
        <td>${a.hours}</td>
        <td>${a.energy.toFixed(2)}</td>
        <td><button onclick="deleteItem(${i})">Delete</button></td>
      </tr>
    `;
  });

  let monthlyUnits = total * 30;
  let bill = calculateBill(monthlyUnits);

  document.getElementById("totalUnits").innerText = total.toFixed(2);
  document.getElementById("monthlyCost").innerText = "₹" + bill.toFixed(0);
  document.getElementById("highUsage").innerText = maxName;

  generateInsights(total, maxName);
  createCharts();
}

/* Insights */
function generateInsights(total, maxName) {
  let tips = document.getElementById("tips");
  tips.innerHTML = "";

  if (total > 10) {
    tips.innerHTML += "<li>High usage detected. Reduce consumption.</li>";
  }

  if (maxName.toLowerCase().includes("ac")) {
    tips.innerHTML += "<li>AC is consuming most energy. Use 24°C setting.</li>";
  }

  if (total < 5) {
    tips.innerHTML += "<li>Energy usage is efficient.</li>";
  }
}

/* Charts */
function createCharts() {
  let labels = appliances.map(a => a.name);
  let data = appliances.map(a => a.energy);

  const barCanvas = document.getElementById("barChart");
  const pieCanvas = document.getElementById("pieChart");

  if (barChart) barChart.destroy();
  if (pieChart) pieChart.destroy();

  barChart = new Chart(barCanvas, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{
        label: "Energy (kWh)",
        data: data
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });

  pieChart = new Chart(pieCanvas, {
    type: "pie",
    data: {
      labels: labels,
      datasets: [{
        data: data
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}

/* Load */
window.onload = render;