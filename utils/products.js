// Catalogue de la boutique : source unique des prix.
// Utilisé par la page /boutique (affichage) ET par /api/create-checkout-session
// (calcul du prix réel côté serveur — on ne fait jamais confiance au prix envoyé par le navigateur).

export const SIZES = ["6-8 ans", "8-10 ans", "10-12 ans", "S", "M", "L", "XL", "XXL", "3XL"]
export const DEFAULT_COLORS = ["Blanc", "Noir"]
export const SURCHARGE_3XL = 6

export const products = [
  // T-shirts coton
  { id: 1, name: "T-shirt coton logo coeur", price: 14, images: [
      "/images/img boutique/t-shirt coton/devant t-shirt logo coeur blanc.png?v=2",
      "/images/img boutique/t-shirt coton/dos t-shirt logo coeur blanc.png?v=2",
    ], colors: ["Blanc","Noir"], imagesByColor: {
      Blanc: [
        "/images/img boutique/t-shirt coton/devant t-shirt logo coeur blanc.png?v=2",
        "/images/img boutique/t-shirt coton/dos t-shirt logo coeur blanc.png?v=2",
      ],
      Noir: [
        "/images/img boutique/t-shirt coton/devant t-shirt logo coeur noir.png?v=2",
        "/images/img boutique/t-shirt coton/dos t-shirt logo coeur noir.png?v=2",
      ]
    }, category: "tshirt-coton" },
  { id: 2, name: "T-shirt coton logo dos", price: 18, images: [
      "/images/img boutique/t-shirt coton/devant t-shirt logo dos blanc.png?v=2",
      "/images/img boutique/t-shirt coton/dos t-shirt logo dos blanc.png?v=2",
    ], colors: ["Blanc","Noir"], imagesByColor: {
      Blanc: [
        "/images/img boutique/t-shirt coton/devant t-shirt logo dos blanc.png?v=2",
        "/images/img boutique/t-shirt coton/dos t-shirt logo dos blanc.png?v=2",
      ],
      Noir: [
        "/images/img boutique/t-shirt coton/devant t-shirt logo dos noir.png?v=2",
        "/images/img boutique/t-shirt coton/dos t-shirt logo dos noir.png?v=2",
      ]
    }, category: "tshirt-coton" },

  // T-shirts sport
  { id: 3, name: "T-shirt sport logo coeur", price: 15, images: [
      "/images/img boutique/t-shirt sport/devant t-shirt logo coeur blanc.png?v=2",
      "/images/img boutique/t-shirt sport/dos t-shirt logo coeur blanc.png?v=2",
    ], colors: ["Blanc","Noir"], imagesByColor: {
      Blanc: [
        "/images/img boutique/t-shirt sport/devant t-shirt logo coeur blanc.png?v=2",
        "/images/img boutique/t-shirt sport/dos t-shirt logo coeur blanc.png?v=2",
      ],
      Noir: [
        "/images/img boutique/t-shirt sport/devant t-shirt logo coeur noir.png?v=2",
        "/images/img boutique/t-shirt sport/dos t-shirt logo coeur noir.png?v=2",
      ]
    }, category: "tshirt-sport" },
  { id: 4, name: "T-shirt sport logo dos", price: 19, images: [
      "/images/img boutique/t-shirt sport/devant t-shirt logo dos blanc.png?v=2",
      "/images/img boutique/t-shirt sport/dos t-shirt logo dos blanc.png?v=2",
    ], colors: ["Blanc","Noir"], imagesByColor: {
      Blanc: [
        "/images/img boutique/t-shirt sport/devant t-shirt logo dos blanc.png?v=2",
        "/images/img boutique/t-shirt sport/dos t-shirt logo dos blanc.png?v=2",
      ],
      Noir: [
        "/images/img boutique/t-shirt sport/devant t-shirt logo dos noir.png?v=2",
        "/images/img boutique/t-shirt sport/dos t-shirt logo dos noir.png?v=2",
      ]
    }, category: "tshirt-sport" },

  // Sweats à capuche
  { id: 5, name: "Sweat à capuche logo coeur", price: 32, images: [
      "/images/img boutique/sweat a capuche/devant sweat a capuche logo coeur.png?v=2",
      "/images/img boutique/sweat a capuche/dos sweat a capuche logo coeur.png?v=2",
  // Sweats à capuche
    ], category: "sweat-capuche" },
  { id: 6, name: "Sweat à capuche logo dos", price: 36, images: [
      "/images/img boutique/sweat a capuche/devant sweat a capuche logo dos.png?v=2",
      "/images/img boutique/sweat a capuche/dos sweat a capuche logo dos.png?v=2",
    ], category: "sweat-capuche" },
  { id: 7, name: "Sweat zippé logo coeur", price: 38, images: [
      "/images/img boutique/sweat zippé/devant sweat zippé logo coeur blanc.png?v=2",
      "/images/img boutique/sweat zippé/dos sweat zippé logo coeur blanc.png?v=2",
    ], colors: ["Blanc","Noir"], imagesByColor: {
      Blanc: [
        "/images/img boutique/sweat zippé/devant sweat zippé logo coeur blanc.png?v=2",
        "/images/img boutique/sweat zippé/dos sweat zippé logo coeur blanc.png?v=2",
      ],
      Noir: [
        "/images/img boutique/sweat zippé/devant sweat zippé logo coeur noir.png?v=2",
        "/images/img boutique/sweat zippé/dos sweat zippé logo coeur noir.png?v=2",
      ]
    }, category: "sweat-capuche" },
  { id: 8, name: "Sweat zippé logo dos", price: 38, images: [
      "/images/img boutique/sweat zippé/devant sweat zippé logo dos blanc.png?v=2",
      "/images/img boutique/sweat zippé/dos sweat zippé logo dos blanc.png?v=2",
    ], colors: ["Blanc","Noir"], imagesByColor: {
      Blanc: [
        "/images/img boutique/sweat zippé/devant sweat zippé logo dos blanc.png?v=2",
        "/images/img boutique/sweat zippé/dos sweat zippé logo dos blanc.png?v=2",
      ],
      Noir: [
        "/images/img boutique/sweat zippé/devant sweat zippé logo dos noir.png?v=2",
        "/images/img boutique/sweat zippé/dos sweat zippé logo dos noir.png?v=2",
      ]
    }, category: "sweat-capuche" },

  // Jogging
  { id: 9, name: "Jogging", price: 36, images: [
      "/images/img boutique/jogging/jogging noir.png?v=2",
    ], category: "jogging" },

  // Débardeurs coton
  { id: 10, name: "Débardeur coton logo coeur", price: 14, images: [
      "/images/img boutique/debardeur logo coeur/devant debardeur logo coueur blanc.png?v=2",
      "/images/img boutique/debardeur logo coeur/dos debardeur logo coueur blanc.png?v=2",
    ], colors: ["Blanc","Noir"], imagesByColor: {
      Blanc: [
        "/images/img boutique/debardeur logo coeur/devant debardeur logo coueur blanc.png?v=2",
        "/images/img boutique/debardeur logo coeur/dos debardeur logo coueur blanc.png?v=2",
      ],
      Noir: [
        "/images/img boutique/debardeur logo coeur/devant debardeur logo coueur noir.png?v=2",
        "/images/img boutique/debardeur logo coeur/dos debardeur logo coueur noir.png?v=2",
      ]
    }, category: "debardeur-coton" },
  { id: 11, name: "Débardeur coton logo dos", price: 18, images: [
      "/images/img boutique/debardeur logo dos/devant debardeur logo dos blanc.png?v=2",
      "/images/img boutique/debardeur logo dos/dos debardeur logo dos blanc.png?v=2",
    ], colors: ["Blanc","Noir"], imagesByColor: {
      Blanc: [
        "/images/img boutique/debardeur logo dos/devant debardeur logo dos blanc.png?v=2",
        "/images/img boutique/debardeur logo dos/dos debardeur logo dos blanc.png?v=2",
      ],
      Noir: [
        "/images/img boutique/debardeur logo dos/devant debardeur logo dos noir.png?v=2",
        "/images/img boutique/debardeur logo dos/dos debardeur logo dos noir.png?v=2",
      ]
    }, category: "debardeur-coton" },

  // Débardeurs sport (utilisent les mêmes images que les débardeurs coton)
  { id: 12, name: "Débardeur sport logo coeur", price: 14, images: [
      "/images/img boutique/debardeur logo coeur/devant debardeur logo coueur blanc.png?v=2",
      "/images/img boutique/debardeur logo coeur/dos debardeur logo coueur blanc.png?v=2",
    ], colors: ["Blanc","Noir"], imagesByColor: {
      Blanc: [
        "/images/img boutique/debardeur logo coeur/devant debardeur logo coueur blanc.png?v=2",
        "/images/img boutique/debardeur logo coeur/dos debardeur logo coueur blanc.png?v=2",
      ],
      Noir: [
        "/images/img boutique/debardeur logo coeur/devant debardeur logo coueur noir.png?v=2",
        "/images/img boutique/debardeur logo coeur/dos debardeur logo coueur noir.png?v=2",
      ]
    }, category: "debardeur-sport" },
  { id: 13, name: "Débardeur sport logo dos", price: 18, images: [
      "/images/img boutique/debardeur logo dos/devant debardeur logo dos blanc.png?v=2",
      "/images/img boutique/debardeur logo dos/dos debardeur logo dos blanc.png?v=2",
    ], colors: ["Blanc","Noir"], imagesByColor: {
      Blanc: [
        "/images/img boutique/debardeur logo dos/devant debardeur logo dos blanc.png?v=2",
        "/images/img boutique/debardeur logo dos/dos debardeur logo dos blanc.png?v=2",
      ],
      Noir: [
        "/images/img boutique/debardeur logo dos/devant debardeur logo dos noir.png?v=2",
        "/images/img boutique/debardeur logo dos/dos debardeur logo dos noir.png?v=2",
      ]
    }, category: "debardeur-sport" },
];

export function getProduct(id) {
  return products.find((p) => p.id === Number(id))
}

export function getUnitPrice(product, size) {
  return size === "3XL" ? product.price + SURCHARGE_3XL : product.price
}
