const RUJEEMART_DATA = {
  "settings": {
    "storeName": "RujeeMart Canada",
    "storeTagline": "Authentic Sri Lankan Favourites",
    "contactEmail": "support@rujeemart.ca",
    "contactPhone": "+1 (800) 555-0199",
    "contactAddress": "100 Yonge St, Toronto, ON M5C 2W1, Canada",
    "supportHours": "Mon - Fri: 9:00 AM - 6:00 PM EST",
    "freeShippingThresholdCents": 7500,
    "currency": "CAD",
    "currencySymbol": "CAD $",
    "promoCodes": {
      "WELCOME10": {
        "type": "percentage",
        "value": 10,
        "minOrderCents": 3000
      },
      "FREESHIP": {
        "type": "free_shipping",
        "value": 0,
        "minOrderCents": 5000
      },
      "RUJEE5": {
        "type": "fixed",
        "value": 500,
        "minOrderCents": 2000
      }
    },
    "shippingRates": [
      {
        "name": "Standard Delivery",
        "chargeCents": 999,
        "estimatedDays": "3-5 business days"
      },
      {
        "name": "Express Delivery",
        "chargeCents": 1899,
        "estimatedDays": "1-2 business days"
      }
    ],
    "announcement": "Delivery options shown at checkout. Authentic Sri Lankan groceries, wellness & treats."
  },
  "categories": [
    {
      "slug": "grocery",
      "name": "Grocery",
      "description": "Authentic staples, rice varieties, lentils, and traditional pantry essentials.",
      "image": "assets/images/categories/grocery.svg"
    },
    {
      "slug": "spices-cooking",
      "name": "Spices & Cooking",
      "description": "Premium ground spices, curry powders, and aromatics from Sri Lanka.",
      "image": "assets/images/categories/spices.svg"
    },
    {
      "slug": "ayurveda-wellness",
      "name": "Ayurveda & Wellness",
      "description": "Traditional herbal teas, powders, and wellness oils for daily care.",
      "image": "assets/images/categories/wellness.svg"
    },
    {
      "slug": "beauty-personal-care",
      "name": "Beauty & Personal Care",
      "description": "Herbal baby care, skin packs, oral health, and hair treatments.",
      "image": "assets/images/categories/beauty.svg"
    },
    {
      "slug": "cakes-bakery",
      "name": "Cakes & Bakery",
      "description": "Freshly baked Sri Lankan butter cakes, date cakes, and tea-time treats.",
      "image": "assets/images/categories/bakery.svg"
    }
  ],
  "brands": [
    {
      "slug": "mangalapathy",
      "name": "Mangalapathy",
      "origin": "Sri Lanka",
      "description": "Renowned for traditional herbal bath powders and authentic Ayurveda products.",
      "logo": "assets/images/brand/mangalapathy.svg"
    },
    {
      "slug": "harischandra",
      "name": "Harischandra",
      "origin": "Sri Lanka",
      "description": "A household name in Sri Lanka for premium coffee, noodles, and pure coconut soaps.",
      "logo": "assets/images/brand/harischandra.svg"
    },
    {
      "slug": "wijaya",
      "name": "Wijaya",
      "origin": "Sri Lanka",
      "description": "Providing authentic, high-quality spices, flour, and traditional ingredients since 1989.",
      "logo": "assets/images/brand/wijaya.svg"
    },
    {
      "slug": "link-natural",
      "name": "Link Natural",
      "origin": "Sri Lanka",
      "description": "Pioneering research-backed herbal healthcare, personal care, and wellness remedies.",
      "logo": "assets/images/brand/link.svg"
    }
  ],
  "products": [
    {
      "id": "p001",
      "slug": "herbal-baby-bath-powder",
      "name": "Herbal Baby Bath Powder",
      "brand": "Mangalapathy",
      "category": "Beauty & Personal Care",
      "price": 16.99,
      "compareAt": 21.0,
      "currency": "CAD",
      "size": "250g",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-001",
      "images": [
        "assets/images/products/baby-bath-1.svg",
        "assets/images/products/baby-bath-2.svg"
      ],
      "shortDescription": "A traditional herbal bath-powder format. Review the product label for ingredients and directions.",
      "ingredients": "Sandalwood, Vetiver, Venivel, Kasthuri Turmeric, Green Gram.",
      "directions": "Mix 1-2 tablespoons with warm water or milk to form a smooth paste. Apply gently on skin during bath, then rinse off.",
      "warnings": "For external use only. Avoid contact with eyes. Patch test on a small area of skin before first use.",
      "origin": "Sri Lanka",
      "returnEligible": false,
      "rating": null,
      "reviewCount": 0,
      "isDemo": true,
      "featured": true,
      "deal": true,
      "newArrival": false
    },
    {
      "id": "p002",
      "slug": "red-basmati-rice",
      "name": "Premium Red Basmati Rice",
      "brand": "Wijaya",
      "category": "Grocery",
      "price": 8.99,
      "compareAt": null,
      "currency": "CAD",
      "size": "1kg",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-002",
      "images": [
        "assets/images/products/red-rice-1.svg"
      ],
      "shortDescription": "Traditional red basmati rice sourced from local Sri Lankan farms. High in fiber and nutrient-rich.",
      "ingredients": "100% Sri Lankan Red Basmati Rice.",
      "directions": "Wash thoroughly. Cook in a ratio of 1 part rice to 2.25 parts water in a rice cooker or stovetop.",
      "warnings": "Store in a cool, dry place away from direct sunlight.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 4.8,
      "reviewCount": 12,
      "isDemo": true,
      "featured": true,
      "deal": false,
      "newArrival": false
    },
    {
      "id": "p003",
      "slug": "roasted-curry-powder",
      "name": "Roasted Curry Powder",
      "brand": "Wijaya",
      "category": "Spices & Cooking",
      "price": 4.5,
      "compareAt": 5.25,
      "currency": "CAD",
      "size": "250g",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-003",
      "images": [
        "assets/images/products/curry-powder-1.svg"
      ],
      "shortDescription": "An authentic blend of roasted spices, essential for traditional Sri Lankan meat and vegetable curries.",
      "ingredients": "Coriander, Cumin, Fennel, Fenugreek, Mustard, Cardamom, Cloves, Cinnamon, Curry Leaves, Rampe.",
      "directions": "Add 1-2 tablespoons during cooking or marination to enrich the aroma and flavor of your curry.",
      "warnings": "Store in an airtight container after opening.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 5.0,
      "reviewCount": 8,
      "isDemo": true,
      "featured": true,
      "deal": true,
      "newArrival": false
    },
    {
      "id": "p004",
      "slug": "link-samahan-tea",
      "name": "Samahan Herbal Tea",
      "brand": "Link Natural",
      "category": "Ayurveda & Wellness",
      "price": 14.99,
      "compareAt": 18.0,
      "currency": "CAD",
      "size": "30 Sachets",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-004",
      "images": [
        "assets/images/products/samahan-1.svg"
      ],
      "shortDescription": "A concentrated, 100% natural herbal preparation of 14 trusted ayurvedic herbs for everyday wellness.",
      "ingredients": "Coriander, Ginger, Black Pepper, Venivel, Siritekku, Long Pepper, Talispatra, Ajowan, Katuwelbatu, Cumin, Vishnukranthi, Liquorice, Pathpadagam, Vasaka.",
      "directions": "Dissolve the contents of one sachet in half a cup (100ml) of hot water, tea, coffee, or milk.",
      "warnings": "Consult a healthcare professional prior to use if pregnant or nursing.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 4.9,
      "reviewCount": 42,
      "isDemo": true,
      "featured": true,
      "deal": true,
      "newArrival": false
    },
    {
      "id": "p005",
      "slug": "sri-lankan-butter-cake",
      "name": "Traditional Butter Cake",
      "brand": "RujeeMart Bakery",
      "category": "Cakes & Bakery",
      "price": 12.5,
      "compareAt": null,
      "currency": "CAD",
      "size": "500g",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-005",
      "images": [
        "assets/images/products/butter-cake-1.svg"
      ],
      "shortDescription": "Moist, rich, and crumbly traditional butter cake baked fresh in Canada following a classic Sri Lankan recipe.",
      "ingredients": "Wheat Flour, Butter, Sugar, Eggs, Milk, Baking Powder, Vanilla Extract.",
      "directions": "Slice and serve. Best enjoyed with a warm cup of Ceylon tea.",
      "warnings": "Contains wheat, milk, and eggs. May contain traces of tree nuts.",
      "origin": "Canada",
      "returnEligible": false,
      "rating": 4.7,
      "reviewCount": 15,
      "isDemo": true,
      "featured": true,
      "deal": false,
      "newArrival": true
    },
    {
      "id": "p006",
      "slug": "organic-coconut-milk",
      "name": "Organic Coconut Milk",
      "brand": "Harischandra",
      "category": "Grocery",
      "price": 3.99,
      "compareAt": null,
      "currency": "CAD",
      "size": "400ml",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-006",
      "images": [
        "assets/images/products/coconut-milk-1.svg"
      ],
      "shortDescription": "Premium coconut milk pressed from organic coconuts. Perfect for creamy curries and desserts.",
      "ingredients": "Organic Coconut Extract, Water, Guar Gum (stabilizer).",
      "directions": "Shake well before opening. Pour directly into curries, rice dishes, or baking batters.",
      "warnings": "Refrigerate after opening and consume within 3 days. Do not freeze.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 4.5,
      "reviewCount": 7,
      "isDemo": true,
      "featured": false,
      "deal": false,
      "newArrival": false
    },
    {
      "id": "p007",
      "slug": "ceylon-cinnamon-sticks",
      "name": "Pure Ceylon Cinnamon Sticks (Alba)",
      "brand": "Wijaya",
      "category": "Spices & Cooking",
      "price": 9.5,
      "compareAt": 12.0,
      "currency": "CAD",
      "size": "100g",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-007",
      "images": [
        "assets/images/products/cinnamon-1.svg"
      ],
      "shortDescription": "Top-grade Alba Ceylon Cinnamon sticks, known for their thin quills, delicate sweet aroma, and low coumarin content.",
      "ingredients": "100% Pure Ceylon Cinnamon Quills.",
      "directions": "Add whole sticks to rice, curries, stews, or teas during cooking to release the aromatic essence.",
      "warnings": "Store in a dry, cool cupboard in a sealed jar.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 4.9,
      "reviewCount": 18,
      "isDemo": true,
      "featured": true,
      "deal": true,
      "newArrival": false
    },
    {
      "id": "p008",
      "slug": "sandalwood-face-pack",
      "name": "Sandalwood Face Pack",
      "brand": "Mangalapathy",
      "category": "Beauty & Personal Care",
      "price": 14.5,
      "compareAt": null,
      "currency": "CAD",
      "size": "150g",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-008",
      "images": [
        "assets/images/products/sandalwood-pack-1.svg"
      ],
      "shortDescription": "A cooling and exfoliating traditional face mask. Review the product label for ingredients and directions.",
      "ingredients": "Pure Sandalwood Powder, Multani Mitti (Fuller's Earth), Vetiver, Turmeric extract.",
      "directions": "Mix 1 tablespoon of powder with rose water or plain water. Apply evenly on face, avoiding eyes. Leave for 15 minutes, then wash.",
      "warnings": "For external use only. Discontinue use if irritation occurs. Keep out of reach of children.",
      "origin": "Sri Lanka",
      "returnEligible": false,
      "rating": 4.6,
      "reviewCount": 9,
      "isDemo": true,
      "featured": false,
      "deal": false,
      "newArrival": false
    },
    {
      "id": "p009",
      "slug": "chilli-powder",
      "name": "Ground Red Chilli Powder",
      "brand": "Wijaya",
      "category": "Spices & Cooking",
      "price": 3.75,
      "compareAt": null,
      "currency": "CAD",
      "size": "250g",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-009",
      "images": [
        "assets/images/products/chilli-1.svg"
      ],
      "shortDescription": "Pure ground red chillies, dried and milled to bring a vibrant red color and a moderate-to-high heat level.",
      "ingredients": "100% Ground Red Chilli Peppers.",
      "directions": "Use sparingly as required in cooking, marinades, and sauces to add spice and heat.",
      "warnings": "Very spicy. Avoid contact with eyes. Wash hands thoroughly after handling.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 4.4,
      "reviewCount": 6,
      "isDemo": true,
      "featured": false,
      "deal": false,
      "newArrival": false
    },
    {
      "id": "p010",
      "slug": "sudantha-herbal-toothpaste",
      "name": "Sudantha Herbal Toothpaste",
      "brand": "Link Natural",
      "category": "Beauty & Personal Care",
      "price": 6.5,
      "compareAt": 7.5,
      "currency": "CAD",
      "size": "120g",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-010",
      "images": [
        "assets/images/products/sudantha-1.svg"
      ],
      "shortDescription": "A unique ayurvedic toothpaste formulated with 9 herbal extracts for complete oral care and fresh breath.",
      "ingredients": "Bakul, Cinnamon, Cloves, Katupila, Mayaphal, Black Pepper, Gotukola, Mustard, Sunthi.",
      "directions": "Brush thoroughly at least twice a day, or as recommended by a dentist.",
      "warnings": "Children under 6 years should use a pea-sized amount under adult supervision.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 4.8,
      "reviewCount": 24,
      "isDemo": true,
      "featured": false,
      "deal": true,
      "newArrival": false
    },
    {
      "id": "p011",
      "slug": "gotukola-powder",
      "name": "Gotukola (Centella) Powder",
      "brand": "Mangalapathy",
      "category": "Ayurveda & Wellness",
      "price": 11.99,
      "compareAt": null,
      "currency": "CAD",
      "size": "100g",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-011",
      "images": [
        "assets/images/products/gotukola-1.svg"
      ],
      "shortDescription": "Pure Gotukola powder sourced from clean farms. Used traditionally in wellness teas and face/hair care preparations.",
      "ingredients": "100% Dehydrated Gotukola (Centella Asiatica) Leaves.",
      "directions": "Infuse 1/2 teaspoon in hot water for tea, or mix into hair masks/face masks.",
      "warnings": "Consult a physician before consumption if you have existing health conditions.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": null,
      "reviewCount": 0,
      "isDemo": true,
      "featured": false,
      "deal": false,
      "newArrival": true
    },
    {
      "id": "p012",
      "slug": "gotukola-hair-oil",
      "name": "Gotukola Herbal Hair Oil",
      "brand": "Link Natural",
      "category": "Beauty & Personal Care",
      "price": 18.0,
      "compareAt": null,
      "currency": "CAD",
      "size": "200ml",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-012",
      "images": [
        "assets/images/products/hair-oil-1.svg"
      ],
      "shortDescription": "An enriching hair treatment oil made with Gotukola extracts and natural sesame oil base. Traditional care.",
      "ingredients": "Gotukola Extract, Sesame Oil, Coconut Oil, Vetiver, Amla.",
      "directions": "Apply onto scalp and massage gently. Leave for 30-60 minutes before washing, or use overnight.",
      "warnings": "For external use only. Discontinue if redness or itching occurs.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 4.7,
      "reviewCount": 11,
      "isDemo": true,
      "featured": false,
      "deal": false,
      "newArrival": false
    },
    {
      "id": "p013",
      "slug": "ashwagandha-powder",
      "name": "Organic Ashwagandha Powder",
      "brand": "Mangalapathy",
      "category": "Ayurveda & Wellness",
      "price": 15.99,
      "compareAt": 19.5,
      "currency": "CAD",
      "size": "150g",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-013",
      "images": [
        "assets/images/products/ashwagandha-1.svg"
      ],
      "shortDescription": "Pure ashwagandha root powder. Sourced and processed carefully to preserve active constituents.",
      "ingredients": "100% Organic Ashwagandha (Withania Somnifera) Root Powder.",
      "directions": "Take 1/2 teaspoon daily mixed with warm water, milk, or honey, preferably at night.",
      "warnings": "Do not use if pregnant. Consult your doctor if on medications.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 4.3,
      "reviewCount": 4,
      "isDemo": true,
      "featured": false,
      "deal": true,
      "newArrival": false
    },
    {
      "id": "p014",
      "slug": "kurakkan-flour",
      "name": "Kurakkan (Finger Millet) Flour",
      "brand": "Wijaya",
      "category": "Grocery",
      "price": 5.25,
      "compareAt": null,
      "currency": "CAD",
      "size": "500g",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-014",
      "images": [
        "assets/images/products/kurakkan-1.svg"
      ],
      "shortDescription": "Traditional whole-grain millet flour. Gluten-free, highly nutritious, and widely used for Rotti and Pittu.",
      "ingredients": "100% Ground Finger Millet (Kurakkan).",
      "directions": "Mix with rice flour or use independently to prepare traditional Sri Lankan Kurakkan Pittu, Rotti, or porridge.",
      "warnings": "Store in a cool, dry place.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 4.6,
      "reviewCount": 5,
      "isDemo": true,
      "featured": false,
      "deal": false,
      "newArrival": false
    },
    {
      "id": "p015",
      "slug": "sri-lankan-love-cake",
      "name": "Sri Lankan Love Cake",
      "brand": "RujeeMart Bakery",
      "category": "Cakes & Bakery",
      "price": 19.99,
      "compareAt": 24.0,
      "currency": "CAD",
      "size": "500g",
      "stockStatus": "low_stock",
      "sku": "RM-DEMO-015",
      "images": [
        "assets/images/products/love-cake-1.svg"
      ],
      "shortDescription": "An exquisite cake loaded with semolina, honey, rosewater, spices, and cashew nuts. Rich and aromatic.",
      "ingredients": "Sugar, Cashew Nuts, Eggs, Honey, Semolina, Butter, Rosewater, Nutmeg, Cardamom, Cinnamon.",
      "directions": "Serve at room temperature. Perfect for celebrations and holiday treats.",
      "warnings": "Contains cashew nuts, wheat, eggs, and milk. Not suitable for allergen-sensitive individuals.",
      "origin": "Canada",
      "returnEligible": false,
      "rating": 4.9,
      "reviewCount": 16,
      "isDemo": true,
      "featured": true,
      "deal": true,
      "newArrival": true
    },
    {
      "id": "p016",
      "slug": "black-pepper-ground",
      "name": "Ground Black Pepper",
      "brand": "Wijaya",
      "category": "Spices & Cooking",
      "price": 3.99,
      "compareAt": null,
      "currency": "CAD",
      "size": "100g",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-016",
      "images": [
        "assets/images/products/pepper-1.svg"
      ],
      "shortDescription": "Freshly ground premium Ceylon black pepper, known for its strong heat and deep pungent aroma.",
      "ingredients": "100% Pure Ceylon Black Pepper.",
      "directions": "Sprinkle over curries, salads, eggs, or meats during cooking or serving.",
      "warnings": "Keep in a cool, dry place.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 4.7,
      "reviewCount": 9,
      "isDemo": true,
      "featured": false,
      "deal": false,
      "newArrival": false
    },
    {
      "id": "p017",
      "slug": "karapincha-capsules",
      "name": "Karapincha (Curry Leaves) Capsules",
      "brand": "Link Natural",
      "category": "Ayurveda & Wellness",
      "price": 22.0,
      "compareAt": null,
      "currency": "CAD",
      "size": "60 Capsules",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-017",
      "images": [
        "assets/images/products/karapincha-1.svg"
      ],
      "shortDescription": "Curry leaves extract in a convenient capsule format, used traditionally for wellness.",
      "ingredients": "Curry Leaves (Murraya koenigii) powder and extract, vegetable capsule shell.",
      "directions": "Take 1-2 capsules twice daily after meals, or as directed by an ayurvedic practitioner.",
      "warnings": "Store in a cool dry place. Consult a doctor if you are pregnant or breastfeeding.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": null,
      "reviewCount": 0,
      "isDemo": true,
      "featured": false,
      "deal": false,
      "newArrival": false
    },
    {
      "id": "p018",
      "slug": "traditional-string-hopper-flour",
      "name": "String Hopper Red Flour",
      "brand": "Wijaya",
      "category": "Grocery",
      "price": 4.99,
      "compareAt": null,
      "currency": "CAD",
      "size": "1kg",
      "stockStatus": "in_stock",
      "sku": "RM-DEMO-018",
      "images": [
        "assets/images/products/hopper-flour-1.svg"
      ],
      "shortDescription": "Roasted red rice flour specifically milled for making thin, soft, and perfect traditional Sri Lankan string hoppers.",
      "ingredients": "100% Roasted Red Rice Flour.",
      "directions": "Mix with lukewarm water and a pinch of salt to form dough. Press through a string hopper mold and steam.",
      "warnings": "Keep in an airtight container to retain freshness.",
      "origin": "Sri Lanka",
      "returnEligible": true,
      "rating": 4.8,
      "reviewCount": 14,
      "isDemo": true,
      "featured": false,
      "deal": false,
      "newArrival": true
    }
  ],
  "recipes": [
    {
      "slug": "sri-lankan-dosa-breakfast",
      "name": "Sri Lankan Dosa Breakfast",
      "description": "A classic South Asian breakfast consisting of crispy fermented crepes, served with spicy dhal curry and fresh coconut sambol.",
      "prepTime": "20 mins",
      "cookTime": "15 mins",
      "servings": "4",
      "image": "assets/images/editorial/dosa.svg",
      "ingredients": [
        {
          "name": "Premium Red Rice Flour",
          "productId": "p018",
          "requiredAmount": "2 cups"
        },
        {
          "name": "Coconut Milk",
          "productId": "p006",
          "requiredAmount": "1 can (400ml)"
        },
        {
          "name": "Fennel Seeds",
          "productId": "p003",
          "requiredAmount": "1/2 tsp"
        },
        {
          "name": "Cinnamon Stick",
          "productId": "p007",
          "requiredAmount": "1 small piece"
        },
        {
          "name": "Water",
          "productId": null,
          "requiredAmount": "As needed"
        },
        {
          "name": "Salt",
          "productId": null,
          "requiredAmount": "To taste"
        }
      ],
      "steps": [
        "In a large bowl, whisk the red rice flour and salt together.",
        "Gradually add warm water and whisk until a thin crepe-like batter is achieved.",
        "Allow the batter to rest for at least 15 minutes.",
        "Heat a non-stick skillet or tawa over medium heat and lightly grease with coconut oil.",
        "Pour a ladle of batter onto the center and spread it outwards in a circular motion to make it thin and crispy.",
        "Cook for 2 minutes until the edges turn golden brown, then flip and cook for another minute.",
        "Serve warm with coconut sambol and dhal curry."
      ],
      "substitutions": "You can substitute Red Rice Flour with standard rice flour or Kurakkan flour for a different flavor profile.",
      "cautions": "Ensure the skillet is well heated before pouring the batter to prevent sticking.",
      "featured": true
    },
    {
      "slug": "ceylon-cinnamon-chicken-curry",
      "name": "Ceylon Cinnamon Chicken Curry",
      "description": "An aromatic Sri Lankan chicken curry enriched with roasted spices and sweet Alba Ceylon Cinnamon sticks.",
      "prepTime": "15 mins",
      "cookTime": "30 mins",
      "servings": "4",
      "image": "assets/images/editorial/chicken-curry.svg",
      "ingredients": [
        {
          "name": "Roasted Curry Powder",
          "productId": "p003",
          "requiredAmount": "2 tbsp"
        },
        {
          "name": "Pure Ceylon Cinnamon Sticks",
          "productId": "p007",
          "requiredAmount": "1 stick"
        },
        {
          "name": "Ground Red Chilli Powder",
          "productId": "p009",
          "requiredAmount": "1 tsp"
        },
        {
          "name": "Organic Coconut Milk",
          "productId": "p006",
          "requiredAmount": "1 can (400ml)"
        },
        {
          "name": "Chicken thighs, cubed",
          "productId": null,
          "requiredAmount": "500g"
        },
        {
          "name": "Onion, garlic, and ginger chopped",
          "productId": null,
          "requiredAmount": "As needed"
        }
      ],
      "steps": [
        "Marinate chicken with roasted curry powder, chilli powder, salt, and ginger-garlic paste for 20 minutes.",
        "Heat oil in a pan, add onions, garlic, and the Ceylon cinnamon stick. Saut\u00e9 until fragrant.",
        "Add marinated chicken and sear for 5 minutes until browned.",
        "Pour in coconut milk and simmer on low heat for 20-25 minutes until chicken is tender and gravy is thick.",
        "Adjust seasoning and serve hot with red basmati rice."
      ],
      "substitutions": "Can be made with potatoes or tofu for a vegan alternative.",
      "cautions": "Do not boil coconut milk on high heat as it may curdle.",
      "featured": false
    }
  ]
};
