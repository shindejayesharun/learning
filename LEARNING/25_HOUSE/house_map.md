{
  "project": {
    "name": "Maruti Mansion — Flat 302",
    "description": "2-BHK Layout with Balconies, Toilets, Utility & Kitchen (Vastu Shastra Optimized)",
    "location": "Baner, Pune",
    "unit": "m",
    "scale": 50,
    "gridSnap": true,
    "gridSize": 5,
    "wallThickness": 5,
    "theme": "dark"
  },
  "rooms": [
    {
      "id": "r1",
      "name": "Balcony north (Bed 1)",
      "kind": "balcony",
      "x": 145,
      "y": 365,
      "w": 150,
      "h": 50,
      "showDims": true,
      "color": "#bbdefb"
    },
    {
      "id": "r4",
      "name": "Master bedroom",
      "kind": "bedroom",
      "x": 140,
      "y": 410,
      "w": 158,
      "h": 153,
      "showDims": true,
      "color": "#ffe082"
    },
    {
      "id": "r5",
      "name": "Bedroom 2 / Store",
      "kind": "store",
      "x": 300,
      "y": 410,
      "w": 153,
      "h": 102,
      "showDims": true,
      "color": "#e1bee7"
    },
    {
      "id": "r6",
      "name": "Attached Toilet",
      "kind": "toilet",
      "x": 140,
      "y": 560,
      "w": 115,
      "h": 60,
      "showDims": true,
      "color": "#b2dfdb"
    },
    {
      "id": "r7",
      "name": "Utility",
      "kind": "utility",
      "x": 260,
      "y": 560,
      "w": 41,
      "h": 59,
      "showDims": true,
      "color": "#c5cae9"
    },
    {
      "id": "r8",
      "name": "Common Toilet",
      "kind": "toilet",
      "x": 350,
      "y": 510,
      "w": 102,
      "h": 68,
      "showDims": true,
      "color": "#b2dfdb"
    },
    {
      "id": "r9",
      "name": "Living / dining",
      "kind": "living",
      "x": 140,
      "y": 620,
      "w": 179,
      "h": 209,
      "showDims": true,
      "color": "#ffd59e"
    },
    {
      "id": "r10",
      "name": "Kitchen",
      "kind": "kitchen",
      "x": 320,
      "y": 580,
      "w": 130,
      "h": 184,
      "showDims": true,
      "color": "#ffb74d"
    },
    {
      "id": "r11",
      "name": "Dry balcony",
      "kind": "balcony",
      "x": 455,
      "y": 590,
      "w": 30,
      "h": 50,
      "showDims": true,
      "color": "#bbdefb"
    },
    {
      "id": "r_passage",
      "name": "Walking Area / Common Passage",
      "kind": "passage",
      "shape": "polygon",
      "points": [
        [
          300,
          512
        ],
        [
          350,
          512
        ],
        [
          350,
          580
        ],
        [
          320,
          580
        ],
        [
          320,
          620
        ],
        [
          300,
          620
        ]
      ],
      "x": 300,
      "y": 512,
      "w": 50,
      "h": 108,
      "showDims": true,
      "color": "#e2e8f0"
    }
  ],
  "doors": [
    {
      "id": "d1",
      "name": "Main Entrance Door",
      "roomId": "r9",
      "wall": "right",
      "offset": 180,
      "width": 45,
      "swing": "inward-right",
      "type": "single"
    },
    {
      "id": "d2",
      "name": "Master Bedroom Door",
      "roomId": "r4",
      "wall": "right",
      "offset": 111,
      "width": 42,
      "swing": "inward-right",
      "type": "single"
    },
    {
      "id": "d3",
      "name": "Bedroom 2 Door",
      "roomId": "r5",
      "wall": "bottom",
      "offset": 6,
      "width": 42,
      "swing": "inward-left",
      "type": "single"
    },
    {
      "id": "d4",
      "name": "Master Toilet Door",
      "roomId": "r6",
      "wall": "top",
      "offset": 80,
      "width": 35,
      "swing": "inward-right",
      "type": "single"
    },
    {
      "id": "d5",
      "name": "Common Toilet Door",
      "roomId": "r8",
      "wall": "left",
      "offset": 26,
      "width": 35,
      "swing": "inward-right",
      "type": "single"
    },
    {
      "id": "d6",
      "name": "Kitchen Opening",
      "roomId": "r10",
      "wall": "left",
      "offset": 40,
      "width": 45,
      "swing": "inward-left",
      "type": "opening"
    },
    {
      "id": "d7",
      "name": "Dry Balcony Door",
      "roomId": "r10",
      "wall": "right",
      "offset": 6,
      "width": 35,
      "swing": "inward-left",
      "type": "single"
    },
    {
      "id": "d_muxup4g7",
      "name": "SINGLE Door",
      "roomId": "r1",
      "wall": "bottom",
      "offset": 120,
      "width": 25,
      "swing": "inward-right",
      "type": "single"
    }
  ],
  "windows": [
    {
      "id": "w2",
      "name": "Bed 2 North Window",
      "roomId": "r5",
      "wall": "top",
      "offset": 10,
      "width": 29,
      "type": "standard"
    },
    {
      "id": "w3",
      "name": "Living West Window",
      "roomId": "r9",
      "wall": "left",
      "offset": 60,
      "width": 70,
      "type": "sliding"
    },
    {
      "id": "w5",
      "name": "Master Toilet Ventilator",
      "roomId": "r6",
      "wall": "left",
      "offset": 20,
      "width": 30,
      "type": "ventilator"
    },
    {
      "id": "w6",
      "name": "Common Toilet Ventilator",
      "roomId": "r8",
      "wall": "right",
      "offset": 40,
      "width": 30,
      "type": "ventilator"
    },
    {
      "id": "w7",
      "name": "Kitchen Window",
      "roomId": "r10",
      "wall": "right",
      "offset": 30,
      "width": 50,
      "type": "sliding"
    },
    {
      "id": "w_muxvo5l8",
      "name": "STANDARD Window",
      "roomId": "r5",
      "wall": "right",
      "offset": 70,
      "width": 20,
      "type": "standard"
    },
    {
      "id": "w_muxw3jr0",
      "name": "STANDARD Window",
      "roomId": "r4",
      "wall": "left",
      "offset": 49,
      "width": 41,
      "type": "standard"
    },
    {
      "id": "w_muxw5wbx",
      "name": "STANDARD Window",
      "roomId": "r4",
      "wall": "top",
      "offset": 66,
      "width": 20,
      "type": "standard"
    }
  ],
  "items": [
    {
      "id": "item_devara",
      "name": "Devara (Pooja Mandir)",
      "category": "pooja",
      "roomId": "r5",
      "x": 415,
      "y": 415,
      "w": 32,
      "h": 24,
      "color": "#f59e0b",
      "vastuZone": "North-East (Ishanya Kon)",
      "vastuCompliance": "Ideal / Most Auspicious",
      "facingDirection": "Devotee faces East while praying",
      "vastuRule": "North-East is the sacred abode of Ishana (Lord Shiva) & Jupiter. Ideal for Devghar. Keep elevated at chest height, light, and pristine. Never touch toilet walls."
    },
    {
      "id": "item_cabbad_master",
      "name": "Cabbad (Master Wardrobe & Safe)",
      "category": "storage",
      "roomId": "r4",
      "x": 145,
      "y": 515,
      "w": 75,
      "h": 38,
      "color": "#8b5cf6",
      "vastuZone": "South-West (Nairutya Kon)",
      "vastuCompliance": "Ideal / Most Auspicious",
      "facingDirection": "Doors open North or East",
      "vastuRule": "Heavy wardrobes and wealth/cash lockers should be on South or West walls in the South-West corner. Opening towards North invites Kubera's blessings of wealth and financial stability."
    },
    {
      "id": "item_cabbad_bed2",
      "name": "Cabbad (Bed 2 Wardrobe)",
      "category": "storage",
      "roomId": "r5",
      "x": 355,
      "y": 415,
      "w": 55,
      "h": 35,
      "color": "#8b5cf6",
      "vastuZone": "South / West of Room",
      "vastuCompliance": "Very Good",
      "facingDirection": "Doors open North",
      "vastuRule": "Placed against South wall, leaving the North-East zone of the room light, open, and airy."
    },
    {
      "id": "item_laptop_table",
      "name": "Laptop Table & Work Desk",
      "category": "work",
      "roomId": "r4",
      "x": 145,
      "y": 415,
      "w": 48,
      "h": 26,
      "color": "#06b6d4",
      "vastuZone": "North-East / North of Bedroom",
      "vastuCompliance": "Excellent",
      "facingDirection": "Person faces North while working",
      "vastuRule": "Facing North (Lord Kubera / intellect) or East (Surya / clarity & energy) while working enhances concentration, career growth, and sharp decision-making."
    },
    {
      "id": "item_tv_set",
      "name": "TV Set & Entertainment Console",
      "category": "entertainment",
      "roomId": "r9",
      "x": 275,
      "y": 645,
      "w": 20,
      "h": 65,
      "color": "#ec4899",
      "vastuZone": "East Wall of Living Hall (Purva)",
      "vastuCompliance": "Excellent",
      "facingDirection": "Viewers face East / North-East",
      "vastuRule": "Install TV on East or North wall of Living room. Viewers seated on the sofa face East, which promotes calm entertainment and positive family bonding."
    },
    {
      "id": "item_kitchen_rack",
      "name": "Kitchen Rack & Storage Shelves",
      "category": "kitchen",
      "roomId": "r10",
      "x": 325,
      "y": 635,
      "w": 28,
      "h": 65,
      "color": "#d97706",
      "vastuZone": "West & South Kitchen Walls",
      "vastuCompliance": "Ideal",
      "facingDirection": "West-grounded",
      "vastuRule": "Heavy utensil racks, overhead spice shelves, and storage cupboards belong on South and West walls of the kitchen. Keep North and East light."
    },
    {
      "id": "item_food_storage",
      "name": "Food Storage (Grains & Heavy Ration)",
      "category": "storage",
      "roomId": "r10",
      "x": 325,
      "y": 715,
      "w": 35,
      "h": 35,
      "color": "#10b981",
      "vastuZone": "South-West Corner of Kitchen (Nairutya)",
      "vastuCompliance": "Ideal / Most Auspicious",
      "facingDirection": "South-West Corner",
      "vastuRule": "Heavy food grain containers (wheat, rice, pulses, cooking oils) stored in South-West corner of kitchen prevents spoilage, ensures Annapurna's blessing, and maintains kitchen abundance."
    },
    {
      "id": "item_gas_stove",
      "name": "Cooking Gas Stove (Agni Sthan)",
      "category": "kitchen",
      "roomId": "r10",
      "x": 410,
      "y": 715,
      "w": 35,
      "h": 26,
      "color": "#ef4444",
      "vastuZone": "South-East Corner (Agneya Kon)",
      "vastuCompliance": "Ideal / Supreme Vastu Sthan",
      "facingDirection": "Cook faces East while preparing food",
      "vastuRule": "South-East is the Agni (Fire) zone ruled by Shukra (Venus). Cooking while facing East brings good health, energy, and happiness to the entire household."
    },
    {
      "id": "item_kitchen_sink",
      "name": "Kitchen Sink & RO Water Purifier",
      "category": "kitchen",
      "roomId": "r10",
      "x": 410,
      "y": 585,
      "w": 35,
      "h": 26,
      "color": "#0284c7",
      "vastuZone": "North-East of Kitchen (Jala Sthan)",
      "vastuCompliance": "Excellent",
      "facingDirection": "North / North-East",
      "vastuRule": "Water element (Jal) belongs in the North-East corner of the kitchen. Keep distance between Sink and Gas Stove (Fire & Water must never collide to prevent family friction)."
    },
    {
      "id": "item_dustbin_kitchen",
      "name": "Kitchen Dustbin (Covered)",
      "category": "disposal",
      "roomId": "r11",
      "x": 460,
      "y": 615,
      "w": 18,
      "h": 18,
      "color": "#64748b",
      "vastuZone": "Dry Balcony (Exterior Disposal)",
      "vastuCompliance": "Highly Recommended",
      "facingDirection": "Always covered with lid",
      "vastuRule": "Keep trash outside main cooking zone in Dry Balcony or under sink in an enclosed cabinet. NEVER place dustbins in North-East (blocks Lakshmi/prosperity) or in center Brahmastan."
    },
    {
      "id": "item_dustbin_utility",
      "name": "General Dustbin (Utility)",
      "category": "disposal",
      "roomId": "r7",
      "x": 265,
      "y": 565,
      "w": 16,
      "h": 16,
      "color": "#64748b",
      "vastuZone": "North-West / Disposal Zone (Vayavya)",
      "vastuCompliance": "Ideal Disposal Sthan",
      "facingDirection": "Enclosed",
      "vastuRule": "North-West (Vayavya) is the classic natural elimination & disposal zone in Vastu Shastra. Perfectly placed in Utility area."
    },
    {
      "id": "item_master_bed",
      "name": "Master Double Bed",
      "category": "furniture",
      "roomId": "r4",
      "x": 205,
      "y": 425,
      "w": 75,
      "h": 85,
      "color": "#f59e0b",
      "vastuZone": "South / South-West Headboard",
      "vastuCompliance": "Ideal / Most Auspicious",
      "facingDirection": "Head towards South, feet towards North",
      "vastuRule": "Sleeping with head towards South aligns the human body's magnetic field with the Earth, ensuring deep restorative sleep, vitality, and peace. Sleeping with head towards North is strictly prohibited."
    },
    {
      "id": "item_bed2",
      "name": "Bedroom 2 Bed",
      "category": "furniture",
      "roomId": "r5",
      "x": 305,
      "y": 435,
      "w": 48,
      "h": 72,
      "color": "#a855f7",
      "vastuZone": "South Headboard",
      "vastuCompliance": "Very Good",
      "facingDirection": "Head towards South or East",
      "vastuRule": "Head towards South or East (for students/children, East head position improves memory and concentration)."
    },
    {
      "id": "item_living_sofa",
      "name": "Living Sofa Set",
      "category": "furniture",
      "roomId": "r9",
      "x": 148,
      "y": 645,
      "w": 45,
      "h": 85,
      "color": "#0ea5e9",
      "vastuZone": "West & South Walls of Living Hall",
      "vastuCompliance": "Ideal",
      "facingDirection": "Sitting facing East or North",
      "vastuRule": "Heavy seating should rest against South and West walls. Guests and family seated facing East or North experience warmth, cordial relations, and positive mental ease."
    },
    {
      "id": "item_dining_table",
      "name": "Dining Table (4-Seater)",
      "category": "furniture",
      "roomId": "r9",
      "x": 230,
      "y": 760,
      "w": 55,
      "h": 45,
      "color": "#14b8a6",
      "vastuZone": "West / North-West of Dining Hall",
      "vastuCompliance": "Excellent",
      "facingDirection": "Head of family faces East while eating",
      "vastuRule": "Dining in West or North-West zone is highly beneficial for digestive health. Family members facing East while having meals absorbs positive solar vitality."
    }
  ],
  "vastuZones": {
    "ishanya": {
      "name": "Ishanya (North-East)",
      "element": "Jal (Water)",
      "lord": "Lord Shiva & Jupiter (Guru)",
      "qualities": "Spiritual enlightenment, purity, health, wealth accumulation",
      "bestFor": [
        "Devara (Pooja Mandir)",
        "Meditation",
        "Drinking water / RO purifier",
        "Open light space"
      ],
      "strictlyProhibited": [
        "Heavy cupboards",
        "Toilets",
        "Kitchen stove",
        "Dustbins"
      ]
    },
    "agneya": {
      "name": "Agneya (South-East)",
      "element": "Agni (Fire)",
      "lord": "Agni Dev & Venus (Shukra)",
      "qualities": "Vitality, cooking energy, passion, good digestion",
      "bestFor": [
        "Kitchen stove / Gas hob (face East)",
        "Electrical panels / microwave",
        "Geyser"
      ],
      "strictlyProhibited": [
        "Water sinks right next to stove",
        "Bedroom for master",
        "Pooja mandir"
      ]
    },
    "nairutya": {
      "name": "Nairutya (South-West)",
      "element": "Prithvi (Earth)",
      "lord": "Nirriti & Rahu",
      "qualities": "Stability, strength, leadership, financial protection",
      "bestFor": [
        "Master Bedroom",
        "Heavy cupboards / Almirahs",
        "Cash safe & jewellery locker",
        "Bulk food storage"
      ],
      "strictlyProhibited": [
        "Main entrance",
        "Water bodies / borewell",
        "Pooja room",
        "Open pits"
      ]
    },
    "vayavya": {
      "name": "Vayavya (North-West)",
      "element": "Vayu (Air)",
      "lord": "Vayu Dev & Moon (Chandra)",
      "qualities": "Movement, relationships, guest hospitality, waste elimination",
      "bestFor": [
        "Utility area",
        "Dustbin / waste disposal",
        "Guest room",
        "Finished goods / pantry snacks"
      ],
      "strictlyProhibited": [
        "Heavy permanent safes",
        "Master bedroom"
      ]
    },
    "brahmastan": {
      "name": "Brahmastan (Center / Nabhimandala)",
      "element": "Akash (Space)",
      "lord": "Lord Brahma",
      "qualities": "Cosmic energy nucleus of the home, life-force circulation",
      "bestFor": [
        "Open walking area / Common passage",
        "Ample lighting",
        "Unobstructed movement"
      ],
      "strictlyProhibited": [
        "Heavy columns/pillars",
        "Toilets",
        "Dustbins",
        "Clutter / heavy storage"
      ]
    }
  }
}