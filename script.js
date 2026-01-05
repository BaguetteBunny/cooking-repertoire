const recipes = [
    {
        id: 1,
        name: "Classic Pancakes",
        category: "breakfast",
        difficulty: "easy",
        time: 20,
        ingredients: ["flour", "eggs", "milk", "butter"],
        emoji: "🥞"
    },
    {
        id: 2,
        name: "Spaghetti Carbonara",
        category: "dinner",
        difficulty: "medium",
        time: 30,
        ingredients: ["pasta", "eggs", "bacon", "parmesan"],
        emoji: "🍝"
    },
    {
        id: 3,
        name: "Chicken Caesar Salad",
        category: "lunch",
        difficulty: "easy",
        time: 15,
        ingredients: ["chicken", "lettuce", "croutons", "caesar dressing"],
        emoji: "🥗"
    },
    {
        id: 4,
        name: "Chocolate Brownies",
        category: "dessert",
        difficulty: "easy",
        time: 45,
        ingredients: ["chocolate", "butter", "sugar", "eggs", "flour"],
        emoji: "🍫"
    },
    {
        id: 5,
        name: "Beef Wellington",
        category: "dinner",
        difficulty: "hard",
        time: 120,
        ingredients: ["beef", "puff pastry", "mushrooms", "pate"],
        emoji: "🥩"
    },
    {
        id: 6,
        name: "Avocado Toast",
        category: "breakfast",
        difficulty: "easy",
        time: 10,
        ingredients: ["bread", "avocado", "lemon", "salt"],
        emoji: "🥑"
    },
    {
        id: 7,
        name: "Margherita Pizza",
        category: "dinner",
        difficulty: "medium",
        time: 25,
        ingredients: ["dough", "tomato sauce", "mozzarella", "basil"],
        emoji: "🍕"
    },
    {
        id: 8,
        name: "Berry Smoothie Bowl",
        category: "breakfast",
        difficulty: "easy",
        time: 10,
        ingredients: ["berries", "banana", "yogurt", "granola"],
        emoji: "🫐"
    },
    {
        id: 9,
        name: "Chicken Tacos",
        category: "lunch",
        difficulty: "easy",
        time: 25,
        ingredients: ["chicken", "tortillas", "salsa", "cheese"],
        emoji: "🌮"
    },
    {
        id: 10,
        name: "Tiramisu",
        category: "dessert",
        difficulty: "medium",
        time: 30,
        ingredients: ["ladyfingers", "mascarpone", "coffee", "cocoa"],
        emoji: "🍰"
    },
    {
        id: 11,
        name: "Hummus & Veggie Sticks",
        category: "snack",
        difficulty: "easy",
        time: 10,
        ingredients: ["chickpeas", "tahini", "carrots", "celery"],
        emoji: "🥕"
    },
    {
        id: 12,
        name: "Thai Green Curry",
        category: "dinner",
        difficulty: "medium",
        time: 40,
        ingredients: ["curry paste", "coconut milk", "chicken", "vegetables"],
        emoji: "🍛"
    }
];

let filteredRecipes = [...recipes];

function renderRecipes(recipesToRender) {
    const grid = document.getElementById('recipeGrid');
    
    if (recipesToRender.length === 0) {
        grid.innerHTML = '<div class="no-results">No recipes found. Try adjusting your filters!</div>';
        return;
    }

    grid.innerHTML = recipesToRender.map(recipe => `
        <div class="recipe-card">
            <div class="recipe-image">${recipe.emoji}</div>
            <div class="recipe-content">
                <p class="recipe-title">${recipe.name}</p>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                </div>
                <div class="recipe-tags">
                    <span class="tag category">${recipe.category}</span>
                    <span class="tag difficulty">${recipe.difficulty}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function filterRecipes() {
    const searchTerm = document.getElementById('searchBar').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const difficulty = document.getElementById('difficultyFilter').value;
    const time = document.getElementById('timeFilter').value;

    filteredRecipes = recipes.filter(recipe => {
        const matchesSearch = recipe.name.toLowerCase().includes(searchTerm) || 
                                recipe.ingredients.some(ing => ing.includes(searchTerm));
        const matchesCategory = category === 'all' || recipe.category === category;
        const matchesDifficulty = difficulty === 'all' || recipe.difficulty === difficulty;
        
        let matchesTime = true;
        if (time !== 'all') {
            const timeNum = parseInt(time);
            if (timeNum === 61) {
                matchesTime = recipe.time > 60;
            } else {
                matchesTime = recipe.time <= timeNum;
            }
        }

        return matchesSearch && matchesCategory && matchesDifficulty && matchesTime;
    });

    renderRecipes(filteredRecipes);
}

document.getElementById('searchBar').addEventListener('input', filterRecipes);
document.getElementById('categoryFilter').addEventListener('change', filterRecipes);
document.getElementById('difficultyFilter').addEventListener('change', filterRecipes);
document.getElementById('timeFilter').addEventListener('change', filterRecipes);

renderRecipes(recipes);