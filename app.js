const recipes = [
  {
    id: 1,
    title: "Classic Spaghetti Carbonara",
    time: 25,
    difficulty: "easy",
    description:
      "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Chicken Tikka Masala",
    time: 45,
    difficulty: "medium",
    description:
      "Tender chicken pieces in a creamy, spiced tomato sauce.",
    category: "curry"
  },
  {
    id: 3,
    title: "Homemade Croissants",
    time: 180,
    difficulty: "hard",
    description:
      "Buttery, flaky French pastries that require patience but deliver amazing results.",
    category: "baking"
  },
  {
    id: 4,
    title: "Greek Salad",
    time: 15,
    difficulty: "easy",
    description:
      "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
    category: "salad"
  },
  {
    id: 5,
    title: "Beef Wellington",
    time: 120,
    difficulty: "hard",
    description:
      "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
    category: "meat"
  },
  {
    id: 6,
    title: "Vegetable Stir Fry",
    time: 20,
    difficulty: "easy",
    description:
      "Colorful mixed vegetables cooked quickly in a savory sauce.",
    category: "vegetarian"
  },
  {
    id: 7,
    title: "Pad Thai",
    time: 30,
    difficulty: "medium",
    description:
      "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
    category: "noodles"
  },
  {
    id: 8,
    title: "Margherita Pizza",
    time: 60,
    difficulty: "medium",
    description:
      "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
    category: "pizza"
  }
];

// Select container
const recipeContainer = document.querySelector("#recipe-container");

// Create recipe card
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};

// Render recipes
const renderRecipes = (recipesToRender) => {
  recipeContainer.innerHTML = recipesToRender
    .map(createRecipeCard)
    .join("");
};

// Initial render
renderRecipes(recipes);
// TEST CHANGE FOR GIT
// ------------------ Recipe Data ------------------
// Original data NEVER changes (functional programming rule)
const recipes = [
  { id: 1, title: "Classic Spaghetti Carbonara", time: 25, difficulty: "easy", description: "A creamy Italian pasta dish.", category: "pasta" },
  { id: 2, title: "Chicken Tikka Masala", time: 45, difficulty: "medium", description: "Tender chicken in spiced sauce.", category: "curry" },
  { id: 3, title: "Homemade Croissants", time: 180, difficulty: "hard", description: "Buttery French pastries.", category: "baking" },
  { id: 4, title: "Greek Salad", time: 15, difficulty: "easy", description: "Fresh vegetables and feta.", category: "salad" },
  { id: 5, title: "Beef Wellington", time: 120, difficulty: "hard", description: "Beef wrapped in pastry.", category: "meat" },
  { id: 6, title: "Vegetable Stir Fry", time: 20, difficulty: "easy", description: "Quick mixed vegetables.", category: "vegetarian" },
  { id: 7, title: "Pad Thai", time: 30, difficulty: "medium", description: "Thai noodles with sauce.", category: "noodles" },
  { id: 8, title: "Margherita Pizza", time: 60, difficulty: "medium", description: "Classic pizza.", category: "pizza" }
];

// ------------------ DOM Elements ------------------
const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll(".filters button");
const sortButtons = document.querySelectorAll(".sorts button");

// ------------------ App State ------------------
let currentFilter = "all";
let currentSort = "none";

// ------------------ Pure Functions ------------------

// Create ONE recipe card
const createRecipeCard = (recipe) => `
  <div class="recipe-card">
    <h3>${recipe.title}</h3>
    <p>${recipe.time} min | ${recipe.difficulty}</p>
    <p>${recipe.description}</p>
  </div>
`;

// Filter recipes
const filterRecipes = (recipes, filter) => {
  if (filter === "all") return recipes;

  if (filter === "quick") {
    return recipes.filter(recipe => recipe.time <= 30);
  }

  return recipes.filter(recipe => recipe.difficulty === filter);
};

// Sort recipes
const sortRecipes = (recipes, sortType) => {
  if (sortType === "name") {
    return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
  }

  if (sortType === "time") {
    return [...recipes].sort((a, b) => a.time - b.time);
  }

  return recipes;
};

// ------------------ Render ------------------
const renderRecipes = (recipesToRender) => {
  recipeContainer.innerHTML = recipesToRender
    .map(createRecipeCard)
    .join("");
};

