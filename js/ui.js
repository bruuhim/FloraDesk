function createPlantCard(plant) {
  const stockBadge =
    plant.quantity <= 5
      ? `<span class="text-xs text-[#B66C50] font-semibold">Stock critique</span>`
      : "";

  return `
    <article class="bg-[#FAF7F0] rounded-lg border border-[#D4CBBB] overflow-hidden flex flex-col">
      <img
        src="${plant.image}"
        alt="${plant.name}"
        class="w-full h-44 shrink-0 object-cover"
      >

      <div class="p-4 flex-1">
        <p class="text-xs text-[#879985]">${plant.category}</p>
        <h3 class="font-semibold text-[#26382E] mt-1">${plant.name}</h3>
        <p class="text-sm italic text-gray-500">${plant.scientificName}</p>

        <div class="flex justify-between mt-4">
          <span>${plant.quantity} en stock</span>
          <strong>${plant.price} DH</strong>
        </div>

        <div class="mt-2">${stockBadge}</div>
      </div>

      <div class="flex gap-2 p-4 pt-0">
        <button
          type="button"
          data-action="edit"
          data-id="${plant.id}"
          class="flex-1 rounded border border-[#879985] py-2 text-sm text-[#496653] hover:bg-[#879985]/10"
        >
          Edit
        </button>

        <button
          type="button"
          data-action="delete"
          data-id="${plant.id}"
          class="flex-1 rounded border border-[#B66C50] py-2 text-sm text-[#B66C50] hover:bg-[#B66C50]/10"
        >
          Delete
        </button>
      </div>
    </article>
  `;
}

function searchInput() {
  plantSearch.addEventListener("input", () => {
    scsDisplay();
  });
}

function categoriesFilter() {
  categoryFilter.addEventListener("change", () => {
    scsDisplay();
  });
}

function plantsSort() {
  sortPlants.addEventListener("change", () => {
    scsDisplay();
  });
}

function resetFilters() {
  resetFiltersButton.addEventListener("click", () => {
    inventoryControls.reset();
    displayPlants(plants)
  });
}