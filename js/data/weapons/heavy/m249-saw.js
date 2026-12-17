window.WEAPON_M249_SAW = [
  {
    name: "M249 SAW",
    category: "Heavy",
    description: "Overall a faster variant of the M60",
    requirement: "Military LVL 40",
    price: { buy: 5000000, reBuy: 10000, sell: 3000 },
    stats: { ammo: "100/800", ammoPrice: "$1000 for 100", damage: "Head-15/Torso-11/Limbs-9", firerate: 895, reload: 5, accuracy: "±4.40m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];
