let plants = [];
const addPlantButton = document.getElementById("add-plant-button");
const closePlantDialog = document.getElementById("close-plant-dialog");
const plantDialog = document.getElementById("plant-dialog");
const plantGrid = document.getElementById("plant-grid");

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
    displayPlants();
  } catch (error) {
    console.error("Error fetching JSON:", error);
  }
}

function inventorySummary() {
  const totalReferences = document.getElementById("total-references");
  const totalQuantity = document.getElementById("total-quantity");
  const totalValue = document.getElementById("total-value");
  let totalQuantityNumber = 0;
  let totalValueNumber = 0;

  plants.forEach((plant) => {
    totalQuantityNumber += plant.quantity;
    totalValueNumber += plant.quantity * plant.price;
  });

  totalReferences.textContent = plants.length;
  totalQuantity.textContent = totalQuantityNumber;
  totalValue.textContent = totalValueNumber;
}

function displayPlants() {
  const inventoryEmpty = document.getElementById("inventory-empty");

  inventoryEmpty.classList.toggle("hidden", plants.length > 0);
  plantGrid.innerHTML = "";

  plants.forEach((plant) => {plantGrid.innerHTML += createPlantCard(plant)})

  inventorySummary()
}


loadPlantsJson();
