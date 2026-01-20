// Product Data for Sneaker Brand
const products = {
    bestsellers: [
        {
            id: 1,
            name: "Cloud Runner Pro",
            category: "Men's Running Shoes",
            price: 135,
            originalPrice: null,
            badge: "Bestseller",
            image: "images/sneaker_black.png",
            colors: [
                { name: "Midnight Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" },
                { name: "Arctic White", hex: "#f5f5f0", shoeColor: "linear-gradient(135deg, #e0e0e0 0%, #f5f5f0 100%)", image: "images/sneaker_white.png" },
                { name: "Storm Grey", hex: "#9e9e9e", shoeColor: "linear-gradient(135deg, #8e8e8e 0%, #a0a0a0 100%)", image: "images/sneaker_grey.png" }
            ],
            description: "Our most popular running shoe with premium cushioning and breathable mesh upper.",
            gender: "mens"
        },
        {
            id: 2,
            name: "Wool Runner NZ",
            category: "Men's Everyday Shoes",
            price: 120,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_grey.png",
            colors: [
                { name: "Natural Grey", hex: "#9e9e9e", shoeColor: "linear-gradient(135deg, #8e8e8e 0%, #a0a0a0 100%)", image: "images/sneaker_grey.png" },
                { name: "Dark Camel", hex: "#8d6e63", shoeColor: "linear-gradient(135deg, #8d6e63 0%, #a1887f 100%)", image: "images/sneaker_beige.png" },
                { name: "Navy Night", hex: "#1a237e", shoeColor: "linear-gradient(135deg, #1a237e 0%, #283593 100%)", image: "images/sneaker_blue.png" }
            ],
            description: "Cozy merino wool sneakers designed for everyday comfort and style.",
            gender: "mens"
        },
        {
            id: 3,
            name: "Tree Runner",
            category: "Women's Sneakers",
            price: 110,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_white.png",
            colors: [
                { name: "Kaikoura White", hex: "#fafafa", shoeColor: "linear-gradient(135deg, #e8e8e8 0%, #fafafa 100%)", image: "images/sneaker_white.png" },
                { name: "Blush Pink", hex: "#f8bbd0", shoeColor: "linear-gradient(135deg, #f48fb1 0%, #f8bbd0 100%)", image: "images/sneaker_pink.png" },
                { name: "Stone Grey", hex: "#9e9e9e", shoeColor: "linear-gradient(135deg, #8e8e8e 0%, #a0a0a0 100%)", image: "images/sneaker_grey.png" }
            ],
            description: "Light as air with breathable eucalyptus tree fiber upper.",
            gender: "womens"
        },
        {
            id: 4,
            name: "Wool Cruiser",
            category: "Women's Casual Shoes",
            price: 125,
            originalPrice: 150,
            badge: "Sale",
            image: "images/sneaker_black.png",
            colors: [
                { name: "Natural Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" },
                { name: "Cream", hex: "#fff8e1", shoeColor: "linear-gradient(135deg, #ffe082 0%, #fff8e1 100%)", image: "images/sneaker_beige.png" }
            ],
            description: "Relaxed, slip-on style with our signature merino wool comfort.",
            gender: "womens"
        },
        {
            id: 5,
            name: "Tree Glider",
            category: "Women's Athletic Shoes",
            price: 145,
            originalPrice: null,
            badge: "New",
            image: "images/sneaker_pink.png",
            colors: [
                { name: "Misty Rose", hex: "#ffe4e1", shoeColor: "linear-gradient(135deg, #f8bbd0 0%, #ffe4e1 100%)", image: "images/sneaker_pink.png" },
                { name: "Vapor Grey", hex: "#cfd8dc", shoeColor: "linear-gradient(135deg, #b0bec5 0%, #cfd8dc 100%)", image: "images/sneaker_grey.png" },
                { name: "Deep Navy", hex: "#0d47a1", shoeColor: "linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)", image: "images/sneaker_blue.png" }
            ],
            description: "Performance meets sustainability in our latest athletic shoe.",
            gender: "womens"
        },
        {
            id: 6,
            name: "Trail Runner SWT",
            category: "Men's Trail Shoes",
            price: 155,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_black.png",
            colors: [
                { name: "Trail Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" },
                { name: "Storm Grey", hex: "#455a64", shoeColor: "linear-gradient(135deg, #37474f 0%, #455a64 100%)", image: "images/sneaker_grey.png" }
            ],
            description: "Built for the outdoors with rugged traction.",
            gender: "mens"
        },
        {
            id: 7,
            name: "Wool Runner Mizzle",
            category: "Women's All-Weather",
            price: 135,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_black.png",
            colors: [
                { name: "Natural Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" },
                { name: "Stormy Blue", hex: "#546e7a", shoeColor: "linear-gradient(135deg, #455a64 0%, #546e7a 100%)", image: "images/sneaker_blue.png" }
            ],
            description: "Water-repellent wool for rainy day adventures.",
            gender: "womens"
        },
        {
            id: 8,
            name: "Wool Lounger",
            category: "Men's Slip-Ons",
            price: 105,
            originalPrice: 125,
            badge: "Sale",
            image: "images/sneaker_grey.png",
            colors: [
                { name: "Natural Grey", hex: "#9e9e9e", shoeColor: "linear-gradient(135deg, #8e8e8e 0%, #a0a0a0 100%)", image: "images/sneaker_grey.png" },
                { name: "Sage Tan", hex: "#aed581", shoeColor: "linear-gradient(135deg, #9ccc65 0%, #aed581 100%)", image: "images/sneaker_beige.png" }
            ],
            description: "Easy slip-on style with cushioned merino wool comfort.",
            gender: "mens"
        }
    ],
    newArrivals: [
        {
            id: 9,
            name: "Varsity Cruiser",
            category: "Men's Retro Sneakers",
            price: 130,
            originalPrice: null,
            badge: "New",
            image: "images/sneaker_blue.png",
            colors: [
                { name: "Varsity Navy", hex: "#1a237e", shoeColor: "linear-gradient(135deg, #1a237e 0%, #303f9f 100%)", image: "images/sneaker_blue.png" },
                { name: "Classic White", hex: "#fafafa", shoeColor: "linear-gradient(135deg, #e8e8e8 0%, #fafafa 100%)", image: "images/sneaker_white.png" },
                { name: "Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" }
            ],
            description: "Old school vibes meet new school comfort in our retro-inspired sneaker.",
            gender: "mens"
        },
        {
            id: 10,
            name: "Varsity Strap",
            category: "Women's Retro Sneakers",
            price: 135,
            originalPrice: null,
            badge: "New",
            image: "images/sneaker_white.png",
            colors: [
                { name: "Vintage White", hex: "#fffde7", shoeColor: "linear-gradient(135deg, #fff9c4 0%, #fffde7 100%)", image: "images/sneaker_white.png" },
                { name: "Pink Punch", hex: "#ec407a", shoeColor: "linear-gradient(135deg, #e91e63 0%, #ec407a 100%)", image: "images/sneaker_pink.png" }
            ],
            description: "Classic velcro strap design with modern sustainable materials.",
            gender: "womens"
        },
        {
            id: 11,
            name: "Breezer Mary Jane",
            category: "Women's Casual Flats",
            price: 115,
            originalPrice: null,
            badge: "New",
            image: "images/sneaker_black.png",
            colors: [
                { name: "Natural Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" },
                { name: "Classic Tan", hex: "#d7ccc8", shoeColor: "linear-gradient(135deg, #bcaaa4 0%, #d7ccc8 100%)", image: "images/sneaker_beige.png" }
            ],
            description: "Effortless style meets breathable tree fiber comfort.",
            gender: "womens"
        },
        {
            id: 12,
            name: "Tree Runner NZ",
            category: "Men's Limited Edition",
            price: 125,
            originalPrice: null,
            badge: "New",
            image: "images/sneaker_grey.png",
            colors: [
                { name: "Fern Grey", hex: "#607d8b", shoeColor: "linear-gradient(135deg, #546e7a 0%, #607d8b 100%)", image: "images/sneaker_grey.png" },
                { name: "Slate Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" }
            ],
            description: "New Zealand-inspired design with enhanced cushioning.",
            gender: "mens"
        },
        {
            id: 13,
            name: "Wool Piper Go",
            category: "Men's Travel Shoes",
            price: 140,
            originalPrice: null,
            badge: "New",
            image: "images/sneaker_black.png",
            colors: [
                { name: "Jet Black", hex: "#212121", shoeColor: "linear-gradient(135deg, #212121 0%, #424242 100%)", image: "images/sneaker_black.png" },
                { name: "Light Grey", hex: "#bdbdbd", shoeColor: "linear-gradient(135deg, #9e9e9e 0%, #bdbdbd 100%)", image: "images/sneaker_grey.png" }
            ],
            description: "Ultra-packable travel shoes that fold flat.",
            gender: "mens"
        },
        {
            id: 14,
            name: "Tree Breeze",
            category: "Women's Summer Shoes",
            price: 100,
            originalPrice: null,
            badge: "New",
            image: "images/sneaker_pink.png",
            colors: [
                { name: "Blush Pink", hex: "#f8bbd0", shoeColor: "linear-gradient(135deg, #f48fb1 0%, #f8bbd0 100%)", image: "images/sneaker_pink.png" },
                { name: "Sky White", hex: "#e3f2fd", shoeColor: "linear-gradient(135deg, #bbdefb 0%, #e3f2fd 100%)", image: "images/sneaker_white.png" },
                { name: "Beige", hex: "#d7ccc8", shoeColor: "linear-gradient(135deg, #bcaaa4 0%, #d7ccc8 100%)", image: "images/sneaker_beige.png" }
            ],
            description: "Maximum breathability for warm weather comfort.",
            gender: "womens"
        },
        {
            id: 15,
            name: "Wool Dasher 2",
            category: "Men's Running Shoes",
            price: 145,
            originalPrice: null,
            badge: "New",
            image: "images/sneaker_black.png",
            colors: [
                { name: "Natural Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" },
                { name: "Heather Grey", hex: "#78909c", shoeColor: "linear-gradient(135deg, #607d8b 0%, #78909c 100%)", image: "images/sneaker_grey.png" }
            ],
            description: "Performance running meets merino wool comfort.",
            gender: "mens"
        },
        {
            id: 16,
            name: "Tree Loafer",
            category: "Women's Slip-Ons",
            price: 115,
            originalPrice: null,
            badge: "New",
            image: "images/sneaker_beige.png",
            colors: [
                { name: "Cognac", hex: "#8d6e63", shoeColor: "linear-gradient(135deg, #6d4c41 0%, #8d6e63 100%)", image: "images/sneaker_beige.png" },
                { name: "Midnight", hex: "#263238", shoeColor: "linear-gradient(135deg, #1c313a 0%, #263238 100%)", image: "images/sneaker_black.png" }
            ],
            description: "Elevated slip-on style for work and weekend.",
            gender: "womens"
        }
    ],
    mens: [
        {
            id: 17,
            name: "Wool Runner",
            category: "Men's Everyday Shoes",
            price: 110,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_grey.png",
            colors: [
                { name: "Natural Grey", hex: "#9e9e9e", shoeColor: "linear-gradient(135deg, #8e8e8e 0%, #a0a0a0 100%)", image: "images/sneaker_grey.png" },
                { name: "Natural Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" }
            ],
            description: "The original comfortable wool shoe that started it all.",
            gender: "mens"
        },
        {
            id: 18,
            name: "Tree Pipers",
            category: "Men's High Tops",
            price: 125,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_black.png",
            colors: [
                { name: "Charcoal", hex: "#424242", shoeColor: "linear-gradient(135deg, #303030 0%, #424242 100%)", image: "images/sneaker_black.png" },
                { name: "Navy", hex: "#1a237e", shoeColor: "linear-gradient(135deg, #1a237e 0%, #283593 100%)", image: "images/sneaker_blue.png" }
            ],
            description: "High-top silhouette with tree fiber breathability.",
            gender: "mens"
        },
        {
            id: 19,
            name: "Wool Runner Mizzle",
            category: "Men's All-Weather",
            price: 135,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_black.png",
            colors: [
                { name: "Black", hex: "#212121", shoeColor: "linear-gradient(135deg, #1a1a1a 0%, #2c2c2c 100%)", image: "images/sneaker_black.png" },
                { name: "Olive Grey", hex: "#689f38", shoeColor: "linear-gradient(135deg, #558b2f 0%, #689f38 100%)", image: "images/sneaker_grey.png" }
            ],
            description: "Water-resistant comfort for any weather.",
            gender: "mens"
        },
        {
            id: 20,
            name: "Tree Skippers",
            category: "Men's Slip-Ons",
            price: 100,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_white.png",
            colors: [
                { name: "Natural White", hex: "#fafafa", shoeColor: "linear-gradient(135deg, #e8e8e8 0%, #fafafa 100%)", image: "images/sneaker_white.png" },
                { name: "Natural Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" }
            ],
            description: "Easy-on, easy-off style for casual days.",
            gender: "mens"
        }
    ],
    womens: [
        {
            id: 21,
            name: "Wool Runner",
            category: "Women's Everyday Shoes",
            price: 110,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_grey.png",
            colors: [
                { name: "Natural Grey", hex: "#bdbdbd", shoeColor: "linear-gradient(135deg, #9e9e9e 0%, #bdbdbd 100%)", image: "images/sneaker_grey.png" },
                { name: "Blush", hex: "#f8bbd0", shoeColor: "linear-gradient(135deg, #f48fb1 0%, #f8bbd0 100%)", image: "images/sneaker_pink.png" }
            ],
            description: "Cozy merino wool for everyday adventures.",
            gender: "womens"
        },
        {
            id: 22,
            name: "Tree Flyer",
            category: "Women's Running Shoes",
            price: 160,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_blue.png",
            colors: [
                { name: "Ocean Blue", hex: "#1976d2", shoeColor: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)", image: "images/sneaker_blue.png" },
                { name: "Rose Pink", hex: "#f8bbd0", shoeColor: "linear-gradient(135deg, #f48fb1 0%, #f8bbd0 100%)", image: "images/sneaker_pink.png" }
            ],
            description: "Maximum performance with carbon-negative materials.",
            gender: "womens"
        },
        {
            id: 23,
            name: "Wool Pipers",
            category: "Women's High Tops",
            price: 125,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_black.png",
            colors: [
                { name: "Natural Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" },
                { name: "Winter White", hex: "#eceff1", shoeColor: "linear-gradient(135deg, #cfd8dc 0%, #eceff1 100%)", image: "images/sneaker_white.png" }
            ],
            description: "Warm wool high-tops for cooler days.",
            gender: "womens"
        },
        {
            id: 24,
            name: "Tree Lounger",
            category: "Women's Slip-Ons",
            price: 105,
            originalPrice: null,
            badge: null,
            image: "images/sneaker_beige.png",
            colors: [
                { name: "Sage Tan", hex: "#aed581", shoeColor: "linear-gradient(135deg, #9ccc65 0%, #aed581 100%)", image: "images/sneaker_beige.png" },
                { name: "Natural Black", hex: "#2c2c2c", shoeColor: "linear-gradient(135deg, #2c2c2c 0%, #404040 100%)", image: "images/sneaker_black.png" }
            ],
            description: "Breathable slip-on comfort for any occasion.",
            gender: "womens"
        }
    ]
};
