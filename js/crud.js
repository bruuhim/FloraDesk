const plantName = document.getElementById("plant-name");
const plantScientificName = document.getElementById("plant-scientific-name");
const plantCategory = document.getElementById("plant-category");
const plantExposition = document.getElementById("plant-exposition");
const plantWatering = document.getElementById("plant-watering");
const plantQuantity = document.getElementById("plant-quantity");
const plantPrice = document.getElementById("plant-price");
const plantImage = document.getElementById("plant-image");
const savePlantButton = document.getElementById("save-plant-button");
const updatePlantButton = document.getElementById("update-plant-button");
const cancelPlantButton = document.getElementById("cancel-plant-button");
const plantForm = document.getElementById("plant-form");
const plantDialogTitle = document.getElementById("plant-dialog-title");
const imageRegex = /^https?:\/\/\S+$/i;
let selectedPlantId = null;

cancelPlantButton.addEventListener("click", () => {
  plantForm.reset();
  selectedPlantId = null;

  savePlantButton.classList.remove("hidden");
  updatePlantButton.classList.add("hidden");
  plantDialogTitle.textContent = "Add a plant";

  plantDialog.close();
});

function addPlants() {
  plantForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const imageValue = plantImage.value.trim();

    if (imageValue !== "" && !imageRegex.test(imageValue)) {
      NotifyX.error("", {
        duration: 4000,
        dismissible: true,
        position: "top-right",
        theme: "glass",
        animation: "spring",
        priority: "normal",
        title: "Please enter a valid image URL.",
        showIcon: true,
      });
      return;
    }

    let newPlant = {
      id: `plt-${Date.now()}`,
      name: plantName.value.trim(),
      scientificName: plantScientificName.value.trim(),
      category: plantCategory.value,
      exposition: plantExposition.value.trim(),
      watering: plantWatering.value.trim(),
      quantity: Number(plantQuantity.value),
      price: Number(plantPrice.value),
      image: imageValue,
    };

    plants.unshift(newPlant);

    savePlantsToLS();
    displayPlants(plants);

    NotifyX.success("", {
      duration: 4000,
      dismissible: true,
      position: "top-right",
      theme: "glass",
      animation: "spring",
      priority: "normal",
      title: "Plant Added successfully.",
      showIcon: true,
    });

    plantForm.reset();
    plantDialog.close();
  });
}

function editPlants() {
  plantGrid.addEventListener("click", (event) => {
    const editButton = event.target.closest('[data-action="edit"]');

    if (!editButton) return;

    const plantId = editButton.dataset.id;

    const selectedPlant = plants.find((plant) => plant.id === plantId);

    if (!selectedPlant) return;

    selectedPlantId = selectedPlant.id;

    plantName.value = selectedPlant.name;
    plantScientificName.value = selectedPlant.scientificName;
    plantCategory.value = selectedPlant.category;
    plantExposition.value = selectedPlant.exposition;
    plantWatering.value = selectedPlant.watering;
    plantQuantity.value = selectedPlant.quantity;
    plantPrice.value = selectedPlant.price;
    plantImage.value = selectedPlant.image;

    plantDialogTitle.textContent = "Update a plant";
    savePlantButton.classList.add("hidden");
    updatePlantButton.classList.remove("hidden");
    plantDialog.showModal();
  });
}

function updatePlants() {
  updatePlantButton.addEventListener("click", () => {
    const imageValue = plantImage.value.trim();

    if (imageValue !== "" && !imageRegex.test(imageValue)) {
      NotifyX.error("", {
        duration: 4000,
        dismissible: true,
        position: "top-right",
        theme: "glass",
        animation: "spring",
        priority: "normal",
        title: "Please enter a valid image URL.",
        showIcon: true,
      });
      return;
    }

    const plantIndex = plants.findIndex(
      (plant) => plant.id === selectedPlantId,
    );

    plants[plantIndex] = {
      id: selectedPlantId,
      name: plantName.value.trim(),
      scientificName: plantScientificName.value.trim(),
      category: plantCategory.value,
      exposition: plantExposition.value.trim(),
      watering: plantWatering.value.trim(),
      quantity: Number(plantQuantity.value),
      price: Number(plantPrice.value),
      image: imageValue,
    };

    savePlantsToLS();
    displayPlants(plants);

    NotifyX.success("", {
      duration: 4000,
      dismissible: true,
      position: "top-right",
      theme: "glass",
      animation: "spring",
      priority: "normal",
      title: "Plant updated successfully.",
      showIcon: true,
    });

    plantForm.reset();
    selectedPlantId = null;

    savePlantButton.classList.remove("hidden");
    updatePlantButton.classList.add("hidden");
    plantDialogTitle.textContent = "Add a plant";

    plantDialog.close();
  });
}

function deletePlants() {
  plantGrid.addEventListener("click", (event) => {
    const deleteButton = event.target.closest('[data-action="delete"]');

    if (!deleteButton) return;

    const plantId = deleteButton.dataset.id;

    if (!confirm("Delete this plant? This action cannot be undone.")) return;

    plants = plants.filter((plant) => plant.id !== plantId);

    savePlantsToLS();
    displayPlants(plants);

    NotifyX.success("", {
      duration: 4000,
      dismissible: true,
      position: "top-right",
      theme: "glass",
      animation: "spring",
      priority: "normal",
      title: "Plant deleted successfully.",
      showIcon: true,
    });
  });
}