// ------------------ Update Display ------------------
const updateDisplay = () => {
  const filtered = filterRecipes(recipes, currentFilter);
  const sorted = sortRecipes(filtered, currentSort);
  renderRecipes(sorted);
};

// ------------------ Event Listeners ------------------

// Filter buttons
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    currentFilter = button.dataset.filter;
    updateDisplay();
  });
});

// Sort buttons
sortButtons.forEach(button => {
  button.addEventListener("click", () => {
    sortButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    currentSort = button.dataset.sort;
    updateDisplay();
  });
});

// ------------------ Initial Render ------------------
updateDisplay();
// ------------------ RecipeJS App (IIFE) ------------------
const RecipeApp = (() => {
    console.log("RecipeApp initializing...");

    // ------------------ Recipe Data ------------------
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish.",
            category: "pasta",
            ingredients: ["Spaghetti", "Eggs", "Parmesan", "Pancetta", "Black pepper"],
            steps: [
                "Boil pasta",
                "Cook pancetta",
                {
                    text: "Prepare sauce",
                    substeps: ["Beat eggs with parmesan", "Mix with pancetta"]
                },
                "Combine pasta with sauce",
                "Serve hot"
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Tender chicken in spiced sauce.",
            category: "curry",
            ingredients: ["Chicken", "Yogurt", "Garam masala", "Tomato puree", "Cream"],
            steps: [
                "Marinate chicken",
                "Cook chicken in oven",
                {
                    text: "Prepare sauce",
                    substeps: ["Sauté onions and garlic", "Add tomato puree", "Add cream and spices"]
                },
                "Combine chicken with sauce",
                "Garnish and serve"
            ]
        },
        {
            id: 3,
            title: "Homemade Croissants",
            time: 180,
            difficulty: "hard",
            description: "Buttery French pastries.",
            category: "baking",
            ingredients: ["Flour", "Butter", "Yeast", "Milk", "Sugar", "Salt"],
            steps: [
                "Prepare dough",
                "Layer with butter",
                {
                    text: "Fold dough multiple times",
                    substeps: ["First fold", "Second fold", "Third fold"]
                },
                "Shape croissants",
                "Bake until golden"
            ]
        },
        {
            id: 4,
            title: "Greek Salad",
            time: 15,
            difficulty: "easy",
            description: "Fresh vegetables and feta.",
            category: "salad",
            ingredients: ["Tomatoes", "Cucumber", "Feta cheese", "Olives", "Olive oil"],
            steps: [
                "Chop vegetables",
                "Mix vegetables in a bowl",
                "Add feta and olives",
                "Drizzle olive oil",
                "Serve fresh"
            ]
        },
        {
            id: 5,
            title: "Beef Wellington",
            time: 120,
            difficulty: "hard",
            description: "Beef wrapped in pastry.",
            category: "meat",
            ingredients: ["Beef fillet", "Mushrooms", "Puff pastry", "Eggs", "Mustard"],
            steps: [
                "Sear beef fillet",
                "Prepare mushroom duxelles",
                "Wrap beef with pastry",
                "Bake in oven",
                "Rest and serve"
            ]
        },
        {
            id: 6,
            title: "Vegetable Stir Fry",
            time: 20,
            difficulty: "easy",
            description: "Quick mixed vegetables.",
            category: "vegetarian",
            ingredients: ["Broccoli", "Carrots", "Bell peppers", "Soy sauce", "Garlic"],
            steps: [
                "Chop vegetables",
                "Heat pan with oil",
                "Stir fry vegetables",
                "Add soy sauce and seasoning",
                "Serve hot"
            ]
        },
        {
            id: 7,
            title: "Pad Thai",
            time: 30,
            difficulty: "medium",
            description: "Thai noodles with sauce.",
            category: "noodles",
            ingredients: ["Rice noodles", "Tofu", "Eggs", "Tamarind paste", "Peanuts"],
            steps: [
                "Soak noodles",
                "Cook tofu and eggs",
                {
                    text: "Prepare sauce",
                    substeps: ["Mix tamarind paste", "Add fish sauce", "Add sugar"]
                },
                "Combine noodles with sauce",
                "Garnish with peanuts and lime"
            ]
        },
        {
            id: 8,
            title: "Margherita Pizza",
            time: 60,
            difficulty: "medium",
            description: "Classic pizza.",
            category: "pizza",
            ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Basil", "Olive oil"],
            steps: [
                "Prepare dough",
                "Spread tomato sauce",
                "Add mozzarella and basil",
                "Bake in oven",
                "Drizzle olive oil and serve"
            ]
        }
    ];

    // ------------------ DOM Elements ------------------
    const recipeContainer = document.querySelector("#recipe-container");
    const filterButtons = document.querySelectorAll(".filters button");
    const sortButtons = document.querySelectorAll(".sorts button");

    // ------------------ App State ------------------
    let currentFilter = "all";
    let currentSort = "none";

    // ------------------ Pure Functions ------------------

    // Recursive function to render steps with nested substeps
    const renderSteps = (steps, level = 0) => {
        let html = "<ol>";
        steps.forEach(step => {
            if (typeof step === "string") {
                html += `<li style="margin-left:${level * 20}px">${step}</li>`;
            } else if (step.text && step.substeps) {
                html += `<li style="margin-left:${level * 20}px">${step.text}`;
                html += renderSteps(step.substeps, level + 1);
                html += "</li>";
            }
        });
        html += "</ol>";
        return html;
    };

    // Create HTML for a recipe card
    const createRecipeCard = (recipe) => `
        <div class="recipe-card">
            <h3>${recipe.title}</h3>
            <p>${recipe.time} min | ${recipe.difficulty}</p>
            <p>${recipe.description}</p>

            <!-- Toggle Buttons -->
            <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">Show Steps</button>
            <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">Show Ingredients</button>

            <!-- Hidden Containers -->
            <div class="steps-container" data-recipe-id="${recipe.id}" style="display:none">
                ${renderSteps(recipe.steps)}
            </div>
            <div class="ingredients-container" data-recipe-id="${recipe.id}" style="display:none">
                <ul>
                    ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join("")}
                </ul>
            </div>
        </div>
    `;

    // Filter recipes
    const filterRecipes = (recipes, filter) => {
        if (filter === "all") return recipes;
        if (filter === "quick") return recipes.filter(r => r.time <= 30);
        return recipes.filter(r => r.difficulty === filter);
    };

    // Sort recipes
    const sortRecipes = (recipes, sortType) => {
        if (sortType === "name") return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
        if (sortType === "time") return [...recipes].sort((a, b) => a.time - b.time);
        return recipes;
    };

    // Render recipes to DOM
    const renderRecipes = (recipesToRender) => {
        recipeContainer.innerHTML = recipesToRender.map(createRecipeCard).join("");
    };

    // Update display (filter + sort)
    const updateDisplay = () => {
        const filtered = filterRecipes(recipes, currentFilter);
        const sorted = sortRecipes(filtered, currentSort);
        renderRecipes(sorted);
    };

    // ------------------ Event Handling ------------------

    // Toggle steps/ingredients
    recipeContainer.addEventListener("click", (e) => {
        if (!e.target.classList.contains("toggle-btn")) return;
        const button = e.target;
        const recipeId = button.dataset.recipeId;
        const toggleType = button.dataset.toggle;
        const container = document.querySelector(`.${toggleType}-container[data-recipe-id='${recipeId}']`);
        if (!container) return;
        const isVisible = container.style.display === "block";
        container.style.display = isVisible ? "none" : "block";
        button.textContent = (isVisible ? "Show " : "Hide ") + (toggleType === "steps" ? "Steps" : "Ingredients");
    });

    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            button.classList.add("active");
            currentFilter = button.dataset.filter;
            updateDisplay();
        });
    });

    // Sort buttons
    sortButtons.forEach(button => {
        button.addEventListener("click", () => {
            sortButtons.forEach(b => b.classList.remove("active"));
            button.classList.add("active");
            currentSort = button.dataset.sort;
            updateDisplay();
        });
    });

    // ------------------ Initialize App ------------------
    const init = () => {
        console.log("RecipeApp ready!");
        updateDisplay();
    };

    return {
        init,
        updateDisplay
    };
})();

