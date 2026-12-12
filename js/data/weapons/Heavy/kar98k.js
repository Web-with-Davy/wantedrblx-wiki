window.WEAPON_KAR98K = [

  {
    name: "Kar98k",
    category: "Heavy",
    description: "A very powerful sniper, but it lacks speed",
    reBuyPrice: 3000,
    sellPrice: 900,
    contractPrice: 350000,
    requirement: "Military LVL 30",
    stats: {
      ammo: "5/40",
      ammoPrice: "$250 for 5",
      damage: "Head-150/Torso-65/Limbs-50",
      firerate: 30,
      reload: 0.9,
      accuracy: "±0.40m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 },
        { name: "Riflescope", price: 1250000},
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];
