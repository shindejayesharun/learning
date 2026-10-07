{
  "project": {
    "name": "Maruti Mansion — Flat 302",
    "description": "2-BHK Family Layout for Jayesh, Dhanashri, Baby Shreyash & Kalpesh (Vastu Shastra Optimized)",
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
      "name": "Master bedroom (Jayesh, Dhanashri & Shreyash)",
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
      "name": "Bedroom 2 (Kalpesh Room & Study)",
      "kind": "bedroom",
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
      "name": "Utility (Tools & Drum Storage)",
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
      "name": "Living / dining (Family & Baby Play Area)",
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
      "id": "item_main_kapat",
      "name": "Main Kapat (Master Wardrobe & Safe)",
      "category": "storage",
      "roomId": "r4",
      "x": 145,
      "y": 515,
      "w": 75,
      "h": 38,
      "color": "#8b5cf6",
      "vastuZone": "South-West (Nairutya Kon)",
      "vastuCompliance": "Ideal / Most Auspicious",
      "assignedTo": "Jayesh & Dhanashri",
      "facingDirection": "Doors open North towards Kubera",
      "vastuRule": "Master almirah placed on South/West wall in SW corner. Doors opening North bring financial stability, wealth retention, and peace of mind."
    },
    {
      "id": "item_suitcases",
      "name": "2 Big Suitcases (Main Kapat Vr)",
      "category": "storage",
      "roomId": "r4",
      "x": 145,
      "y": 515,
      "w": 75,
      "h": 18,
      "color": "#a78bfa",
      "vastuZone": "South-West (Nairutya Loft)",
      "vastuCompliance": "Ideal Vastu Placement",
      "assignedTo": "Jayesh & Dhanashri",
      "facingDirection": "Resting on top of Main Kapat",
      "vastuRule": "Heavy luggage and travel suitcases placed on top of South-West cupboards provide beneficial heavy load in Nairutya, which is highly recommended in Vastu."
    },
    {
      "id": "item_master_bed",
      "name": "Master Bed (Jayesh, Dhanashri & Shreyash)",
      "category": "furniture",
      "roomId": "r4",
      "x": 205,
      "y": 425,
      "w": 75,
      "h": 85,
      "color": "#f59e0b",
      "vastuZone": "South Headboard (Nairutya)",
      "vastuCompliance": "Ideal / Most Auspicious",
      "assignedTo": "Jayesh, Dhanashri & Baby Shreyash",
      "facingDirection": "Head towards South, feet towards North",
      "vastuRule": "Sleeping with head towards South aligns body magnetic polarity with Earth, ensuring deep restorative sleep, baby safety, and good health."
    },
    {
      "id": "item_laptop_table",
      "name": "Laptop Table (Work from Home)",
      "category": "work",
      "roomId": "r4",
      "x": 145,
      "y": 415,
      "w": 45,
      "h": 25,
      "color": "#06b6d4",
      "vastuZone": "North Wall of Bedroom",
      "vastuCompliance": "Excellent",
      "assignedTo": "Jayesh",
      "facingDirection": "Sit facing North while working",
      "vastuRule": "Facing North while working on laptop invites career growth, mental sharpness, and professional opportunities."
    },
    {
      "id": "item_chair_1",
      "name": "Chair 1 (Laptop Desk Chair)",
      "category": "furniture",
      "roomId": "r4",
      "x": 158,
      "y": 442,
      "w": 18,
      "h": 18,
      "color": "#0891b2",
      "vastuZone": "North Zone",
      "vastuCompliance": "Good",
      "assignedTo": "Jayesh",
      "facingDirection": "Facing North",
      "vastuRule": "Comfortable ergonomic chair placed at laptop table."
    },
    {
      "id": "item_bed_kalpesh",
      "name": "Bed (Kalpesh Bed)",
      "category": "furniture",
      "roomId": "r5",
      "x": 305,
      "y": 435,
      "w": 48,
      "h": 72,
      "color": "#a855f7",
      "vastuZone": "South / West Headboard",
      "vastuCompliance": "Very Good",
      "assignedTo": "Kalpesh",
      "facingDirection": "Head towards South or East",
      "vastuRule": "Sleeping with head towards South or East promotes good memory, vitality, and restful sleep for brother Kalpesh."
    },
    {
      "id": "item_kapat_kalpesh",
      "name": "Furniture Kapat 1 (Kalpesh Kapat)",
      "category": "storage",
      "roomId": "r5",
      "x": 355,
      "y": 415,
      "w": 55,
      "h": 35,
      "color": "#8b5cf6",
      "vastuZone": "South Wall of Bed 2",
      "vastuCompliance": "Very Good",
      "assignedTo": "Kalpesh",
      "facingDirection": "Doors open North",
      "vastuRule": "Placed against South wall, leaving North and East zones of the room open, light, and airy."
    },
    {
      "id": "item_study_desk",
      "name": "Study Desk & Books (Study Things)",
      "category": "work",
      "roomId": "r5",
      "x": 410,
      "y": 450,
      "w": 38,
      "h": 26,
      "color": "#0284c7",
      "vastuZone": "East Wall (Purva)",
      "vastuCompliance": "Excellent",
      "assignedTo": "Kalpesh",
      "facingDirection": "Sit facing East while studying",
      "vastuRule": "Studying while facing East (Surya) enhances memory retention, positive energy, and academic/career success."
    },
    {
      "id": "item_chair_2",
      "name": "Chair 2 (Study Chair)",
      "category": "furniture",
      "roomId": "r5",
      "x": 390,
      "y": 452,
      "w": 18,
      "h": 18,
      "color": "#0369a1",
      "vastuZone": "East Zone",
      "vastuCompliance": "Good",
      "assignedTo": "Kalpesh",
      "facingDirection": "Facing East",
      "vastuRule": "Study chair at Kalpesh's desk."
    },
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
      "assignedTo": "Entire Family",
      "facingDirection": "Devotee faces East while praying",
      "vastuRule": "Ishanya is the sacred abode of Ishana (Lord Shiva) & Jupiter. Ideal for Devghar. Keep elevated at chest height, light, and pristine. If placed in Bed 2, keep a clean curtain partition."
    },
    {
      "id": "item_tv_unit",
      "name": "TV Unit Table & Screen",
      "category": "entertainment",
      "roomId": "r9",
      "x": 275,
      "y": 645,
      "w": 22,
      "h": 65,
      "color": "#ec4899",
      "vastuZone": "East Wall of Living Hall",
      "vastuCompliance": "Excellent",
      "assignedTo": "Entire Family",
      "facingDirection": "Viewers face East / North-East",
      "vastuRule": "TV mounted on East wall. Family seated on sofa faces East, which promotes calm entertainment and positive family discussions."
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
      "vastuZone": "West & South Walls",
      "vastuCompliance": "Ideal",
      "assignedTo": "Entire Family",
      "facingDirection": "Sit facing East or North",
      "vastuRule": "Heavy sofa resting against South and West walls provides grounded comfort and cordial family discussions."
    },
    {
      "id": "item_kapat_living",
      "name": "Furniture Kapat 2 (Living Storage Kapat)",
      "category": "storage",
      "roomId": "r9",
      "x": 148,
      "y": 735,
      "w": 45,
      "h": 32,
      "color": "#8b5cf6",
      "vastuZone": "South-West of Living Room",
      "vastuCompliance": "Very Good",
      "assignedTo": "Entire Family",
      "facingDirection": "Opens North/East",
      "vastuRule": "Second furniture cupboard placed against West/South wall of living hall for general household linens and storage."
    },
    {
      "id": "item_baby_tent",
      "name": "Baby Tent House (Shreyash Play Tent)",
      "category": "baby",
      "roomId": "r9",
      "x": 230,
      "y": 690,
      "w": 40,
      "h": 40,
      "color": "#38bdf8",
      "vastuZone": "North-East Zone of Living Room",
      "vastuCompliance": "Ideal for Child Energy",
      "assignedTo": "Baby Shreyash",
      "facingDirection": "Open & Well-lit",
      "vastuRule": "Children's play tent in the airy, well-lit North/East portion of living hall fosters joyful development, playful creativity, and safety under mother Dhanashri's watchful eyes."
    },
    {
      "id": "item_baby_toys",
      "name": "Baby Toys Basket / Rack (Shreyash Toys)",
      "category": "baby",
      "roomId": "r9",
      "x": 198,
      "y": 645,
      "w": 32,
      "h": 22,
      "color": "#f472b6",
      "vastuZone": "Living Play Corner",
      "vastuCompliance": "Accessible & Safe",
      "assignedTo": "Baby Shreyash & Dhanashri",
      "facingDirection": "Near play area",
      "vastuRule": "Organized toy bin/rack keeps the central floor completely clutter-free and safe from tripping hazards."
    },
    {
      "id": "item_dining_table",
      "name": "Dining Table (Family Dining)",
      "category": "furniture",
      "roomId": "r9",
      "x": 230,
      "y": 760,
      "w": 55,
      "h": 45,
      "color": "#14b8a6",
      "vastuZone": "West / North-West of Dining Hall",
      "vastuCompliance": "Excellent",
      "assignedTo": "Entire Family",
      "facingDirection": "Face East while eating",
      "vastuRule": "Dining in West or NW aids digestion. Facing East while having meals absorbs positive solar vitality."
    },
    {
      "id": "item_heavy_drum",
      "name": "Motha Drum (Wires, Drill Machine & Hardware Tools)",
      "category": "tools",
      "roomId": "r7",
      "x": 265,
      "y": 585,
      "w": 28,
      "h": 28,
      "color": "#475569",
      "vastuZone": "Utility (Vayavya / Heavy Tools Sthan)",
      "vastuCompliance": "Ideal & Child-Safe Placement",
      "assignedTo": "Jayesh & Kalpesh",
      "facingDirection": "Safely locked in Utility",
      "vastuRule": "Heavy drum with drill machines, electrical wires, and hardware tools belongs in Utility (r7). It keeps dangerous tools 100% away from Baby Shreyash while respecting Vastu rules for heavy iron/tools (Saturn)."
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
      "assignedTo": "Dhanashri",
      "facingDirection": "Accessible Eastward",
      "vastuRule": "Heavy utensil racks and spice shelves belong on South & West kitchen walls. Keeps North and East walls light."
    },
    {
      "id": "item_fridge",
      "name": "Fridge / Refrigerator",
      "category": "kitchen",
      "roomId": "r10",
      "x": 325,
      "y": 585,
      "w": 32,
      "h": 32,
      "color": "#0284c7",
      "vastuZone": "North-West Corner of Kitchen",
      "vastuCompliance": "Ideal Refrigerator Sthan",
      "assignedTo": "Entire Family",
      "facingDirection": "Opens East or North",
      "vastuRule": "Refrigerator placed in NW or West of kitchen keeps food fresh and prevents fire-water clashes with the gas stove."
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
      "assignedTo": "Dhanashri",
      "facingDirection": "Cook faces East while preparing food",
      "vastuRule": "South-East is the Agni (Fire) zone. Cooking while facing East brings good health, energy, and happiness to the entire family."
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
      "assignedTo": "Dhanashri",
      "facingDirection": "North / North-East",
      "vastuRule": "Water element belongs in the North-East of the kitchen. Keep separated from gas stove."
    },
    {
      "id": "item_food_storage",
      "name": "Food Storage (Heavy Grains & Ration)",
      "category": "storage",
      "roomId": "r10",
      "x": 325,
      "y": 715,
      "w": 35,
      "h": 35,
      "color": "#10b981",
      "vastuZone": "South-West Corner of Kitchen (Nairutya)",
      "vastuCompliance": "Ideal / Annapurna Sthan",
      "assignedTo": "Dhanashri",
      "facingDirection": "South-West Corner",
      "vastuRule": "Bulk food grains (wheat, rice, pulses, oil) stored in SW of kitchen ensures kitchen abundance."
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
      "assignedTo": "Entire Family",
      "facingDirection": "Always covered with lid",
      "vastuRule": "Keep trash outside main cooking zone in Dry Balcony. Never in North-East or Brahmastan."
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
      "vastuZone": "Utility / Disposal Zone (Vayavya)",
      "vastuCompliance": "Ideal Disposal Sthan",
      "assignedTo": "Entire Family",
      "facingDirection": "Enclosed with lid",
      "vastuRule": "North-West (Vayavya) is the classic natural elimination & disposal zone in Vastu Shastra."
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
        "Master Bedroom (Jayesh & Dhanashri)",
        "Main Kapat & Suitcases on top",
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
        "Heavy Drum with tools/wires",
        "Dustbin / waste disposal",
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