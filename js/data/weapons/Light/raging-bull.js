window.WEAPON_RAGING_BULL = [

  {
    name: "Raging Bull",
    category: "Light",
    description: "A semi-automatic pistol.",
    reBuyPrice: 2500,
    sellPrice: 750,
    contractPrice: 100000,
    requirement: "Military LVL 20",
    stats: {
      ammo: "6/60",
      ammoPrice: "$90 for 6",
      damage: "Head-50/Torso-35/Limbs-25",
      firerate: 142,
      reload: 4.7,
      accuracy: "±0.70m @ 25m"
    },

    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];