let plants = [];
const addPlantButton = document.getElementById("add-plant-button");
const closePlantDialog = document.getElementById("close-plant-dialog");
const plantDialog = document.getElementById("plant-dialog");
const plantGrid = document.getElementById("plant-grid");
const categoryFilter = document.getElementById("category-filter");
const plantSearch = document.getElementById("plant-search");

addPlantButton.addEventListener("click", (event) => {
  event.preventDefault();
  plantDialog.showModal();
});

closePlantDialog.addEventListener("click", () => {
  plantDialog.close();
});

async function loadPlantsJson() {
  try {
    const response = await fetch("./js/plants.json");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    plants = data.plants;

    console.log(plants);
    displayPlants(plants);
    displayCategories();
  } catch (error) {
    console.error("Error fetching JSON:", error);
  }
}

function inventorySummary() {
  const totalReferences = document.getElementById("total-references");
  const totalQuantity = document.getElementById("total-quantity");
  const totalValue = document.getElementById("total-value");
  const criticalStockCount = document.getElementById("critical-stock-count");
  let totalQuantityNumber = 0;
  let totalValueNumber = 0;

  let criticalStockCountNumber = plants.filter(
    (plant) => plant.quantity <= 5,
  ).length;

  plants.forEach((plant) => {
    totalQuantityNumber += plant.quantity;
    totalValueNumber += plant.quantity * plant.price;
  });

  totalReferences.textContent = plants.length;
  totalQuantity.textContent = totalQuantityNumber;
  totalValue.textContent = totalValueNumber.toLocaleString("en-US") + " DH";
  criticalStockCount.textContent = criticalStockCountNumber;
}

function displayCategories() {
  let categoryChecker = [];

  plants.forEach((plant) => {
    if (categoryChecker.includes(plant.category) === false) {
      categoryChecker.push(plant.category);
      categoryFilter.innerHTML += `<option value="${plant.category}">${plant.category}</option>`;
    }
  });
}

function displayPlants(plants) {
  const inventoryEmpty = document.getElementById("inventory-empty");

  inventoryEmpty.classList.toggle("hidden", plants.length > 0);
  plantGrid.innerHTML = "";

  plants.forEach((plant) => {
    plantGrid.innerHTML += createPlantCard(plant);
  });

  inventorySummary();
}

function searchInput() {
  plantSearch.addEventListener("input", () => {
    let searchValue = plantSearch.value.toLowerCase();

    let searchedPlants = plants.filter((plant) => {
      return (
        plant.name.toLowerCase().includes(searchValue) ||
        plant.scientificName.toLowerCase().includes(searchValue)
      );
    });

    displayPlants(searchedPlants);
  });
}

function categoriesFilter() {
  categoryFilter.addEventListener("change", () => {
    if (categoryFilter.value === "all") {
      displayPlants(plants);
    } else {
      let filtredCategory = plants.filter((plant) => {
        return plant.category === categoryFilter.value;
      });
      displayPlants(filtredCategory);
    }
  });
}

loadPlantsJson();
searchInput();
categoriesFilter();
