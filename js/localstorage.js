function readPlantsFromLS() {
  const savedPlants = localStorage.getItem("plants");

  if (savedPlants === null) {
    return null;
  }

  try {
    return JSON.parse(savedPlants);
  } catch (error) {
    console.error("Error reading plants from localStorage:", error);
    return null;
  }
}

function savePlantsToLS() {
  localStorage.setItem("plants", JSON.stringify(plants));
}