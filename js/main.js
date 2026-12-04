let plants = [];
const addPlantButton = document.getElementById("add-plant-button");
const closePlantDialog = document.getElementById("close-plant-dialog");
const plantDialog = document.getElementById("plant-dialog");
const plantGrid = document.getElementById("plant-grid");
const categoryFilter = document.getElementById("category-filter");
const plantSearch = document.getElementById("plant-search");
const sortPlants = document.getElementById("sort-plants");
const resetFiltersButton = document.getElementById("reset-filters-button");
const inventoryControls = document.getElementById("inventory-controls");

addPlantButton.addEventListener("click", (event) => {
  event.preventDefault();
  plantDialog.showModal();
});

closePlantDialog.addEventListener("click", () => {
  plantDialog.close();
});

async function loadPlantsJson() {
  try {
    const savedPlants = readPlantsFromLS();

    if (savedPlants !== null) {
      plants = savedPlants;
    } else {
      const response = await fetch("./js/plants.json");

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      plants = data.plants;

      savePlantsToLS();
    }

    displayPlants(plants);
    displayCategories();
  } catch (error) {
    console.error("Error loading plants:", error);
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

function scsDisplay() {
  let displayedPlants = [...plants];

  // Search
  let searchValue = plantSearch.value.toLowerCase();

  displayedPlants = displayedPlants.filter((plant) => {
    return (
      plant.name.toLowerCase().includes(searchValue) ||
      plant.scientificName.toLowerCase().includes(searchValue)
    );
  });

  // Category filter
  if (categoryFilter.value !== "all") {
    displayedPlants = displayedPlants.filter((plant) => {
      return plant.category === categoryFilter.value;
    });
  }

  // Sort
  if (sortPlants.value !== "") {
    switch (sortPlants.value) {
      case "name-asc":
        displayedPlants.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "name-desc":
        displayedPlants.sort((a, b) => a.name.localeCompare(b.name)).reverse();
        break;

      case "price-asc":
        displayedPlants.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        displayedPlants.sort((a, b) => a.price - b.price).reverse();
        break;

      case "quantity-asc":
        displayedPlants.sort((a, b) => a.quantity - b.quantity);
        break;

      case "quantity-desc":
        displayedPlants.sort((a, b) => a.quantity - b.quantity).reverse();
        break;
    }
  }

  displayPlants(displayedPlants);
}

loadPlantsJson();
searchInput();
categoriesFilter();
plantsSort();
resetFilters();
addPlants();
editPlants();
updatePlants();
deletePlants();
