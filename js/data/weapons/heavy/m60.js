window.WEAPON_M60 = [
  {
    name: "M60",
    category: "Heavy",
    description: "High-capacity Heavy LMG with 100-round magazines and a 5-second reload.",
    price: { buy: 6400000, reBuy: 10000, sell: 3000 },
    stats: { ammo: "100/800", ammoPrice: "$1000 for 100", damage: "Head-15/Torso-11/Limbs-9", firerate: 750, reload: 5, accuracy: "±5.30m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }, { name: "Rifle Scope", price: 1250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "M60 Bipod", price: 5000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];
