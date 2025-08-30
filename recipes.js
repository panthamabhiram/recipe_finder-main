const recipes = [
  {
    id: 1,
    title: "Creamy Garlic Pasta",
    image: "https://delightfuladventures.com/wp-content/uploads/2019/02/creamy-vegan-garlic-pasta-1.jpg",
    alt: "Creamy garlic pasta with parsley garnish",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    rating: 4.8,
    tags: ["vegetarian", "pasta"],
    cuisine: "italian",
    ingredients: [
      "12 oz pasta",
      "3 tbsp butter",
      "4 garlic cloves, minced",
      "1 cup heavy cream",
      "1/2 cup grated parmesan",
      "Salt and pepper to taste",
      "Fresh parsley for garnish"
    ],
    instructions: [
      "Cook pasta according to package directions.",
      "In a large skillet, melt butter over medium heat.",
      "Add garlic and sauté until fragrant.",
      "Stir in cream and bring to a simmer.",
      "Add parmesan and stir until melted.",
      "Season with salt and pepper.",
      "Drain pasta and toss with sauce.",
      "Garnish with fresh parsley."
    ]
  },
  {
    id: 2,
    title: "Vegetable Stir Fry",
    image: "https://simpleveganblog.com/wp-content/uploads/2015/11/Brown-rice-stir-fry-with-vegetables.jpg",
    alt: "Colorful vegetable stir fry in a wok",
    prepTime: 20,
    cookTime: 10,
    servings: 3,
    difficulty: "Easy",
    rating: 4.5,
    tags: ["vegetarian", "vegan"],
    cuisine: "asian",
    ingredients: [
      "2 tbsp vegetable oil",
      "1 onion, sliced",
      "2 bell peppers, sliced",
      "2 cups broccoli florets",
      "2 carrots, julienned",
      "3 garlic cloves, minced",
      "1/4 cup soy sauce",
      "1 tbsp honey or maple syrup",
      "1 tsp sesame oil"
    ],
    instructions: [
      "Heat oil in a wok or large skillet.",
      "Add onions and stir fry for 1 minute.",
      "Add remaining vegetables and stir fry for 5 minutes.",
      "Add garlic and stir fry for 30 seconds.",
      "Mix soy sauce and honey, then pour over vegetables.",
      "Toss to coat and serve hot."
    ]
  },
  {
    id: 3,
    title: "Chicken Tacos",
    image: "https://therecipecritic.com/wp-content/uploads/2022/11/shredded-chicken-tacos-2-750x1000.jpg",
    alt: "Three chicken tacos with toppings",
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    rating: 4.6,
    tags: ["high-protein"],
    cuisine: "mexican",
    ingredients: [
      "1 lb chicken breast, diced",
      "2 tbsp taco seasoning",
      "1 tbsp oil",
      "8 corn tortillas",
      "1 cup shredded lettuce",
      "1 tomato, diced",
      "1/2 cup shredded cheese",
      "1/4 cup sour cream",
      "Lime wedges for serving"
    ],
    instructions: [
      "Toss chicken with taco seasoning.",
      "Heat oil in pan and cook chicken until done.",
      "Warm tortillas according to package directions.",
      "Assemble tacos with chicken and toppings.",
      "Serve with lime wedges."
    ]
  },
  {
    id: 4,
    title: "Classic Margherita Pizza",
    image: "https://allforpizza.com/wp-content/uploads/2022/07/1460A7EC-CF3B-40E8-B05F-A21E12E85EC6-1260x602.jpeg",
    alt: "Fresh margherita pizza with basil",
    prepTime: 30,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    rating: 4.9,
    tags: ["vegetarian", "italian"],
    cuisine: "italian",
    ingredients: [
      "1 lb pizza dough",
      "1/2 cup tomato sauce",
      "8 oz fresh mozzarella",
      "Fresh basil leaves",
      "2 tbsp olive oil",
      "Salt to taste"
    ],
    instructions: [
      "Preheat oven to 475°F (245°C).",
      "Roll out dough on floured surface.",
      "Spread sauce over dough.",
      "Add sliced mozzarella.",
      "Bake for 12-15 minutes until golden.",
      "Top with fresh basil and drizzle with oil."
    ]
  },
  {
    id: 5,
    title: "Beef Burger",
    image: "https://staticcookist.akamaized.net/wp-content/uploads/sites/22/2021/09/beef-burger.jpg?im=AspectCrop=(16,9);Resize,width=570;",
    alt: "Juicy beef burger with cheese and veggies",
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    difficulty: "Easy",
    rating: 4.7,
    tags: ["high-protein"],
    cuisine: "american",
    ingredients: [
      "1/2 lb ground beef",
      "1/4 tsp salt",
      "1/4 tsp pepper",
      "2 burger buns",
      "2 cheese slices",
      "Lettuce leaves",
      "Tomato slices",
      "Condiments of choice"
    ],
    instructions: [
      "Mix beef with salt and pepper.",
      "Form into 2 patties.",
      "Cook on grill or skillet to desired doneness.",
      "Add cheese during last minute of cooking.",
      "Toast buns lightly.",
      "Assemble burgers with toppings."
    ]
  },
  {
    id: 6,
    title: "Chocolate Chip Cookies",
    image: "https://thedinnerbell.recipes/wp-content/uploads/2024/07/Double-Chocolate-Chip-Cookies-Soft-Double-Chocolate-Chip-Cookies-33663-3-1536x1024.jpg",
    alt: "Fresh baked chocolate chip cookies",
    prepTime: 15,
    cookTime: 12,
    servings: 24,
    difficulty: "Easy",
    rating: 4.8,
    tags: ["dessert", "vegetarian"],
    cuisine: "american",
    ingredients: [
      "2 1/4 cups flour",
      "1 tsp baking soda",
      "1 tsp salt",
      "1 cup butter, softened",
      "3/4 cup sugar",
      "3/4 cup brown sugar",
      "2 eggs",
      "2 tsp vanilla",
      "2 cups chocolate chips"
    ],
    instructions: [
      "Preheat oven to 375°F (190°C).",
      "Mix flour, baking soda and salt.",
      "Cream butter and sugars until light.",
      "Beat in eggs and vanilla.",
      "Gradually add flour mixture.",
      "Stir in chocolate chips.",
      "Drop by tablespoon onto baking sheets.",
      "Bake for 9-11 minutes until golden."
    ]
  }
];

