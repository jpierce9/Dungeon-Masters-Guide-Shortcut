import supabase from "../supabaseClient.js";

const list = document.getElementById("favoritesList");
let chart;

async function loadFavorites() {
  const response = await fetch("/api/favorites");
  const data = await response.json();

  list.innerHTML = "";

  const categoryCounts = {};

  data.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} (${item.category})`;
    list.appendChild(li);

    categoryCounts[item.category] =
      (categoryCounts[item.category] || 0) + 1;
  });

  buildFavoritesChart(categoryCounts);
}

function buildFavoritesChart(counts) {
  const ctx = document.getElementById("favoritesChart").getContext("2d");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: Object.keys(counts),
      datasets: [{
        data: Object.values(counts)
      }]
    }
  });
}

loadFavorites();