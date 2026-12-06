

var curent_index=0



  var  box = "";
 var list = [
  {
    num: "4.7",
    name: "312veiowes",
    kocktime: "25 min",
    pertime: "15 min",
    pepole: "4 pepole",
    img: "images/photo-1455619452474-d2be8b1e70cd.jfif",
    Header: {
      span1: "Intermediate",
      span2: "Asian",
      h2: "Thai Green Curry",
      pragraph: "Vibrant and aromatic curry with vegetables and coconut milk"
    },
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves"
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in fresh Thai basil leaves. Serve hot with jasmine rice"
    ],
    chef: [
      " Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce"
    ],
    nutrtion: {
      n1: "420 kcal",
      n2: "26g",
      n3: "22g",
      n4: "26g",
      n5: "5g",
      n6: "890mg"
    }
  },
  {
    num: "4.6",
    name: "421 reviews",
    kocktime: "20 min",
    pertime: "15 min",
    pepole: "4 people",
    img: "images/photo-1568901346375-23c9450c58cd.jfif",
    Header: {
      span1: "Easy",
      span2: "American",
      h2: "Classic Beef Burger",
      pragraph: "Juicy homemade burger with all the fixings"
    },
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments"
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
    ],
    chef: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor"
    ],
    nutrtion: {
      n1: " 650 kcal",
      n2: " 38g",
      n3: " 42g",
      n4: " 35g",
      n5: " 2g",
      n6: " 920mg"
    }
  },
  {
    num: "4.6",
    name: "289 reviews",
    kocktime: "30 min",
    pertime: "20 min",
    pepole: "4 people",
    img: "./images/photo-1585032226651-759b368d7246 (1).jfif",
    Header: {
      span1: "Easy",
      span2: "Asian",
      h2: "Vegetable Curry",
      pragraph: "Hearty vegetarian curry with coconut milk"
    },
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach"
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread"
    ],
    chef: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired"
    ],
    nutrtion: {
      n1: "380 kcal",
      n2: "14g",
      n3: "48g",
      n4: "16g",
      n5: "12g",
      n6: "480mg"
    }
  },
  {
    num: "4.7",
    name: "367 reviews",
    kocktime: "20 min",
    pertime: "15 min",
    pepole: "2 people",
    img: "./images/photo-1546069901-eacef0df6022.jfif",
    Header: {
      span1: "Easy",
      span2: "Asian",
      h2: "Teriyaki Chicken Bowl",
      pragraph: "Sweet and savory chicken over rice with vegetables"
    },
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil"
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot."
    ],
    chef: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead"
    ],
    nutrtion: {
      n1: "540 kcal",
      n2: "42g",
      n3: "58g",
      n4: "14g",
      n5: "4g",
      n6: "1240mg"
    }
  },
  {
    num: "4.8",
    name: "284 reviews",
    kocktime: "15 min",
    pertime: "20 min",
    pepole: "4 people",
    img: "./images/pizzta.jfif",
    Header: {
      span1: "Intermediate",
      span2: "Italian",
      h2: "Margherita Pizza",
      pragraph: "Classic Italian pizza with fresh tomatoes, mozzarella, and basil"
    },
    ingredients: [
      "1 pizza dough ball",
      "1/2 cup crushed tomatoes",
      "200g fresh mozzarella cheese",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "1 clove garlic, minced",
      "Salt and pepper to taste",
      "1/4 cup grated parmesan"
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan."
    ],
    chef: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture"
    ],
    nutrtion: {
      n1: "580 kcal",
      n2: "24g",
      n3: "68g",
      n4: "22g",
      n5: "4g",
      n6: "920mg"
    }
  },
  {
    num: "4.8",
    name: "356 reviews",
    kocktime: "15 min",
    pertime: "10 min",
    pepole: "2 people",
    img: "./images/meat.jfif",
    Header: {
      span1: "Easy",
      span2: "Seafood",
      h2: "Shrimp Scampi",
      pragraph: "Garlicky shrimp in white wine butter sauce"
    },
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes"
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately."
    ],
    chef: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste"
    ],
    nutrtion: {
      n1: "520 kcal",
      n2: "36g",
      n3: "54g",
      n4: "18g",
      n5: "3g",
      n6: "620mg"
    }
  },
  {
    num: "4.9",
    name: "187 reviews",
    kocktime: "15 min",
    pertime: "10 min",
    pepole: "2 people",
    img: "./images/cup.jfif",
    Header: {
      span1: "Easy",
      span2: "Seafood",
      h2: "Honey Garlic Salmon",
      pragraph: "Pan-seared salmon with a sweet and savory glaze"
    },
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced"
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."
    ],
    chef: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal"
    ],
    nutrtion: {
      n1: "380 kcal",
      n2: "35g",
      n3: "28g",
      n4: "14g",
      n5: "0g",
      n6: "720mg"
    }
  },
  {
    num: "4.5",
    name: "324 reviews",
    kocktime: "15 min",
    pertime: "15 min",
    pepole: "4 people",
    img: "./images/rice.jfif",
    Header: {
      span1: "Easy",
      span2: "Asian",
      h2: "Chicken Stir-Fry",
      pragraph: "Quick and healthy stir-fry with colorful vegetables"
    },
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated"
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles."
    ],
    chef: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch"
    ],
    nutrtion: {
      n1: "320 kcal",
      n2: "34g",
      n3: "18g",
      n4: "12g",
      n5: "5g",
      n6: "840mg"
    }
  },
  {
    num: "4.5",
    name: "189 reviews",
    kocktime: "10 min",
    pertime: "5 min",
    pepole: "2 people",
    img: "./images/takeaway.jfif",
    Header: {
      span1: "Easy",
      span2: "Italian",
      h2: "Caprese Sandwich",
      pragraph: "Fresh Italian sandwich with mozzarella, tomato, and basil"
    },
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper"
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately."
    ],
    chef: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich"
    ],
    nutrtion: {
      n1: "480 kcal",
      n2: "22g",
      n3: "48g",
      n4: "22g",
      n5: "3g",
      n6: "680mg"
    }
  },
  {
    num: "4.7",
    name: "267 reviews",
    kocktime: "15 min",
    pertime: "60 min",
    pepole: "4 people",
    img: "./images/floure.jfif",
    Header: {
      span1: "Intermediate",
      span2: "Mediterranean",
      h2: "French Onion Soup",
      pragraph: "Rich beef broth with caramelized onions and melted cheese"
    },
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated"
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."
    ],
    chef: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning"
    ],
    nutrtion: {
      n1: "380 kcal",
      n2: "18g",
      n3: "36g",
      n4: "18g",
      n5: "4g",
      n6: "980mg"
    }
  },
  {
    num: "4.7",
    name: "267 reviews",
    kocktime: "15 min",
    pertime: "60 min",
    pepole: "4 people",
    img: "./images/peef.jfif",
    Header: {
      span1: "Intermediate",
      span2: "Mediterranean",
      h2: "French Onion Soup",
      pragraph: "Rich beef broth with caramelized onions and melted cheese"
    },
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated"
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."
    ],
    chef: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning"
    ],
    nutrtion: {
      n1: "380 kcal",
      n2: "18g",
      n3: "36g",
      n4: "18g",
      n5: "4g",
      n6: "980mg"
    }
  },
  {
    num: "4.8",
    name: "234 reviews",
    pertime: "15 min",
    kocktime: "20 min",
    pepole: "4 people",
    img: "./images/spagety.jfif",
    Header: {
      span1: "Easy",
      span2: "Italian",
      h2: "Creamy Spaghetti Carbonara",
      pragraph: "A classic Italian pasta dish with eggs, cheese, and pancetta."
    },
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta wate"
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"
    ],
    chef: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only"
    ],
    nutrtion: {
      n1: "520 kcal",
      n2: "28g",
      n3: "62g",
      n4: "18g",
      n5: "3g",
      n6: "680mg"
    }
  },
  {
    num: "4.5",
    name: "156 reviews",
    pertime: "20 min",
    kocktime: "35 min",
    pepole: "2 people",
    img: "./images/vegatable.jfif",
    Header: {
      span1: "Easy",
      span2: "Mediterranean",
      h2: "Mediterranean Quinoa Bowl",
      pragraph: "Healthy bowl with quinoa, vegetables, and tahini dressing"
    },
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing"
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
    ],
    chef: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein"
    ],
    nutrtion: {
      n1: "480 kcal",
      n2: "18g",
      n3: "58g",
      n4: "20g",
      n5: "10g",
      n6: "540mg"
    }
  },
  {
    num: "4.7",
    name: "389 reviews",
    pertime: "20 min",
    kocktime: "30 min",
    pepole: "4 people",
    img: "./images/foul.jfif",
    Header: {
      span1: "Intermediate",
      span2: "Asian",
      h2: "Chicken Tikka Masala",
      pragraph: "Rich and creamy Indian curry with tender chicken pieces"
    },
    ingredients: [
      "500g chicken breast, cubed",
      "1 cup Greek yogurt",
      "3 tablespoons tikka masala paste",
      "1 onion, finely chopped",
      "2 cloves garlic, minced",
      "1 teaspoon fresh ginger, grated",
      "400g canned chopped tomatoes",
      "100ml coconut cream",
      "1 tablespoon vegetable oil"
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice."
    ],
    chef: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice"
    ],
    nutrtion: {
      n1: "450 kcal",
      n2: "38g",
      n3: "24g",
      n4: "22g",
      n5: "4g",
      n6: "760mg"
    }
  },
  {
    num: "4.8",
    name: "234 reviews",
    pertime: "30 min",
    kocktime: "60 min",
    pepole: "4 people",
    img: "./images/greak.jfif",
    Header: {
      span1: "Intermediate",
      span2: "Mediterranean",
      h2: "Greek Moussaka",
      pragraph: "Traditional layered eggplant casserole with lamb"
    },
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil"
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving."
    ],
    chef: [
      "Salt eggplant to remove bitterness",
      "Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving"
    ],
    nutrtion: {
      n1: "580 kcal",
      n2: "36g",
      n3: "32g",
      n4: "32g",
      n5: "8g",
      n6: "820mg"
    }
  },
  {
    num: "4.9",
    name: "312 reviews",
    pertime: "35 min",
    kocktime: "60 min",
    pepole: "6 people",
    img: "./images/pastaa.jfif",
    Header: {
      span1: "Intermediate",
      span2: "Italian",
      h2: "Lasagna Bolognese",
      pragraph: "Classic layered pasta with rich meat sauce and béchamel"
    },
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil"
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
    ],
    chef: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions"
    ],
    nutrtion: {
      n1: "680 kcal",
      n2: "42g",
      n3: "58g",
      n4: "28g",
      n5: "6g",
      n6: "920mg"
    }
  },
  {
    num: "4.4",
    name: "198 reviews",
    pertime: "15 min",
    kocktime: "0 min",
    pepole: "2 people",
    img: "./images/salatte.jfif",
    Header: {
      span1: "Easy",
      span2: "Mediterranean",
      h2: "Caesar Salad",
      pragraph: "Classic salad with crispy romaine and creamy dressing"
    },
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper"
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper."
    ],
    chef: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve"
    ],
    nutrtion: {
      n1: "320 kcal",
      n2: "12g",
      n3: "18g",
      n4: "22g",
      n5: "3g",
      n6: "680mg"
    }
  },
  {
    num: "4.8",
    name: "445 reviews",
    pertime: "20 min",
    kocktime: "15 min",
    pepole: "2 people",
    img: "./images/spagety2.jfif",
    Header: {
      span1: "Intermediate",
      span2: "Asian",
      h2: "Pad Thai",
      pragraph: "Popular Thai stir-fried noodles with shrimp and peanuts"
    },
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro"
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro."
    ],
    chef: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook"
    ],
    nutrtion: {
      n1: "540 kcal",
      n2: "32g",
      n3: "62g",
      n4: "16g",
      n5: "4g",
      n6: "1120mg"
    }
  }
];


