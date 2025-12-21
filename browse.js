const results = document.getElementById("results");
const searchBtn = document.getElementById("searchBtn");

let chart;

searchBtn.addEventListener("click", async () => {
  const category = document.getElementById("category").value;
  const query = document.getElementById("search").value;

  const response = await fetch(
    `https://api.open5e.com/${category}/?search=${query}`
  );
  const data = await response.json();

  results.innerHTML = "";

  data.results.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${item.name}</strong>
      <button onclick="saveFavorite('${item.name}', '${category}')">
        Save
      </button>
    `;
    results.appendChild(li);
  });

  if (category === "spells") {
    buildSpellChart(data.results);
  }
});

async function saveFavorite(name, category) {
  try {
    await fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, category })
    });

    Swal.fire({
      icon: "success",
      title: "Saved!",
      text: `${name} has been added to your favorites.`,
      timer: 1500,
      showConfirmButton: false
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Could not save favorite."
    });
  }
}

function buildSpellChart(spells) {
  const levels = {};

  spells.forEach(spell => {
    const level = spell.level_int;
    levels[level] = (levels[level] || 0) + 1;
  });

  const labels = Object.keys(levels);
  const values = Object.values(levels);

  const ctx = document.getElementById("spellChart").getContext("2d");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{
        label: "Number of Spells",
        data: values
      }]
    }
  });
}