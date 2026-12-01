let plants = [];

async function loadPlantsJson() {
  try {
    const response = await fetch("./js/plants.json");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    plants = await response.json();
    console.log(plants);
  } catch (error) {
    console.error("Error fetching JSON:", error);
  }
}

loadPlantsJson();