function display() {


  var randomNumber =Math.floor( Math.random()*list.length)

   var item = list[randomNumber]
  
    box = `
      <div >
        <div class="card-img">
          <img src="${item.img.trim()}" alt="Recipe image" />

          <!-- Rating Badge on Image -->
          <div class="rating-badge">
            <i class="fa-solid fa-star"></i>
            <span>${item.num}</span>
            <span>(${item.name})</span>
          </div>

          <!-- Stats Bar on Image -->
          <div class="stats-bar">
            <div class="stat-item">
              <i class="fa-solid fa-clock"></i>
              <div class="stat-label">Prep Time</div>
              <div class="stat-value">${item.pertime}</div>
            </div>
            <div class="stat-item">
              <i class="fa-solid fa-fire-burner"></i>
              <div class="stat-label">Cook Time</div>
              <span class="stat-value">${item.kocktime}</span>
            </div>
            <div class="stat-item">
              <i class="fa-solid fa-users"></i>
              <div class="stat-label">Servings</div>
              <div class="stat-value">${item.pepole}</div>
            </div>
          </div>
        </div>
      </div>

      
        
            
      
    `;

  

  document.getElementById("row_img").innerHTML = box;

  box=`
  
    <!-- Tags -->
        <div class="tags-row">
          <span class="badge-easy">${item.Header.span1}</span>
          <span class="badge-cuisine"> ${item.Header.span2}</span>
        </div>

        <!-- Title & Action Buttons -->
        <div class="title-row">
          <div>
           <h2 class="recipe-title">${item.Header.h2}</h2>

            <p class="recipe-subtitle">${item.Header.pragraph}</p>
          </div>
          <div class="action-btns">
            <button type="button" class="action-icon-btn" title="Bookmark">
              <i class="fa-solid fa-bookmark"></i>
            </button>
            <button type="button" class="action-icon-btn" title="Share">
              <i class="fa-solid fa-share-nodes"></i>
            </button>
          </div>
        </div>
      
  `
  document.getElementById("row_header").innerHTML=box

var boxingredint=""
for(var i=0;i<item.ingredients.length;i++){


   
   boxingredint +=`
  

  
   <!-- Tab Content -->

          <!-- Ingredients Tab -->


            <div class="ingredient-item">

            
              <span class="card-span">${i+1}</span>
              <span>${item.ingredients[i]}</span>
            </div>
            
           </div>


          

  
  `
}
document.getElementById("pills-home").innerHTML= boxingredint


 

var boxinstruction=""
for(var i=0;i<item.instructions.length;i++){


  
  boxinstruction +=`
     <!-- Instructions Tab -->
            <div class="instruction-item">
              <span class="step-colored">${i+1}</span>
              <p>${item.instructions[i]}</p>
            </div>
            
            

  `
}
  document.getElementById("pills-profile").innerHTML=boxinstruction


  box=`

    <!-- Nutrition Tab -->
            <div class="nutrition-list d-flex justify-content-between my-3">


           <div class="d-flex me-3">
               <div class="nutrition-row  w-50">
                <div class="nutri-left ">
                  <div class="nutri-icon-box calories-icon">
                    <i class="fa-solid fa-fire"></i>
                  </div>
                  <span class="nutri-label ">Calories</span>
                </div>
                <strong class="nutri-val">${item.nutrtion.n1}</strong>
              </div>

              <div class="nutrition-row  w-50">
                <div class="nutri-left">
                  <div class="nutri-icon-box protein-icon">
                    <i class="fa-solid fa-dumbbell"></i>
                  </div>
                  <span class="nutri-label">Protein</span>
                </div>
                <strong class="nutri-val">${item.nutrtion.n2}</strong>
              </div>
           </div> 


                <div class="d-flex">

              <div class="nutrition-row  w-50">
                <div class="nutri-left">
                  <div class="nutri-icon-box carbs-icon">
                    <i class="fa-solid fa-wheat-awn"></i>
                  </div>
                  <span class="nutri-label">Carbohydrates</span>
                </div>
                <strong class="nutri-val">${item.nutrtion.n3}</strong>
              </div>

              <div class="nutrition-row  w-50">
                <div class="nutri-left">
                  <div class="nutri-icon-box fat-icon">
                    <i class="fa-solid fa-droplet"></i>
                  </div>
                  <span class="nutri-label">Fat</span>
                </div>
                <strong class="nutri-val">${item.nutrtion.n4}</strong>
              </div>

               </div>
                <div class="d-flex">

              <div class="nutrition-row  w-50">
                <div class="nutri-left">
                  <div class="nutri-icon-box carbs-icon">

                    <i class="fa-solid fa-seedling" style="color:green"></i>

                  </div>
                  <span class="nutri-label">Fiber</span>
                </div>
                <strong class="nutri-val">${item.nutrtion.n5}</strong>
              </div>

              <div class="nutrition-row  w-50">
                <div class="nutri-left">
                  <div class="nutri-icon-box fat-icon">
                    <i class="fa-solid fa-cube" style="color: magenta"></i>

                  </div>
                  <span class="nutri-label">Sodium</span>
                </div>
                <strong class="nutri-val">${item.nutrtion.n6}</strong>
              </div>

               </div>

            </div>
          </div>

  
  
  `
  document.getElementById("pills-contact").innerHTML=box


  var boxchef=""
  for(var i=0 ;i<item.chef.length;i++){

    boxchef +=`
      <!-- Chef's Tips Tab -->

            <div class="tip-item">
              <span class="tip-check"><i class="fa-solid fa-check"></i></span>
              <span>${item.chef[i]}</span>
           
          </div>
  
  
  `
  }
  document.getElementById("pills-tips").innerHTML=boxchef




}



function next() {
  display();
}

display()