// Initialize the Recipe App
RecipeApp.init();
// ------------------ RecipeJS App (IIFE) ------------------
const RecipeApp = (() => {
    // ------------------ Data ------------------
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish.",
            ingredients: [
                "Spaghetti",
                "Eggs",
                "Parmesan",
                "Pancetta",
                "Black pepper"
            ],
            steps: [
                "Boil pasta",
                "Cook pancetta",
                {
                    text: "Prepare sauce",
                    substeps: ["Beat eggs", "Mix with cheese"]
                },
                "Combine and serve"
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Tender chicken in spiced sauce.",
            ingredients: ["Chicken", "Yogurt", "Spices"],
            steps: ["Marinate chicken", "Cook sauce", "Combine"]
        }
    ];

    // ------------------ State ------------------
    let currentFilter = "all";
    let currentSort = "none";
    let searchQuery = "";
    let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];
    let debounceTimer;

    // ------------------ DOM ------------------
    const recipeContainer = document.querySelector("#recipe-container");
    const filterButtons = document.querySelectorAll(".filters button");
    const sortButtons = document.querySelectorAll(".sorts button");
    const searchInput = document.querySelector("#search-input");
    const clearSearchBtn = document.querySelector("#clear-search");
    const recipeCount = document.querySelector("#recipe-count");

    // ------------------ Helpers ------------------
    const renderSteps = (steps) =>
        `<ol>${steps
            .map(step =>
                typeof step === "string"
                    ? `<li>${step}</li>`
                    : `<li>${step.text}${renderSteps(step.substeps)}</li>`
            )
            .join("")}</ol>`;

    const createRecipeCard = (recipe) => `
        <div class="recipe-card">
            <button class="favorite-btn" data-id="${recipe.id}">
                ${favorites.includes(recipe.id) ? "❤️" : "🤍"}
            </button>

            <h3>${recipe.title}</h3>
            <p>${recipe.time} min | ${recipe.difficulty}</p>
            <p>${recipe.description}</p>

            <button class="toggle-btn" data-id="${recipe.id}" data-type="steps">
                Show Steps
            </button>

            <button class="toggle-btn" data-id="${recipe.id}" data-type="ingredients">
                Show Ingredients
            </button>

            <div class="steps-container" data-id="${recipe.id}">
                ${renderSteps(recipe.steps)}
            </div>

            <div class="ingredients-container" data-id="${recipe.id}">
                <ul>
                    ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
                </ul>
            </div>
        </div>
    `;

    const filterBySearch = (list) =>
        list.filter(r =>
            r.title.toLowerCase().includes(searchQuery) ||
            r.description.toLowerCase().includes(searchQuery) ||
            r.ingredients.some(i => i.toLowerCase().includes(searchQuery))
        );

    const filterRecipes = (list) => {
        if (currentFilter === "favorites")
            return list.filter(r => favorites.includes(r.id));
        if (currentFilter === "quick")
            return list.filter(r => r.time <= 30);
        if (currentFilter === "all") return list;
        return list.filter(r => r.difficulty === currentFilter);
    };

    const sortRecipes = (list) => {
        if (currentSort === "name")
            return [...list].sort((a, b) => a.title.localeCompare(b.title));
        if (currentSort === "time")
            return [...list].sort((a, b) => a.time - b.time);
        return list;
    };

    const updateDisplay = () => {
        let output = filterBySearch(recipes);
        output = filterRecipes(output);
        output = sortRecipes(output);

        recipeContainer.innerHTML = output.map(createRecipeCard).join("");
        recipeCount.textContent = `Showing ${output.length} of ${recipes.length} recipes`;
    };

    // ------------------ Events ------------------
    recipeContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("favorite-btn")) {
            const id = Number(e.target.dataset.id);
            favorites = favorites.includes(id)
                ? favorites.filter(f => f !== id)
                : [...favorites, id];

            localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
            updateDisplay();
        }
    });

    searchInput.addEventListener("input", (e) => {
        clearTimeout(debounceTimer);
        clearSearchBtn.style.display = e.target.value ? "block" : "none";

        debounceTimer = setTimeout(() => {
            searchQuery = e.target.value.toLowerCase();
            updateDisplay();
        }, 300);
    });

    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        clearSearchBtn.style.display = "none";
        updateDisplay();
    });

    filterButtons.forEach(btn =>
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter;
            updateDisplay();
        })
    );

    sortButtons.forEach(btn =>
        btn.addEventListener("click", () => {
            sortButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentSort = btn.dataset.sort;
            updateDisplay();
        })
    );

    return { init: updateDisplay };
})();

RecipeApp.init();
