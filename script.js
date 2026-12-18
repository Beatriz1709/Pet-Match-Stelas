const pets = [
  {
    id: 1,
    name: "Thor",
    species: "cachorro",
    age: "2 anos",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
    alt: "Cachorro castanho sorrindo ao ar livre",
    bio: "Brincalhão, ama passeios no parque e se dá bem com crianças.",
    tags: ["Vacinado", "Sociável", "Porte médio"]
  },
  {
    id: 2,
    name: "Luna",
    species: "gato",
    age: "1 ano",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    alt: "Gato de olhos verdes a olhar para a câmara",
    bio: "Calma, carinhosa e ótima companhia para quem passa bastante tempo em casa.",
    tags: ["Castrada", "Tranquila", "Apê"]
  },
  {
    id: 3,
    name: "Pipoca",
    species: "cachorro",
    age: "4 meses",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
    alt: "Cachorro pequeno e curioso",
    bio: "Filhote cheio de energia, curioso e pronto para aprender comandos básicos.",
    tags: ["Filhote", "Ativo", "Carinhoso"]
  },
  {
    id: 4,
    name: "Mimi",
    species: "gato",
    age: "3 anos",
    bio: "Observadora, adora um cantinho ensolarado e ronrona fácil.",
    tags: ["Vacinada", "Independente", "Calma"]
  }
];

let currentFilter = "todos";
const likedIds = new Set();
const hiddenIds = new Set();

const petGrid = document.getElementById("petGrid");
const likesCount = document.getElementById("likesCount");
const filterButtons = document.querySelectorAll(".filter-btn");

function updateLikesCounter() {
  likesCount.textContent = likedIds.size;
}

function renderPets() {
  const visiblePets = pets.filter((pet) => {
    if (hiddenIds.has(pet.id)) return false;
    if (currentFilter === "todos") return true;
    return pet.species === currentFilter;
  });

  if (visiblePets.length === 0) {
    petGrid.innerHTML = `
      <div class="pet-card" style="padding: 24px; grid-column: 1 / -1;">
        <p class="pet-meta">Nenhum pet encontrado neste filtro no momento.</p>
      </div>
    `;
    return;
  }

  petGrid.innerHTML = visiblePets
    .map((pet) => {
      const isLiked = likedIds.has(pet.id);
      const mediaContent = pet.image
        ? `<img class="pet-photo" src="${pet.image}" alt="${pet.alt || pet.name}" loading="lazy" />`
        : `<div style="height: 100%; display: grid; place-items: center; font-size: 3.5rem;">🐾</div>`;

      return `
        <article class="pet-card">
          <div>
            <div class="pet-media">${mediaContent}</div>
            <div class="pet-body">
              <div class="pet-header">
                <h3 class="pet-name">${pet.name}</h3>
                <span class="pet-meta">${pet.age}</span>
              </div>
              <p class="pet-desc">${pet.bio}</p>
              <div class="tags">
                ${pet.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
              </div>
            </div>
          </div>
          <div class="pet-actions">
            <button class="btn btn-skip" onclick="skipPet(${pet.id})">Passar</button>
            <button class="btn btn-like ${isLiked ? "liked" : ""}" onclick="toggleLike(${pet.id})">
              ${isLiked ? "Curtido ♥" : "Curtir ♡"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function toggleLike(id) {
  if (likedIds.has(id)) {
    likedIds.delete(id);
  } else {
    likedIds.add(id);
  }
  updateLikesCounter();
  renderPets();
}

function skipPet(id) {
  hiddenIds.add(id);
  likedIds.delete(id);
  updateLikesCounter();
  renderPets();
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderPets();
  });
});

updateLikesCounter();
renderPets();