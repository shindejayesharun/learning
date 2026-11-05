/**
 * Flat Plan Studio — Interactive House Map & Floor Plan Designer
 * High-performance SVG editor with linked architectural elements.
 */

(function () {
  'use strict';

  // --- Constants & Config ---
  const DEFAULT_SCALE = 50; // 50 pixels = 1.0 meter (1 pixel = 0.02m)
  const DEFAULT_GRID_SIZE = 10; // 10px snap grid (0.2m)
  const COLOR_MAP = {
    bedroom: '#ffe082',
    living: '#ffd59e',
    kitchen: '#ffb74d',
    toilet: '#b2dfdb',
    wet: '#b2dfdb',
    balcony: '#bbdefb',
    store: '#e1bee7',
    utility: '#c5cae9',
    foyer: '#cfd8dc',
    passage: '#e2e8f0',
    common: '#e2e8f0',
    room: '#ffe082'
  };

  // --- Initial Flat 302 State ---
  const INITIAL_STATE = {
    project: {
      name: "Maruti Mansion — Flat 302",
      description: "2-BHK Layout with Balconies, Toilets, Utility & Kitchen",
      location: "Baner, Pune",
      unit: "m",
      scale: DEFAULT_SCALE,
      gridSnap: true,
      gridSize: 5,
      wallThickness: 5,
      theme: "dark"
    },
    rooms: [
      { id: "r1", name: "Balcony north (Bed 1)", kind: "balcony", x: 140, y: 390, w: 150, h: 22, showDims: true, color: "#bbdefb" },
      { id: "r4", name: "Master bedroom", kind: "bedroom", x: 140, y: 410, w: 158, h: 153, showDims: true, color: "#ffe082" },
      { id: "r5", name: "Bedroom 2 / Store", kind: "store", x: 300, y: 410, w: 153, h: 102, showDims: true, color: "#e1bee7" },
      { id: "r6", name: "Attached Toilet", kind: "toilet", x: 140, y: 560, w: 115, h: 60, showDims: true, color: "#b2dfdb" },
      { id: "r7", name: "Utility", kind: "utility", x: 260, y: 560, w: 41, h: 59, showDims: true, color: "#c5cae9" },
      { id: "r8", name: "Common Toilet", kind: "toilet", x: 350, y: 510, w: 102, h: 68, showDims: true, color: "#b2dfdb" },
      { id: "r9", name: "Living / dining", kind: "living", x: 140, y: 620, w: 230, h: 184, showDims: true, color: "#ffd59e" },
      { id: "r10", name: "Kitchen", kind: "kitchen", x: 370, y: 580, w: 83, h: 177, showDims: true, color: "#ffb74d" },
      { id: "r11", name: "Dry balcony", kind: "balcony", x: 450, y: 585, w: 30, h: 45, showDims: true, color: "#bbdefb" },
      {
        id: "r_passage",
        name: "Walking Area / Common Passage",
        kind: "passage",
        shape: "polygon",
        points: [
          [300, 512],
          [350, 512],
          [350, 580],
          [320, 580],
          [320, 620],
          [300, 620]
        ],
        x: 300,
        y: 512,
        w: 50,
        h: 108,
        showDims: true,
        color: "#e2e8f0"
      }
    ],
    doors: [
      { id: "d1", name: "Main Entrance Door", roomId: "r9", wall: "right", offset: 180, width: 45, swing: "inward-right", type: "single" },
      { id: "d2", name: "Master Bedroom Door", roomId: "r4", wall: "right", offset: 111, width: 42, swing: "inward-right", type: "single" },
      { id: "d3", name: "Bedroom 2 Door", roomId: "r5", wall: "bottom", offset: 6, width: 42, swing: "inward-left", type: "single" },
      { id: "d4", name: "Master Toilet Door", roomId: "r6", wall: "top", offset: 80, width: 35, swing: "inward-right", type: "single" },
      { id: "d5", name: "Common Toilet Door", roomId: "r8", wall: "left", offset: 26, width: 35, swing: "inward-right", type: "single" },
      { id: "d6", name: "Kitchen Opening", roomId: "r10", wall: "left", offset: 40, width: 45, swing: "inward-left", type: "opening" },
      { id: "d7", name: "Dry Balcony Door", roomId: "r10", wall: "right", offset: 6, width: 35, swing: "inward-left", type: "single" },
      { id: "d_muxup4g7", name: "SINGLE Door", roomId: "r1", wall: "bottom", offset: 120, width: 25, swing: "inward-right", type: "single" }
    ],
    windows: [
      { id: "w2", name: "Bed 2 North Window", roomId: "r5", wall: "top", offset: 10, width: 29, type: "standard" },
      { id: "w3", name: "Living West Window", roomId: "r9", wall: "left", offset: 60, width: 70, type: "sliding" },
      { id: "w5", name: "Master Toilet Ventilator", roomId: "r6", wall: "left", offset: 20, width: 30, type: "ventilator" },
      { id: "w6", name: "Common Toilet Ventilator", roomId: "r8", wall: "right", offset: 40, width: 30, type: "ventilator" },
      { id: "w7", name: "Kitchen Window", roomId: "r10", wall: "right", offset: 30, width: 50, type: "sliding" },
      { id: "w_muxvo5l8", name: "STANDARD Window", roomId: "r5", wall: "right", offset: 70, width: 20, type: "standard" },
      { id: "w_muxw3jr0", name: "STANDARD Window", roomId: "r4", wall: "left", offset: 49, width: 41, type: "standard" },
      { id: "w_muxw5wbx", name: "STANDARD Window", roomId: "r4", wall: "top", offset: 66, width: 20, type: "standard" }
    ],
    items: [
      {
        id: "item_main_kapat",
        name: "Main Kapat (Master Wardrobe & Safe)",
        category: "storage",
        roomId: "r4",
        x: 145,
        y: 515,
        w: 75,
        h: 38,
        color: "#8b5cf6",
        vastuZone: "South-West (Nairutya Kon)",
        vastuCompliance: "Ideal / Most Auspicious",
        assignedTo: "Jayesh & Dhanashri",
        facingDirection: "Doors open North towards Kubera",
        vastuRule: "Master almirah placed on South/West wall in SW corner. Doors opening North bring financial stability, wealth retention, and peace of mind."
      },
      {
        id: "item_suitcases",
        name: "2 Big Suitcases (Main Kapat Vr)",
        category: "storage",
        roomId: "r4",
        x: 145,
        y: 515,
        w: 75,
        h: 18,
        color: "#a78bfa",
        vastuZone: "South-West (Nairutya Loft)",
        vastuCompliance: "Ideal Vastu Placement",
        assignedTo: "Jayesh & Dhanashri",
        facingDirection: "Resting on top of Main Kapat",
        vastuRule: "Heavy luggage and travel suitcases placed on top of South-West cupboards provide beneficial heavy load in Nairutya, which is highly recommended in Vastu."
      },
      {
        id: "item_master_bed",
        name: "Master Double Bed",
        category: "furniture",
        roomId: "r4",
        x: 205,
        y: 425,
        w: 75,
        h: 85,
        color: "#f59e0b",
        vastuZone: "South Headboard (Nairutya)",
        vastuCompliance: "Ideal / Most Auspicious",
        assignedTo: "Jayesh, Dhanashri & Baby Shreyash",
        facingDirection: "Head towards South, feet towards North",
        vastuRule: "Sleeping with head towards South aligns body magnetic polarity with Earth, ensuring deep restorative sleep, baby safety, and good health."
      },
      {
        id: "item_laptop_table",
        name: "Laptop Table (Work from Home Desk)",
        category: "work",
        roomId: "r4",
        x: 145,
        y: 415,
        w: 45,
        h: 25,
        color: "#06b6d4",
        vastuZone: "North Wall of Bedroom",
        vastuCompliance: "Excellent",
        assignedTo: "Jayesh",
        facingDirection: "Sit facing North while working",
        vastuRule: "Facing North while working on laptop invites career growth, mental sharpness, and professional opportunities."
      },
      {
        id: "item_chair_1",
        name: "Chair 1 (For Laptop Table)",
        category: "furniture",
        roomId: "r4",
        x: 158,
        y: 442,
        w: 18,
        h: 18,
        color: "#0891b2",
        vastuZone: "North Zone",
        vastuCompliance: "Good",
        assignedTo: "Jayesh",
        facingDirection: "Facing North",
        vastuRule: "Comfortable ergonomic chair placed at laptop table."
      },
      {
        id: "item_bed_kalpesh",
        name: "Kalpesh's Bed (Bedroom 2)",
        category: "furniture",
        roomId: "r5",
        x: 305,
        y: 435,
        w: 48,
        h: 72,
        color: "#a855f7",
        vastuZone: "South / West Headboard",
        vastuCompliance: "Very Good",
        assignedTo: "Kalpesh",
        facingDirection: "Head towards South or East",
        vastuRule: "Sleeping with head towards South or East promotes good memory, vitality, and restful sleep for brother Kalpesh."
      },
      {
        id: "item_kapat_kalpesh",
        name: "Furniture Kapat 1 (Kalpesh's Wardrobe)",
        category: "storage",
        roomId: "r5",
        x: 355,
        y: 415,
        w: 55,
        h: 35,
        color: "#8b5cf6",
        vastuZone: "South Wall of Bed 2",
        vastuCompliance: "Very Good",
        assignedTo: "Kalpesh",
        facingDirection: "Doors open North",
        vastuRule: "Placed against South wall, leaving North and East zones of the room open, light, and airy."
      },
      {
        id: "item_study_desk",
        name: "Study Desk & Books (Study Things)",
        category: "work",
        roomId: "r5",
        x: 410,
        y: 450,
        w: 38,
        h: 26,
        color: "#0284c7",
        vastuZone: "East Wall (Purva)",
        vastuCompliance: "Excellent",
        assignedTo: "Kalpesh",
        facingDirection: "Sit facing East while studying",
        vastuRule: "Studying while facing East (Surya) enhances memory retention, positive energy, and academic/career success."
      },
      {
        id: "item_chair_2",
        name: "Chair 2 (For Kalpesh's Study Desk)",
        category: "furniture",
        roomId: "r5",
        x: 390,
        y: 452,
        w: 18,
        h: 18,
        color: "#0369a1",
        vastuZone: "East Zone",
        vastuCompliance: "Good",
        assignedTo: "Kalpesh",
        facingDirection: "Facing East",
        vastuRule: "Study chair at Kalpesh's desk."
      },
      {
        id: "item_devara",
        name: "Devara (Pooja Mandir)",
        category: "pooja",
        roomId: "r5",
        x: 415,
        y: 415,
        w: 32,
        h: 24,
        color: "#f59e0b",
        vastuZone: "North-East (Ishanya Kon)",
        vastuCompliance: "Ideal / Most Auspicious",
        assignedTo: "Entire Family",
        facingDirection: "Devotee faces East while praying",
        vastuRule: "Ishanya is the sacred abode of Ishana (Lord Shiva) & Jupiter. Ideal for Devghar. Keep elevated at chest height, light, and pristine. If placed in Bed 2, keep a clean curtain partition."
      },
      {
        id: "item_tv_unit",
        name: "TV Unit Table & Media Console",
        category: "entertainment",
        roomId: "r9",
        x: 275,
        y: 645,
        w: 22,
        h: 65,
        color: "#ec4899",
        vastuZone: "East Wall of Living Hall",
        vastuCompliance: "Excellent",
        assignedTo: "Entire Family",
        facingDirection: "Viewers face East / North-East",
        vastuRule: "TV mounted on East wall. Family seated on sofa faces East, which promotes calm entertainment and positive family discussions."
      },
      {
        id: "item_living_sofa",
        name: "Living Sofa Set",
        category: "furniture",
        roomId: "r9",
        x: 148,
        y: 645,
        w: 45,
        h: 85,
        color: "#0ea5e9",
        vastuZone: "West & South Walls",
        vastuCompliance: "Ideal",
        assignedTo: "Entire Family",
        facingDirection: "Sit facing East or North",
        vastuRule: "Heavy sofa resting against South and West walls provides grounded comfort and cordial family discussions."
      },
      {
        id: "item_kapat_living",
        name: "Furniture Kapat 2 (Living Storage Kapat)",
        category: "storage",
        roomId: "r9",
        x: 148,
        y: 735,
        w: 45,
        h: 32,
        color: "#8b5cf6",
        vastuZone: "South-West of Living Room",
        vastuCompliance: "Very Good",
        assignedTo: "Entire Family",
        facingDirection: "Opens North/East",
        vastuRule: "Second furniture cupboard placed against West/South wall of living hall for general household linens and storage."
      },
      {
        id: "item_baby_tent",
        name: "Baby Tent House (Shreyash's Play Tent)",
        category: "baby",
        roomId: "r9",
        x: 230,
        y: 690,
        w: 40,
        h: 40,
        color: "#38bdf8",
        vastuZone: "North-East Zone of Living Room",
        vastuCompliance: "Ideal for Child Energy",
        assignedTo: "Baby Shreyash",
        facingDirection: "Open & Well-lit",
        vastuRule: "Children's play tent in the airy, well-lit North/East portion of living hall fosters joyful development, playful creativity, and safety under mother Dhanashri's watchful eyes."
      },
      {
        id: "item_baby_toys",
        name: "Baby Toys Basket & Organizer",
        category: "baby",
        roomId: "r9",
        x: 198,
        y: 645,
        w: 32,
        h: 22,
        color: "#f472b6",
        vastuZone: "Living Play Corner",
        vastuCompliance: "Accessible & Safe",
        assignedTo: "Baby Shreyash & Dhanashri",
        facingDirection: "Near play area",
        vastuRule: "Organized toy bin/rack keeps the central floor completely clutter-free and safe from tripping hazards."
      },
      {
        id: "item_dining_table",
        name: "Dining Table (4-Seater)",
        category: "furniture",
        roomId: "r9",
        x: 230,
        y: 760,
        w: 55,
        h: 45,
        color: "#14b8a6",
        vastuZone: "West / North-West of Dining Hall",
        vastuCompliance: "Excellent",
        assignedTo: "Entire Family",
        facingDirection: "Face East while eating",
        vastuRule: "Dining in West or NW aids digestion. Facing East while having meals absorbs positive solar vitality."
      },
      {
        id: "item_heavy_drum",
        name: "Motha Drum (Wires, Drill Machine & Tools)",
        category: "tools",
        roomId: "r7",
        x: 265,
        y: 585,
        w: 28,
        h: 28,
        color: "#475569",
        vastuZone: "Utility (Vayavya / Heavy Tools Sthan)",
        vastuCompliance: "Ideal & Child-Safe Placement",
        assignedTo: "Jayesh & Kalpesh",
        facingDirection: "Safely locked in Utility",
        vastuRule: "Heavy drum with drill machines, electrical wires, and hardware tools belongs in Utility (r7). It keeps dangerous tools 100% away from Baby Shreyash while respecting Vastu rules for heavy iron/tools (Saturn)."
      },
      {
        id: "item_kitchen_rack",
        name: "Kitchen Rack & Storage Shelves",
        category: "kitchen",
        roomId: "r10",
        x: 325,
        y: 635,
        w: 28,
        h: 65,
        color: "#d97706",
        vastuZone: "West & South Kitchen Walls",
        vastuCompliance: "Ideal",
        assignedTo: "Dhanashri",
        facingDirection: "Accessible Eastward",
        vastuRule: "Heavy utensil racks and spice shelves belong on South & West kitchen walls. Keeps North and East walls light."
      },
      {
        id: "item_fridge",
        name: "Fridge / Refrigerator",
        category: "kitchen",
        roomId: "r10",
        x: 325,
        y: 585,
        w: 32,
        h: 32,
        color: "#0284c7",
        vastuZone: "North-West Corner of Kitchen",
        vastuCompliance: "Ideal Refrigerator Sthan",
        assignedTo: "Entire Family",
        facingDirection: "Opens East or North",
        vastuRule: "Refrigerator placed in NW or West of kitchen keeps food fresh and prevents fire-water clashes with the gas stove."
      },
      {
        id: "item_gas_stove",
        name: "Cooking Gas Stove (Agni Sthan)",
        category: "kitchen",
        roomId: "r10",
        x: 410,
        y: 715,
        w: 35,
        h: 26,
        color: "#ef4444",
        vastuZone: "South-East Corner (Agneya Kon)",
        vastuCompliance: "Ideal / Supreme Vastu Sthan",
        assignedTo: "Dhanashri",
        facingDirection: "Cook faces East while preparing food",
        vastuRule: "South-East is the Agni (Fire) zone. Cooking while facing East brings good health, energy, and happiness to the entire family."
      },
      {
        id: "item_kitchen_sink",
        name: "Kitchen Sink & RO Water Purifier",
        category: "kitchen",
        roomId: "r10",
        x: 410,
        y: 585,
        w: 35,
        h: 26,
        color: "#0284c7",
        vastuZone: "North-East of Kitchen (Jala Sthan)",
        vastuCompliance: "Excellent",
        assignedTo: "Dhanashri",
        facingDirection: "North / North-East",
        vastuRule: "Water element belongs in the North-East of the kitchen. Keep separated from gas stove."
      },
      {
        id: "item_food_storage",
        name: "Food Storage (Heavy Grains & Ration)",
        category: "storage",
        roomId: "r10",
        x: 325,
        y: 715,
        w: 35,
        h: 35,
        color: "#10b981",
        vastuZone: "South-West Corner of Kitchen (Nairutya)",
        vastuCompliance: "Ideal / Annapurna Sthan",
        assignedTo: "Dhanashri",
        facingDirection: "South-West Corner",
        vastuRule: "Heavy grain containers stored in South-West corner of kitchen prevents spoilage and maintains abundance."
      },
      {
        id: "item_dustbin_kitchen",
        name: "Kitchen Dustbin (Covered)",
        category: "disposal",
        roomId: "r11",
        x: 460,
        y: 615,
        w: 18,
        h: 18,
        color: "#64748b",
        vastuZone: "Dry Balcony (Exterior Disposal)",
        vastuCompliance: "Highly Recommended",
        assignedTo: "Entire Family",
        facingDirection: "Always covered with lid",
        vastuRule: "Keep trash outside main cooking zone in Dry Balcony. Never in North-East."
      },
      {
        id: "item_dustbin_utility",
        name: "General Dustbin (Utility)",
        category: "disposal",
        roomId: "r7",
        x: 265,
        y: 565,
        w: 16,
        h: 16,
        color: "#64748b",
        vastuZone: "North-West Disposal Zone (Vayavya)",
        vastuCompliance: "Ideal Disposal Sthan",
        assignedTo: "Entire Family",
        facingDirection: "Enclosed",
        vastuRule: "North-West (Vayavya) is the classic natural elimination & disposal zone."
      }
    ]
  };

  // --- Application State ---
  class AppState {
    constructor() {
      this.state = JSON.parse(JSON.stringify(INITIAL_STATE));
      this.history = [];
      this.historyIndex = -1;
      this.selected = null; // { type: 'room'|'door'|'window'|'item', id: string }
      this.viewMode = 'color'; // 'color', 'blueprint', 'dims'
      this.showVastuOverlay = false;
      this.showItems = true;
      this.zoom = 1;
      this.pan = { x: 40, y: 20 };
      this.isPanning = false;
      this.dragAction = null; // details about current drag
      this.serverOnline = false;
    }

    pushHistory() {
      // Limit history stack to 30 steps
      if (this.historyIndex < this.history.length - 1) {
        this.history = this.history.slice(0, this.historyIndex + 1);
      }
      this.history.push(JSON.stringify(this.state));
      if (this.history.length > 30) this.history.shift();
      this.historyIndex = this.history.length - 1;
      this.saveLocal();
    }

    undo() {
      if (this.historyIndex > 0) {
        this.historyIndex--;
        this.state = JSON.parse(this.history[this.historyIndex]);
        this.saveLocal();
        return true;
      }
      return false;
    }

    redo() {
      if (this.historyIndex < this.history.length - 1) {
        this.historyIndex++;
        this.state = JSON.parse(this.history[this.historyIndex]);
        this.saveLocal();
        return true;
      }
      return false;
    }

    saveLocal() {
      try {
        localStorage.setItem('flat302_house_map_state', JSON.stringify(this.state));
      } catch (e) {
        console.warn("Could not save to localStorage", e);
      }
    }

    loadLocal() {
      try {
        const saved = localStorage.getItem('flat302_house_map_state');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.rooms && parsed.rooms.length > 0) {
            this.state = parsed;
            return true;
          }
        }
      } catch (e) {
        console.warn("Could not load from localStorage", e);
      }
      return false;
    }

    getRoom(id) {
      return this.state.rooms.find(r => r.id === id);
    }

    getDoor(id) {
      return this.state.doors.find(d => d.id === id);
    }

    getWindow(id) {
      return this.state.windows.find(w => w.id === id);
    }

    getItem(id) {
      if (!this.state.items) this.state.items = [];
      return this.state.items.find(i => i.id === id);
    }

    getVastuZoneForPoint(x, y) {
      // Flat boundaries: X in [140, 485], Y in [365, 830]
      // Center (Brahmastan): X ~ 280..350, Y ~ 520..620
      if (x >= 280 && x <= 350 && y >= 520 && y <= 620) {
        return { id: 'brahmastan', name: 'Brahmastan (Center)', element: 'Akash (Space)', color: '#f59e0b', sanskrit: 'ब्रह्मस्थान' };
      }
      const isNorth = y < 510;
      const isSouth = y > 630;
      const isEast = x > 330;
      const isWest = x < 260;

      if (isNorth && isEast) return { id: 'ishanya', name: 'Ishanya (North-East)', element: 'Jal (Water)', color: '#0284c7', sanskrit: 'ईशान्य' };
      if (isSouth && isEast) return { id: 'agneya', name: 'Agneya (South-East)', element: 'Agni (Fire)', color: '#ea580c', sanskrit: 'आग्नेय' };
      if (isSouth && isWest) return { id: 'nairutya', name: 'Nairutya (South-West)', element: 'Prithvi (Earth)', color: '#7c3aed', sanskrit: 'नैऋत्य' };
      if (isNorth && isWest) return { id: 'vayavya', name: 'Vayavya (North-West)', element: 'Vayu (Air)', color: '#059669', sanskrit: 'वायव्य' };

      if (isEast) return { id: 'purva', name: 'Purva (East)', element: 'Solar Energy', color: '#db2777', sanskrit: 'पूर्व' };
      if (isWest) return { id: 'pashchim', name: 'Pashchim (West)', element: 'Varuna', color: '#475569', sanskrit: 'पश्चिम' };
      if (isNorth) return { id: 'uttara', name: 'Uttara (North)', element: 'Kubera (Wealth)', color: '#0ea5e9', sanskrit: 'उत्तर' };
      if (isSouth) return { id: 'dakshin', name: 'Dakshin (South)', element: 'Yama', color: '#b91c1c', sanskrit: 'दक्षिण' };

      return { id: 'central', name: 'Central Zone', element: 'Prana Flow', color: '#f59e0b', sanskrit: 'मध्य' };
    }

    evaluateVastuCompliance(item) {
      const zone = this.getVastuZoneForPoint(item.x + item.w / 2, item.y + item.h / 2);
      let status = 'Good';
      let icon = '✓';
      let advice = item.vastuRule || '';

      switch (item.category) {
        case 'pooja':
          if (zone.id === 'ishanya' || zone.id === 'purva' || zone.id === 'uttara') {
            status = 'Auspicious (Optimal Vastu)';
            icon = '🌟';
          } else if (zone.id === 'nairutya') {
            status = 'Inauspicious (Avoid Mandir in SW)';
            icon = '⚠️';
            advice = 'Vastu Shastra strongly advises keeping Pooja Mandir in Ishanya (NE) or East, never in South-West.';
          } else {
            status = 'Moderate';
            icon = 'ℹ️';
          }
          break;
        case 'storage':
          if (zone.id === 'nairutya' || zone.id === 'dakshin' || zone.id === 'pashchim') {
            status = 'Auspicious (Heavy Earth Energy)';
            icon = '🌟';
          } else if (zone.id === 'ishanya') {
            status = 'Warning (Heavy storage in NE blocks energy)';
            icon = '⚠️';
            advice = 'Keep North-East light and open. Heavy almirahs belong in South or West.';
          }
          break;
        case 'disposal':
          if (zone.id === 'vayavya' || zone.id === 'agneya') {
            status = 'Recommended Disposal Zone';
            icon = '✓';
          } else if (zone.id === 'ishanya' || zone.id === 'brahmastan') {
            status = 'Strictly Prohibited (Dustbin in NE/Center)';
            icon = '⚠️';
            advice = 'Never place dustbins in Ishanya (blocks prosperity) or Brahmastan.';
          }
          break;
        case 'kitchen':
          if (zone.id === 'agneya') {
            status = 'Supreme Vastu (Agni Sthan)';
            icon = '🔥';
          }
          break;
        case 'work':
          if (zone.id === 'uttara' || zone.id === 'purva' || zone.id === 'ishanya') {
            status = 'Optimal (Facing North/East boosts focus)';
            icon = '🌟';
          }
          break;
        case 'baby':
          if (zone.id === 'ishanya' || zone.id === 'purva' || zone.id === 'uttara' || zone.id === 'central') {
            status = 'Joyful Child Energy (Safe & Stimulating)';
            icon = '🧸';
            advice = 'North and East sectors bring playful creativity and cheerful energy for baby Shreyash. Supervised by Dhanashri and free of sharp edges.';
          }
          break;
        case 'tools':
          if (zone.id === 'vayavya' || zone.id === 'pashchim' || zone.id === 'dakshin') {
            status = 'Child-Safe & Grounded (Ideal Heavy Tool Storage)';
            icon = '🛡️';
            advice = 'Heavy tools (drill machine, wires, metal hardware) stored safely inside closed drum in Utility area. Zero access for toddler Shreyash.';
          }
          break;
      }
      return { zone, status, icon, advice };
    }

    snap(val) {
      if (!this.state.project.gridSnap) return Math.round(val);
      const gs = this.state.project.gridSize || DEFAULT_GRID_SIZE;
      return Math.round(val / gs) * gs;
    }

    toMeters(pixels) {
      return (pixels / this.state.project.scale).toFixed(2);
    }

    toSqM(wPixels, hPixels) {
      const wM = wPixels / this.state.project.scale;
      const hM = hPixels / this.state.project.scale;
      return (wM * hM).toFixed(2);
    }

    toSqFt(wPixels, hPixels) {
      const sqM = (wPixels / this.state.project.scale) * (hPixels / this.state.project.scale);
      return (sqM * 10.7639).toFixed(1);
    }

    getPolygonCentroid(pts) {
      if (!pts || pts.length === 0) return { x: 0, y: 0 };
      let sumX = 0, sumY = 0;
      pts.forEach(p => { sumX += p[0]; sumY += p[1]; });
      return { x: sumX / pts.length, y: sumY / pts.length };
    }

    getRoomArea(room) {
      if (room.points && Array.isArray(room.points) && room.points.length >= 3) {
        let area = 0;
        const pts = room.points;
        for (let i = 0; i < pts.length; i++) {
          const j = (i + 1) % pts.length;
          area += pts[i][0] * pts[j][1];
          area -= pts[j][0] * pts[i][1];
        }
        const sqPx = Math.abs(area) / 2;
        const scale = this.state.project.scale || DEFAULT_SCALE;
        return (sqPx / (scale * scale)).toFixed(2);
      }
      return this.toSqM(room.w, room.h);
    }
  }

  const app = new AppState();

  // --- SVG Rendering Engine ---
  class FloorPlanRenderer {
    constructor(svgElement) {
      this.svg = svgElement;
      this.gridGroup = null;
      this.contentGroup = null;
      this.setupCanvas();
    }

    setupCanvas() {
      this.svg.innerHTML = `
        <defs>
          <pattern id="gridMinor" width="${DEFAULT_GRID_SIZE}" height="${DEFAULT_GRID_SIZE}" patternUnits="userSpaceOnUse">
            <path d="M ${DEFAULT_GRID_SIZE} 0 L 0 0 0 ${DEFAULT_GRID_SIZE}" fill="none" stroke="var(--grid-line-minor)" stroke-width="1"/>
          </pattern>
          <pattern id="gridMajor" width="${DEFAULT_GRID_SIZE * 5}" height="${DEFAULT_GRID_SIZE * 5}" patternUnits="userSpaceOnUse">
            <rect width="${DEFAULT_GRID_SIZE * 5}" height="${DEFAULT_GRID_SIZE * 5}" fill="url(#gridMinor)"/>
            <path d="M ${DEFAULT_GRID_SIZE * 5} 0 L 0 0 0 ${DEFAULT_GRID_SIZE * 5}" fill="none" stroke="var(--grid-line-major)" stroke-width="1.2"/>
          </pattern>
          <marker id="dimArrowStart" markerWidth="6" markerHeight="6" refX="2" refY="3" orient="auto">
            <path d="M6,0 L0,3 L6,6" fill="none" stroke="var(--dim-stroke)" stroke-width="1.2"/>
          </marker>
          <marker id="dimArrowEnd" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6" fill="none" stroke="var(--dim-stroke)" stroke-width="1.2"/>
          </marker>
        </defs>
        <rect id="canvasBgRect" width="10000" height="10000" x="-5000" y="-5000" fill="url(#gridMajor)"/>
        <g id="viewportTransformGroup">
          <g id="vastuOverlayGroup"></g>
          <g id="roomsGroup"></g>
          <g id="fixturesGroup"></g>
          <g id="windowsGroup"></g>
          <g id="doorsGroup"></g>
          <g id="guidesGroup"></g>
          <g id="handlesGroup"></g>
        </g>
      `;

      this.viewportGroup = this.svg.querySelector('#viewportTransformGroup');
      this.vastuOverlayGroup = this.svg.querySelector('#vastuOverlayGroup');
      this.roomsGroup = this.svg.querySelector('#roomsGroup');
      this.fixturesGroup = this.svg.querySelector('#fixturesGroup');
      this.doorsGroup = this.svg.querySelector('#doorsGroup');
      this.windowsGroup = this.svg.querySelector('#windowsGroup');
      this.handlesGroup = this.svg.querySelector('#handlesGroup');
      this.guidesGroup = this.svg.querySelector('#guidesGroup');
    }

    updateTransform() {
      if (!this.viewportGroup) return;
      this.viewportGroup.setAttribute(
        'transform',
        `translate(${app.pan.x}, ${app.pan.y}) scale(${app.zoom})`
      );
    }

    render() {
      this.updateTransform();
      this.renderVastuOverlay();
      this.renderRooms();
      this.renderItems();
      this.renderWindows();
      this.renderDoors();
      this.renderHandles();
      this.updateSummaryCounters();
    }

    renderRooms() {
      this.roomsGroup.innerHTML = '';
      app.state.rooms.forEach(room => {
        const isSelected = app.selected && app.selected.type === 'room' && app.selected.id === room.id;
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('class', `svg-room-group ${isSelected ? 'selected' : ''}`);
        group.setAttribute('data-id', room.id);
        group.setAttribute('data-type', 'room');

        const fillColor = app.viewMode === 'blueprint' ? 'rgba(30, 58, 138, 0.35)' : (room.color || COLOR_MAP[room.kind] || '#ffe082');
        const strokeColor = app.viewMode === 'blueprint' ? '#93c5fd' : (isSelected ? 'var(--accent-blue)' : '#334155');

        // Render room polygon (non-rectangular) or rectangle
        if (room.points && Array.isArray(room.points) && room.points.length >= 3) {
          const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
          const ptsStr = room.points.map(p => `${p[0]},${p[1]}`).join(' ');
          poly.setAttribute('points', ptsStr);
          poly.setAttribute('fill', fillColor);
          poly.setAttribute('stroke', strokeColor);
          poly.setAttribute('stroke-width', isSelected ? '3.5' : '2.5');
          poly.setAttribute('class', 'svg-room-polygon svg-room-rect');
          if (room.kind === 'passage' || room.kind === 'common') {
            poly.setAttribute('stroke-dasharray', '5 3');
          }
          group.appendChild(poly);
        } else {
          // Main room rect
          const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          rect.setAttribute('x', room.x);
          rect.setAttribute('y', room.y);
          rect.setAttribute('width', room.w);
          rect.setAttribute('height', room.h);
          rect.setAttribute('fill', fillColor);
          rect.setAttribute('stroke', strokeColor);
          rect.setAttribute('stroke-width', isSelected ? '3.5' : '2.5');
          rect.setAttribute('rx', '3');
          rect.setAttribute('class', 'svg-room-rect');
          group.appendChild(rect);
        }

        // Room Inner Hatched Wall effect if Balcony or Utility
        if (room.kind === 'balcony') {
          const balcBorder = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          balcBorder.setAttribute('x', room.x + 3);
          balcBorder.setAttribute('y', room.y + 3);
          balcBorder.setAttribute('width', Math.max(0, room.w - 6));
          balcBorder.setAttribute('height', Math.max(0, room.h - 6));
          balcBorder.setAttribute('fill', 'none');
          balcBorder.setAttribute('stroke', '#3b82f6');
          balcBorder.setAttribute('stroke-width', '1');
          balcBorder.setAttribute('stroke-dasharray', '3 3');
          group.appendChild(balcBorder);
        }

        // Room Label & Dimensions
        let centerX = room.x + room.w / 2;
        let centerY = room.y + room.h / 2;
        if (room.points && room.points.length >= 3) {
          const centroid = app.getPolygonCentroid(room.points);
          centerX = centroid.x;
          centerY = centroid.y;
        }

        const wM = app.toMeters(room.w);
        const hM = app.toMeters(room.h);
        const areaM = app.getRoomArea(room);

        const textGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        textGroup.setAttribute('transform', `translate(${centerX}, ${centerY})`);

        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('class', 'svg-room-label');
        label.setAttribute('y', room.h > 70 ? -8 : 3);
        label.setAttribute('fill', app.viewMode === 'blueprint' ? '#ffffff' : '#0f172a');
        label.setAttribute('font-size', room.w < 100 || room.h < 70 ? '11px' : '13px');
        label.textContent = room.name.toUpperCase();
        textGroup.appendChild(label);

        if (room.h > 70) {
          const dims = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          dims.setAttribute('class', 'svg-room-dim');
          dims.setAttribute('y', 10);
          dims.setAttribute('fill', app.viewMode === 'blueprint' ? '#93c5fd' : '#475569');
          dims.textContent = room.points ? `${areaM} m²` : `${wM} × ${hM} m (${areaM} m²)`;
          textGroup.appendChild(dims);
        }

        group.appendChild(textGroup);
        this.roomsGroup.appendChild(group);
      });
    }

    renderVastuOverlay() {
      if (!this.vastuOverlayGroup) return;
      this.vastuOverlayGroup.innerHTML = '';
      if (!app.showVastuOverlay) return;

      const minX = 135, maxX = 485, minY = 360, maxY = 830;
      const midX1 = 250, midX2 = 350;
      const midY1 = 510, midY2 = 630;

      const sectors = [
        // Top row (North)
        { id: 'vayavya', name: 'NW वायव्य', elem: 'Vayu (Air)', x: minX, y: minY, w: midX1 - minX, h: midY1 - minY, fill: 'rgba(5, 150, 105, 0.12)', stroke: '#059669' },
        { id: 'uttara', name: 'N उत्तर', elem: 'Kubera (Wealth)', x: midX1, y: minY, w: midX2 - midX1, h: midY1 - minY, fill: 'rgba(14, 165, 233, 0.12)', stroke: '#0ea5e9' },
        { id: 'ishanya', name: 'NE ईशान्य', elem: 'Jal (Pooja/Water)', x: midX2, y: minY, w: maxX - midX2, h: midY1 - minY, fill: 'rgba(2, 132, 199, 0.18)', stroke: '#0284c7' },

        // Middle row
        { id: 'pashchim', name: 'W पश्चिम', elem: 'Varuna', x: minX, y: midY1, w: midX1 - minX, h: midY2 - midY1, fill: 'rgba(100, 116, 139, 0.12)', stroke: '#64748b' },
        { id: 'brahmastan', name: 'ब्रह्मस्थान CENTER', elem: 'Akash (Open Space)', x: midX1, y: midY1, w: midX2 - midX1, h: midY2 - midY1, fill: 'rgba(245, 158, 11, 0.18)', stroke: '#f59e0b' },
        { id: 'purva', name: 'E पूर्व', elem: 'Surya (Indra)', x: midX2, y: midY1, w: maxX - midX2, h: midY2 - midY1, fill: 'rgba(236, 72, 153, 0.12)', stroke: '#ec4899' },

        // Bottom row (South)
        { id: 'nairutya', name: 'SW नैऋत्य', elem: 'Prithvi (Safe/Almirah)', x: minX, y: midY2, w: midX1 - minX, h: maxY - midY2, fill: 'rgba(124, 58, 237, 0.16)', stroke: '#7c3aed' },
        { id: 'dakshin', name: 'S दक्षिण', elem: 'Yama', x: midX1, y: midY2, w: midX2 - midX1, h: maxY - midY2, fill: 'rgba(185, 28, 28, 0.12)', stroke: '#b91c1c' },
        { id: 'agneya', name: 'SE आग्नेय', elem: 'Agni (Fire/Kitchen)', x: midX2, y: midY2, w: maxX - midX2, h: maxY - midY2, fill: 'rgba(234, 88, 12, 0.18)', stroke: '#ea580c' },
      ];

      sectors.forEach(sec => {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'svg-vastu-overlay');

        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', sec.x);
        rect.setAttribute('y', sec.y);
        rect.setAttribute('width', sec.w);
        rect.setAttribute('height', sec.h);
        rect.setAttribute('fill', sec.fill);
        rect.setAttribute('stroke', sec.stroke);
        rect.setAttribute('stroke-width', '1.5');
        rect.setAttribute('stroke-dasharray', '5 4');
        rect.setAttribute('class', 'vastu-zone-sector');
        g.appendChild(rect);

        const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        txt.setAttribute('x', sec.x + sec.w / 2);
        txt.setAttribute('y', sec.y + 18);
        txt.setAttribute('fill', sec.stroke);
        txt.setAttribute('font-size', '11');
        txt.setAttribute('class', 'vastu-zone-title');
        txt.textContent = sec.name;
        g.appendChild(txt);

        const sub = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        sub.setAttribute('x', sec.x + sec.w / 2);
        sub.setAttribute('y', sec.y + 30);
        sub.setAttribute('fill', sec.stroke);
        sub.setAttribute('font-size', '8.5');
        sub.setAttribute('class', 'vastu-zone-subtitle');
        sub.textContent = sec.elem;
        g.appendChild(sub);

        this.vastuOverlayGroup.appendChild(g);
      });
    }

    renderItems() {
      if (!this.fixturesGroup) return;
      this.fixturesGroup.innerHTML = '';
      if (!app.showItems || !app.state.items) return;

      app.state.items.forEach(item => {
        const isSelected = app.selected && app.selected.type === 'item' && app.selected.id === item.id;
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', `svg-item-group ${isSelected ? 'selected' : ''}`);
        g.setAttribute('data-id', item.id);
        g.setAttribute('data-type', 'item');

        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', item.x);
        rect.setAttribute('y', item.y);
        rect.setAttribute('width', item.w);
        rect.setAttribute('height', item.h);
        rect.setAttribute('rx', '3');
        rect.setAttribute('fill', item.color || '#f59e0b');
        rect.setAttribute('stroke', isSelected ? 'var(--accent-blue)' : '#334155');
        rect.setAttribute('stroke-width', isSelected ? '2.5' : '1.5');
        g.appendChild(rect);

        const cx = item.x + item.w / 2;
        const cy = item.y + item.h / 2;

        if (item.category === 'pooja') {
          const icon = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          icon.setAttribute('x', cx);
          icon.setAttribute('y', cy - 2);
          icon.setAttribute('font-size', '10');
          icon.setAttribute('text-anchor', 'middle');
          icon.textContent = '🛕';
          g.appendChild(icon);

          const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          lbl.setAttribute('x', cx);
          lbl.setAttribute('y', cy + 9);
          lbl.setAttribute('class', 'svg-item-label');
          lbl.setAttribute('font-size', '7');
          lbl.setAttribute('fill', '#78350f');
          lbl.textContent = 'DEVARA';
          g.appendChild(lbl);
        } else if (item.category === 'storage') {
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', item.x);
          line.setAttribute('y1', cy);
          line.setAttribute('x2', item.x + item.w);
          line.setAttribute('y2', cy);
          line.setAttribute('stroke', '#ffffff');
          line.setAttribute('stroke-width', '1');
          line.setAttribute('stroke-dasharray', '2 2');
          g.appendChild(line);

          const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          lbl.setAttribute('x', cx);
          lbl.setAttribute('y', cy - 3);
          lbl.setAttribute('class', 'svg-item-label');
          lbl.setAttribute('font-size', '7.5');
          lbl.setAttribute('fill', '#4c1d95');
          lbl.textContent = 'CABBAD';
          g.appendChild(lbl);
        } else if (item.category === 'work') {
          const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          dot.setAttribute('cx', cx);
          dot.setAttribute('cy', item.y + item.h + 5);
          dot.setAttribute('r', '3.5');
          dot.setAttribute('fill', '#06b6d4');
          g.appendChild(dot);

          const icon = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          icon.setAttribute('x', cx);
          icon.setAttribute('y', cy);
          icon.setAttribute('font-size', '9');
          icon.setAttribute('text-anchor', 'middle');
          icon.textContent = '💻';
          g.appendChild(icon);

          const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          lbl.setAttribute('x', cx);
          lbl.setAttribute('y', cy + 9);
          lbl.setAttribute('class', 'svg-item-label');
          lbl.setAttribute('font-size', '6.5');
          lbl.setAttribute('fill', '#164e63');
          lbl.textContent = 'DESK';
          g.appendChild(lbl);
        } else if (item.category === 'entertainment') {
          const screen = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          screen.setAttribute('x', item.x + 3);
          screen.setAttribute('y', item.y + 6);
          screen.setAttribute('width', Math.max(2, item.w - 6));
          screen.setAttribute('height', Math.max(2, item.h - 12));
          screen.setAttribute('fill', '#be185d');
          screen.setAttribute('rx', '1');
          g.appendChild(screen);

          const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          lbl.setAttribute('x', cx);
          lbl.setAttribute('y', cy + 3);
          lbl.setAttribute('class', 'svg-item-label');
          lbl.setAttribute('font-size', '7');
          lbl.setAttribute('fill', '#ffffff');
          lbl.textContent = '📺 TV';
          g.appendChild(lbl);
        } else if (item.id === 'item_gas_stove') {
          const b1 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          b1.setAttribute('cx', item.x + item.w * 0.3);
          b1.setAttribute('cy', cy);
          b1.setAttribute('r', '4');
          b1.setAttribute('fill', '#ef4444');
          g.appendChild(b1);

          const b2 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          b2.setAttribute('cx', item.x + item.w * 0.7);
          b2.setAttribute('cy', cy);
          b2.setAttribute('r', '4');
          b2.setAttribute('fill', '#ef4444');
          g.appendChild(b2);

          const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          lbl.setAttribute('x', cx);
          lbl.setAttribute('y', item.y + item.h - 3);
          lbl.setAttribute('class', 'svg-item-label');
          lbl.setAttribute('font-size', '6');
          lbl.setAttribute('fill', '#7f1d1d');
          lbl.textContent = '🔥 AGNI';
          g.appendChild(lbl);
        } else if (item.id === 'item_kitchen_sink') {
          const inner = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          inner.setAttribute('x', item.x + 4);
          inner.setAttribute('y', item.y + 4);
          inner.setAttribute('width', Math.max(2, item.w - 14));
          inner.setAttribute('height', Math.max(2, item.h - 8));
          inner.setAttribute('fill', '#bae6fd');
          inner.setAttribute('rx', '1');
          g.appendChild(inner);

          const tap = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          tap.setAttribute('cx', item.x + item.w - 6);
          tap.setAttribute('cy', cy);
          tap.setAttribute('r', '2.5');
          tap.setAttribute('fill', '#0284c7');
          g.appendChild(tap);

          const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          lbl.setAttribute('x', cx - 3);
          lbl.setAttribute('y', cy + 3);
          lbl.setAttribute('class', 'svg-item-label');
          lbl.setAttribute('font-size', '6');
          lbl.setAttribute('fill', '#0369a1');
          lbl.textContent = '🚰 SINK';
          g.appendChild(lbl);
        } else if (item.category === 'disposal') {
          const icon = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          icon.setAttribute('x', cx);
          icon.setAttribute('y', cy + 3);
          icon.setAttribute('font-size', '9');
          icon.setAttribute('text-anchor', 'middle');
          icon.textContent = '🗑️';
          g.appendChild(icon);
        } else if (item.category === 'furniture') {
          if (item.name.toLowerCase().includes('bed')) {
            const p1 = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            p1.setAttribute('x', item.x + 6);
            p1.setAttribute('y', item.y + item.h - 16);
            p1.setAttribute('width', Math.max(4, item.w / 2 - 9));
            p1.setAttribute('height', '10');
            p1.setAttribute('rx', '2');
            p1.setAttribute('fill', '#ffffff');
            p1.setAttribute('opacity', '0.85');
            g.appendChild(p1);

            const p2 = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            p2.setAttribute('x', item.x + item.w / 2 + 3);
            p2.setAttribute('y', item.y + item.h - 16);
            p2.setAttribute('width', Math.max(4, item.w / 2 - 9));
            p2.setAttribute('height', '10');
            p2.setAttribute('rx', '2');
            p2.setAttribute('fill', '#ffffff');
            p2.setAttribute('opacity', '0.85');
            g.appendChild(p2);

            const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            lbl.setAttribute('x', cx);
            lbl.setAttribute('y', item.y + 20);
            lbl.setAttribute('class', 'svg-item-label');
            lbl.setAttribute('font-size', '8');
            lbl.setAttribute('fill', '#78350f');
            lbl.textContent = 'BED';
            g.appendChild(lbl);
          } else {
            const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            lbl.setAttribute('x', cx);
            lbl.setAttribute('y', cy + 3);
            lbl.setAttribute('class', 'svg-item-label');
            lbl.setAttribute('font-size', '7.5');
            lbl.setAttribute('fill', '#0f172a');
            lbl.textContent = item.name.slice(0, 10).toUpperCase();
            g.appendChild(lbl);
          }
        } else {
          const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          lbl.setAttribute('x', cx);
          lbl.setAttribute('y', cy + 3);
          lbl.setAttribute('class', 'svg-item-label');
          lbl.setAttribute('font-size', '7.5');
          lbl.setAttribute('fill', '#0f172a');
          lbl.textContent = item.name.slice(0, 10).toUpperCase();
          g.appendChild(lbl);
        }

        this.fixturesGroup.appendChild(g);
      });
    }

    renderDoors() {
      this.doorsGroup.innerHTML = '';
      app.state.doors.forEach(door => {
        const room = app.getRoom(door.roomId);
        if (!room) return;

        const isSelected = app.selected && app.selected.type === 'door' && app.selected.id === door.id;
        const coords = this.getWallElementCoords(room, door.wall, door.offset, door.width);
        if (!coords) return;

        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('class', `svg-door-group ${isSelected ? 'selected' : ''}`);
        group.setAttribute('data-id', door.id);
        group.setAttribute('data-type', 'door');

        // Draw door opening sill / gap
        const sill = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        sill.setAttribute('x1', coords.x1);
        sill.setAttribute('y1', coords.y1);
        sill.setAttribute('x2', coords.x2);
        sill.setAttribute('y2', coords.y2);
        sill.setAttribute('class', 'svg-door-sill');
        sill.setAttribute('stroke-width', '4');
        group.appendChild(sill);

        if (door.type === 'opening') {
          // Open archway: dashed line
          const archLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          archLine.setAttribute('x1', coords.x1);
          archLine.setAttribute('y1', coords.y1);
          archLine.setAttribute('x2', coords.x2);
          archLine.setAttribute('y2', coords.y2);
          archLine.setAttribute('stroke', '#10b981');
          archLine.setAttribute('stroke-width', '3');
          archLine.setAttribute('stroke-dasharray', '4 4');
          group.appendChild(archLine);
        } else if (door.type === 'sliding') {
          // Sliding Door: Double parallel offset lines
          const dx = coords.x2 - coords.x1;
          const dy = coords.y2 - coords.y1;
          const len = Math.hypot(dx, dy);
          const nx = (-dy / len) * 3;
          const ny = (dx / len) * 3;

          const s1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          s1.setAttribute('x1', coords.x1 + nx);
          s1.setAttribute('y1', coords.y1 + ny);
          s1.setAttribute('x2', coords.x1 + dx * 0.6 + nx);
          s1.setAttribute('y2', coords.y1 + dy * 0.6 + ny);
          s1.setAttribute('stroke', '#ef4444');
          s1.setAttribute('stroke-width', '3');
          group.appendChild(s1);

          const s2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          s2.setAttribute('x1', coords.x1 + dx * 0.4 - nx);
          s2.setAttribute('y1', coords.y1 + dy * 0.4 - ny);
          s2.setAttribute('x2', coords.x2 - nx);
          s2.setAttribute('y2', coords.y2 - ny);
          s2.setAttribute('stroke', '#ef4444');
          s2.setAttribute('stroke-width', '3');
          group.appendChild(s2);
        } else {
          // Standard Single Swing Door: Leaf + Arc Swing
          const swingArc = this.buildDoorSwingPath(coords, door.wall, door.width, door.swing);
          if (swingArc) {
            const arcPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            arcPath.setAttribute('d', swingArc.arcPath);
            arcPath.setAttribute('class', 'svg-door-arc');
            group.appendChild(arcPath);

            const leafLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            leafLine.setAttribute('x1', swingArc.hingeX);
            leafLine.setAttribute('y1', swingArc.hingeY);
            leafLine.setAttribute('x2', swingArc.leafEndX);
            leafLine.setAttribute('y2', swingArc.leafEndY);
            leafLine.setAttribute('class', 'svg-door-leaf');
            group.appendChild(leafLine);
          }
        }

        // Invisible thicker hit-box for easy clicking
        const hitbox = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        hitbox.setAttribute('x1', coords.x1);
        hitbox.setAttribute('y1', coords.y1);
        hitbox.setAttribute('x2', coords.x2);
        hitbox.setAttribute('y2', coords.y2);
        hitbox.setAttribute('stroke', 'transparent');
        hitbox.setAttribute('stroke-width', '24');
        group.appendChild(hitbox);

        this.doorsGroup.appendChild(group);
      });
    }

    renderWindows() {
      this.windowsGroup.innerHTML = '';
      app.state.windows.forEach(win => {
        const room = app.getRoom(win.roomId);
        if (!room) return;

        const isSelected = app.selected && app.selected.type === 'window' && app.selected.id === win.id;
        const coords = this.getWallElementCoords(room, win.wall, win.offset, win.width);
        if (!coords) return;

        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('class', `svg-window-group ${isSelected ? 'selected' : ''}`);
        group.setAttribute('data-id', win.id);
        group.setAttribute('data-type', 'window');

        // Draw window outer frame rect (thickness = 6px)
        const isHorizontal = win.wall === 'top' || win.wall === 'bottom';
        const frameW = isHorizontal ? win.width : 8;
        const frameH = isHorizontal ? 8 : win.width;
        const frameX = isHorizontal ? coords.x1 : coords.x1 - 4;
        const frameY = isHorizontal ? coords.y1 - 4 : coords.y1;

        const frame = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        frame.setAttribute('x', frameX);
        frame.setAttribute('y', frameY);
        frame.setAttribute('width', frameW);
        frame.setAttribute('height', frameH);
        frame.setAttribute('class', 'svg-window-frame');
        group.appendChild(frame);

        // Center glass line
        const glass = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        glass.setAttribute('x1', coords.x1);
        glass.setAttribute('y1', coords.y1);
        glass.setAttribute('x2', coords.x2);
        glass.setAttribute('y2', coords.y2);
        glass.setAttribute('class', 'svg-window-glass');
        group.appendChild(glass);

        // Invisible hit-box
        const hitbox = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        hitbox.setAttribute('x1', coords.x1);
        hitbox.setAttribute('y1', coords.y1);
        hitbox.setAttribute('x2', coords.x2);
        hitbox.setAttribute('y2', coords.y2);
        hitbox.setAttribute('stroke', 'transparent');
        hitbox.setAttribute('stroke-width', '24');
        group.appendChild(hitbox);

        this.windowsGroup.appendChild(group);
      });
    }

    renderHandles() {
      this.handlesGroup.innerHTML = '';
      if (!app.selected) return;

      if (app.selected.type === 'room') {
        const room = app.getRoom(app.selected.id);
        if (!room) return;

        if (room.points && room.points.length >= 3) {
          room.points.forEach((p, idx) => {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', p[0]);
            circle.setAttribute('cy', p[1]);
            circle.setAttribute('r', '6.5');
            circle.setAttribute('class', 'svg-handle svg-vertex-handle');
            circle.setAttribute('data-vertex-idx', idx);
            this.handlesGroup.appendChild(circle);
          });
          return;
        }

        const handlePositions = [
          { name: 'nw', x: room.x, y: room.y, cursor: 'nwse-resize' },
          { name: 'n',  x: room.x + room.w / 2, y: room.y, cursor: 'ns-resize' },
          { name: 'ne', x: room.x + room.w, y: room.y, cursor: 'nesw-resize' },
          { name: 'e',  x: room.x + room.w, y: room.y + room.h / 2, cursor: 'ew-resize' },
          { name: 'se', x: room.x + room.w, y: room.y + room.h, cursor: 'nwse-resize' },
          { name: 's',  x: room.x + room.w / 2, y: room.y + room.h, cursor: 'ns-resize' },
          { name: 'sw', x: room.x, y: room.y + room.h, cursor: 'nesw-resize' },
          { name: 'w',  x: room.x, y: room.y + room.h / 2, cursor: 'ew-resize' }
        ];

        handlePositions.forEach(h => {
          const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          circle.setAttribute('cx', h.x);
          circle.setAttribute('cy', h.y);
          circle.setAttribute('r', '5.5');
          circle.setAttribute('class', 'svg-handle');
          circle.setAttribute('data-handle', h.name);
          circle.style.cursor = h.cursor;
          this.handlesGroup.appendChild(circle);
        });
      }

      if (app.selected.type === 'item') {
        const item = app.getItem(app.selected.id);
        if (!item) return;

        const handles = [
          { name: 'nw', x: item.x, y: item.y, cursor: 'nwse-resize' },
          { name: 'ne', x: item.x + item.w, y: item.y, cursor: 'nesw-resize' },
          { name: 'se', x: item.x + item.w, y: item.y + item.h, cursor: 'nwse-resize' },
          { name: 'sw', x: item.x, y: item.y + item.h, cursor: 'nesw-resize' }
        ];

        handles.forEach(h => {
          const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          circle.setAttribute('cx', h.x);
          circle.setAttribute('cy', h.y);
          circle.setAttribute('r', '5');
          circle.setAttribute('class', 'svg-handle');
          circle.setAttribute('data-item-handle', h.name);
          circle.style.cursor = h.cursor;
          this.handlesGroup.appendChild(circle);
        });
      }
    }

    // Math helper to get wall element coordinates (x1,y1) to (x2,y2)
    getWallElementCoords(room, wall, offset, width) {
      const off = Math.max(0, offset);
      const w = width;

      switch (wall) {
        case 'top':
          return {
            x1: room.x + off,
            y1: room.y,
            x2: room.x + off + w,
            y2: room.y
          };
        case 'bottom':
          return {
            x1: room.x + off,
            y1: room.y + room.h,
            x2: room.x + off + w,
            y2: room.y + room.h
          };
        case 'left':
          return {
            x1: room.x,
            y1: room.y + off,
            x2: room.x,
            y2: room.y + off + w
          };
        case 'right':
          return {
            x1: room.x + room.w,
            y1: room.y + off,
            x2: room.x + room.w,
            y2: room.y + off + w
          };
        default:
          return null;
      }
    }

    // Door swing arc path generation
    buildDoorSwingPath(coords, wall, width, swing) {
      // Hinge is at (x1, y1) for inward-left / outward-left, or at (x2, y2) for inward-right / outward-right
      const isRightHinged = swing.includes('right');
      const isOutward = swing.includes('outward');

      let hx = isRightHinged ? coords.x2 : coords.x1;
      let hy = isRightHinged ? coords.y2 : coords.y1;
      let closedX = isRightHinged ? coords.x1 : coords.x2;
      let closedY = isRightHinged ? coords.y1 : coords.y2;

      let openAngle = 0;
      let closedAngle = 0;

      // Determine angles relative to hinge
      if (wall === 'top') {
        if (!isRightHinged) {
          closedAngle = 0;
          openAngle = isOutward ? -90 : 90;
        } else {
          closedAngle = 180;
          openAngle = isOutward ? -90 : 90;
        }
      } else if (wall === 'bottom') {
        if (!isRightHinged) {
          closedAngle = 0;
          openAngle = isOutward ? 90 : -90;
        } else {
          closedAngle = 180;
          openAngle = isOutward ? 90 : -90;
        }
      } else if (wall === 'left') {
        if (!isRightHinged) {
          closedAngle = 90;
          openAngle = isOutward ? 180 : 0;
        } else {
          closedAngle = 270;
          openAngle = isOutward ? 180 : 0;
        }
      } else if (wall === 'right') {
        if (!isRightHinged) {
          closedAngle = 90;
          openAngle = isOutward ? 0 : 180;
        } else {
          closedAngle = 270;
          openAngle = isOutward ? 0 : 180;
        }
      }

      const radOpen = (openAngle * Math.PI) / 180;
      const leafEndX = hx + Math.cos(radOpen) * width;
      const leafEndY = hy + Math.sin(radOpen) * width;

      const sweepFlag = (openAngle > closedAngle && openAngle - closedAngle < 180) || (closedAngle - openAngle > 180) ? 1 : 0;
      const arcPath = `M ${closedX} ${closedY} A ${width} ${width} 0 0 ${sweepFlag} ${leafEndX} ${leafEndY}`;

      return {
        hingeX: hx,
        hingeY: hy,
        leafEndX,
        leafEndY,
        arcPath
      };
    }

    updateSummaryCounters() {
      const roomCountEl = document.getElementById('statRoomCount');
      const doorCountEl = document.getElementById('statDoorCount');
      const winCountEl = document.getElementById('statWinCount');
      const itemCountEl = document.getElementById('statItemCount');
      const areaEl = document.getElementById('statTotalArea');

      if (roomCountEl) roomCountEl.textContent = app.state.rooms.length;
      if (doorCountEl) doorCountEl.textContent = app.state.doors.length;
      if (winCountEl) winCountEl.textContent = app.state.windows.length;
      if (itemCountEl) itemCountEl.textContent = (app.state.items || []).length;

      if (areaEl) {
        let totalSqM = 0;
        app.state.rooms.forEach(r => {
          totalSqM += parseFloat(app.getRoomArea(r));
        });
        areaEl.textContent = `${totalSqM.toFixed(1)} m²`;
      }
    }
  }

  // --- UI Controller & Inspector ---
  class UIController {
    constructor(renderer) {
      this.renderer = renderer;
      this.initEvents();
      this.initInspector();
      this.updateRoomsSidebarList();
      this.checkServerSync();
    }

    initEvents() {
      const canvasEl = document.getElementById('floorCanvas');
      const container = document.getElementById('canvasContainer');

      // Mouse down on canvas
      canvasEl.addEventListener('mousedown', (e) => this.onMouseDown(e));
      window.addEventListener('mousemove', (e) => this.onMouseMove(e));
      window.addEventListener('mouseup', (e) => this.onMouseUp(e));

      // Zoom via wheel
      container.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 1.1 : 0.9;
        const rect = container.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const newZoom = Math.max(0.2, Math.min(4, app.zoom * delta));
        app.pan.x = mouseX - (mouseX - app.pan.x) * (newZoom / app.zoom);
        app.pan.y = mouseY - (mouseY - app.pan.y) * (newZoom / app.zoom);
        app.zoom = newZoom;
        this.updateZoomDisplay();
        this.renderer.render();
      }, { passive: false });

      // Keyboard Shortcuts
      window.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

        if (e.key === 'Delete' || e.key === 'Backspace') {
          e.preventDefault();
          this.deleteSelected();
        } else if (e.key === 'Escape') {
          app.selected = null;
          this.renderer.render();
          this.renderInspector();
          this.updateRoomsSidebarList();
        } else if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
          e.preventDefault();
          if (e.shiftKey) {
            if (app.redo()) this.onStateChanged();
          } else {
            if (app.undo()) this.onStateChanged();
          }
        } else if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
          e.preventDefault();
          if (app.redo()) this.onStateChanged();
        } else if (e.key === ' ' && !app.isPanning) {
          container.classList.add('panning');
        }
      });

      window.addEventListener('keyup', (e) => {
        if (e.key === ' ') {
          container.classList.remove('panning');
        }
      });

      // Header Actions
      document.getElementById('btnUndo').addEventListener('click', () => {
        if (app.undo()) this.onStateChanged();
      });
      document.getElementById('btnRedo').addEventListener('click', () => {
        if (app.redo()) this.onStateChanged();
      });
      document.getElementById('btnZoomIn').addEventListener('click', () => {
        app.zoom = Math.min(4, app.zoom * 1.2);
        this.updateZoomDisplay();
        this.renderer.render();
      });
      document.getElementById('btnZoomOut').addEventListener('click', () => {
        app.zoom = Math.max(0.2, app.zoom / 1.2);
        this.updateZoomDisplay();
        this.renderer.render();
      });
      document.getElementById('btnZoomReset').addEventListener('click', () => {
        app.zoom = 1;
        app.pan = { x: 40, y: 20 };
        this.updateZoomDisplay();
        this.renderer.render();
      });

      // View Mode buttons
      document.querySelectorAll('.mode-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.id === 'btnWalkthrough') return;
          if (btn.dataset.mode === '3d') {
            const enabled = btn.classList.toggle('active');
            document.getElementById('canvasContainer').classList.toggle('isometric-preview', enabled);
            return;
          }
          document.querySelectorAll('.mode-pill').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          app.viewMode = btn.dataset.mode;
          if (app.viewMode === 'blueprint') {
            document.body.classList.add('theme-blueprint');
          } else {
            document.body.classList.remove('theme-blueprint');
          }
          this.renderer.render();
        });
      });

      const northOffset = document.getElementById('northOffset');
      northOffset.addEventListener('input', () => {
        const degrees = Number(northOffset.value);
        document.querySelector('.compass-arrow').style.transform = `rotate(${degrees}deg)`;
        document.getElementById('northOffsetValue').textContent = `${degrees}°`;
      });

      // Sidebar Tabs
      document.querySelectorAll('.sidebar-tabs .tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.sidebar-tabs .tab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const tab = btn.dataset.tab;
          document.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');
          const activePanel = document.getElementById(`panel-${tab}`);
          if (activePanel) activePanel.style.display = 'block';
        });
      });

      // Palette Add Room Buttons
      document.querySelectorAll('.palette-item-btn[data-room-kind]').forEach(btn => {
        btn.addEventListener('click', () => {
          const kind = btn.dataset.roomKind;
          const name = btn.querySelector('.item-name').textContent;
          const w = parseInt(btn.dataset.w || '200', 10);
          const h = parseInt(btn.dataset.h || '200', 10);
          this.addRoom(name, kind, w, h);
        });
      });

      // Palette Add L-Passage Button
      document.getElementById('btnAddLPassage')?.addEventListener('click', () => {
        this.addLPassage('Walking Area / Common Passage');
      });

      // Palette Add Door Buttons
      document.querySelectorAll('.door-card[data-door-type]').forEach(btn => {
        btn.addEventListener('click', () => {
          const type = btn.dataset.doorType;
          const width = parseInt(btn.dataset.width || '45', 10);
          this.addDoor(type, width);
        });
      });

      // Palette Add Window Buttons
      document.querySelectorAll('.window-card[data-win-type]').forEach(btn => {
        btn.addEventListener('click', () => {
          const type = btn.dataset.winType;
          const width = parseInt(btn.dataset.width || '50', 10);
          this.addWindow(type, width);
        });
      });

      // Vastu & Items Toggles & Palette
      document.getElementById('btnToggleVastu')?.addEventListener('click', (e) => {
        app.showVastuOverlay = !app.showVastuOverlay;
        e.currentTarget.classList.toggle('active', app.showVastuOverlay);
        this.renderer.render();
        this.showToast(app.showVastuOverlay ? '🧭 Vastu Shastra 8-Zone overlay enabled' : 'Vastu overlay hidden');
      });

      document.getElementById('btnToggleItems')?.addEventListener('click', (e) => {
        app.showItems = !app.showItems;
        e.currentTarget.classList.toggle('active', app.showItems);
        this.renderer.render();
      });

      document.querySelectorAll('.vastu-item-card[data-vastu-key]').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.vastuKey;
          this.selectOrAddVastuItem(key);
        });
      });

      // Save Files & Export Buttons
      document.getElementById('btnSaveAll').addEventListener('click', () => this.saveToFiles());
      document.getElementById('btnExportJson').addEventListener('click', () => this.openExportModal('json'));
      document.getElementById('btnExportSvg').addEventListener('click', () => this.exportSvgFile());
      document.getElementById('btnImportJson').addEventListener('click', () => this.openImportModal());

      // Modal Close Buttons
      document.querySelectorAll('.modal-close-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
        });
      });
    }

    selectOrAddVastuItem(key) {
      if (!app.state.items) app.state.items = [];
      const targetId = key.startsWith('item_') ? key : `item_${key}`;
      const existing = app.state.items.find(i => i.id === targetId);

      if (existing) {
        app.selected = { type: 'item', id: existing.id };
        this.onStateChanged();
        this.showToast(`Selected ${existing.name}`);
        return;
      }

      // Find in presets
      const preset = (INITIAL_STATE.items || []).find(i => i.id === targetId);
      if (preset) {
        const newItem = JSON.parse(JSON.stringify(preset));
        app.state.items.push(newItem);
        app.selected = { type: 'item', id: newItem.id };
        app.pushHistory();
        this.onStateChanged();
        this.showToast(`Added ${newItem.name}`);
      }
    }

    onMouseDown(e) {
      const container = document.getElementById('canvasContainer');
      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Space key pressed or middle mouse button -> pan
      if (e.spaceKey || e.button === 1 || e.shiftKey && e.button === 0 && e.target.id === 'canvasBgRect') {
        app.isPanning = true;
        app.dragAction = { type: 'pan', startX: e.clientX, startY: e.clientY, initPanX: app.pan.x, initPanY: app.pan.y };
        return;
      }

      // Check if clicked on a polygon vertex handle
      const vertexEl = e.target.closest('[data-vertex-idx]');
      if (vertexEl && app.selected && app.selected.type === 'room') {
        const room = app.getRoom(app.selected.id);
        const idx = parseInt(vertexEl.dataset.vertexIdx, 10);
        if (room && room.points && room.points[idx]) {
          app.dragAction = {
            type: 'move-vertex',
            roomId: room.id,
            vertexIdx: idx,
            startX: (mouseX - app.pan.x) / app.zoom,
            startY: (mouseY - app.pan.y) / app.zoom,
            origPoint: [room.points[idx][0], room.points[idx][1]]
          };
          return;
        }
      }

      // Check if clicked on a resize handle
      const handleEl = e.target.closest('[data-handle]');
      if (handleEl && app.selected && app.selected.type === 'room') {
        const room = app.getRoom(app.selected.id);
        if (room) {
          app.dragAction = {
            type: 'resize',
            handle: handleEl.dataset.handle,
            startX: (mouseX - app.pan.x) / app.zoom,
            startY: (mouseY - app.pan.y) / app.zoom,
            origX: room.x,
            origY: room.y,
            origW: room.w,
            origH: room.h
          };
          return;
        }
      }

      // Check if clicked on door
      const doorEl = e.target.closest('[data-type="door"]');
      if (doorEl) {
        const doorId = doorEl.dataset.id;
        const door = app.getDoor(doorId);
        app.selected = { type: 'door', id: doorId };
        this.renderer.render();
        this.renderInspector();
        this.updateRoomsSidebarList();

        app.dragAction = {
          type: 'drag-door',
          doorId,
          startX: (mouseX - app.pan.x) / app.zoom,
          startY: (mouseY - app.pan.y) / app.zoom,
          origOffset: door ? door.offset : 0
        };
        return;
      }

      // Check if clicked on window
      const winEl = e.target.closest('[data-type="window"]');
      if (winEl) {
        const winId = winEl.dataset.id;
        const win = app.getWindow(winId);
        app.selected = { type: 'window', id: winId };
        this.renderer.render();
        this.renderInspector();
        this.updateRoomsSidebarList();

        app.dragAction = {
          type: 'drag-window',
          winId,
          startX: (mouseX - app.pan.x) / app.zoom,
          startY: (mouseY - app.pan.y) / app.zoom,
          origOffset: win ? win.offset : 0
        };
        return;
      }

      // Check if clicked on item resize handle
      const itemHandleEl = e.target.closest('[data-item-handle]');
      if (itemHandleEl && app.selected && app.selected.type === 'item') {
        const item = app.getItem(app.selected.id);
        if (item) {
          app.dragAction = {
            type: 'resize-item',
            handle: itemHandleEl.dataset.itemHandle,
            itemId: item.id,
            startX: (mouseX - app.pan.x) / app.zoom,
            startY: (mouseY - app.pan.y) / app.zoom,
            origX: item.x,
            origY: item.y,
            origW: item.w,
            origH: item.h
          };
          return;
        }
      }

      // Check if clicked on furniture item
      const itemEl = e.target.closest('[data-type="item"]');
      if (itemEl) {
        const itemId = itemEl.dataset.id;
        const item = app.getItem(itemId);
        app.selected = { type: 'item', id: itemId };
        this.renderer.render();
        this.renderInspector();
        this.updateRoomsSidebarList();

        app.dragAction = {
          type: 'drag-item',
          itemId,
          startX: (mouseX - app.pan.x) / app.zoom,
          startY: (mouseY - app.pan.y) / app.zoom,
          origX: item ? item.x : 0,
          origY: item ? item.y : 0
        };
        return;
      }

      // Check if clicked on room
      const roomEl = e.target.closest('[data-type="room"]');
      if (roomEl) {
        const roomId = roomEl.dataset.id;
        const room = app.getRoom(roomId);
        app.selected = { type: 'room', id: roomId };
        this.renderer.render();
        this.renderInspector();
        this.updateRoomsSidebarList();

        app.dragAction = {
          type: 'move-room',
          roomId,
          startX: (mouseX - app.pan.x) / app.zoom,
          startY: (mouseY - app.pan.y) / app.zoom,
          origX: room ? room.x : 0,
          origY: room ? room.y : 0,
          origPoints: room && room.points ? JSON.parse(JSON.stringify(room.points)) : null
        };
        return;
      }

      // Clicked on empty canvas background -> deselect & start panning
      if (e.target.id === 'canvasBgRect' || e.target.id === 'floorCanvas') {
        app.selected = null;
        this.renderer.render();
        this.renderInspector();
        this.updateRoomsSidebarList();

        app.isPanning = true;
        app.dragAction = { type: 'pan', startX: e.clientX, startY: e.clientY, initPanX: app.pan.x, initPanY: app.pan.y };
      }
    }

    onMouseMove(e) {
      const container = document.getElementById('canvasContainer');
      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Update cursor coordinates display in status bar
      const canvasX = Math.round((mouseX - app.pan.x) / app.zoom);
      const canvasY = Math.round((mouseY - app.pan.y) / app.zoom);
      const coordEl = document.getElementById('statusCoords');
      if (coordEl) {
        coordEl.innerHTML = `X: <strong>${canvasX}</strong> Y: <strong>${canvasY}</strong> (${app.toMeters(canvasX)}m, ${app.toMeters(canvasY)}m)`;
      }

      if (!app.dragAction) return;

      const currWorldX = (mouseX - app.pan.x) / app.zoom;
      const currWorldY = (mouseY - app.pan.y) / app.zoom;
      const dx = currWorldX - app.dragAction.startX;
      const dy = currWorldY - app.dragAction.startY;

      if (app.dragAction.type === 'pan') {
        app.pan.x = app.dragAction.initPanX + (e.clientX - app.dragAction.startX);
        app.pan.y = app.dragAction.initPanY + (e.clientY - app.dragAction.startY);
        this.renderer.updateTransform();
      } else if (app.dragAction.type === 'move-vertex') {
        const room = app.getRoom(app.dragAction.roomId);
        if (room && room.points && room.points[app.dragAction.vertexIdx]) {
          const newPtX = app.snap(app.dragAction.origPoint[0] + dx);
          const newPtY = app.snap(app.dragAction.origPoint[1] + dy);
          room.points[app.dragAction.vertexIdx] = [newPtX, newPtY];
          let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
          room.points.forEach(p => {
            minX = Math.min(minX, p[0]);
            minY = Math.min(minY, p[1]);
            maxX = Math.max(maxX, p[0]);
            maxY = Math.max(maxY, p[1]);
          });
          room.x = minX;
          room.y = minY;
          room.w = maxX - minX;
          room.h = maxY - minY;
          this.renderer.render();
          this.updateInspectorFields();
        }
      } else if (app.dragAction.type === 'move-room') {
        const room = app.getRoom(app.dragAction.roomId);
        if (room) {
          const shiftX = app.snap(dx);
          const shiftY = app.snap(dy);
          room.x = app.dragAction.origX + shiftX;
          room.y = app.dragAction.origY + shiftY;
          if (app.dragAction.origPoints) {
            room.points = app.dragAction.origPoints.map(p => [p[0] + shiftX, p[1] + shiftY]);
          }
          this.renderer.render();
          this.updateInspectorFields();
        }
      } else if (app.dragAction.type === 'resize') {
        const room = app.getRoom(app.selected.id);
        if (room) {
          const h = app.dragAction.handle;
          let newX = app.dragAction.origX;
          let newY = app.dragAction.origY;
          let newW = app.dragAction.origW;
          let newH = app.dragAction.origH;

          if (h.includes('e')) newW = Math.max(40, app.snap(app.dragAction.origW + dx));
          if (h.includes('s')) newH = Math.max(40, app.snap(app.dragAction.origH + dy));
          if (h.includes('w')) {
            const snappedDx = app.snap(dx);
            newW = Math.max(40, app.dragAction.origW - snappedDx);
            newX = app.dragAction.origX + (app.dragAction.origW - newW);
          }
          if (h.includes('n')) {
            const snappedDy = app.snap(dy);
            newH = Math.max(40, app.dragAction.origH - snappedDy);
            newY = app.dragAction.origY + (app.dragAction.origH - newH);
          }

          room.x = newX;
          room.y = newY;
          room.w = newW;
          room.h = newH;
          this.renderer.render();
          this.updateInspectorFields();
        }
      } else if (app.dragAction.type === 'drag-door') {
        const door = app.getDoor(app.dragAction.doorId);
        const room = door ? app.getRoom(door.roomId) : null;
        if (door && room) {
          const isHorizontal = door.wall === 'top' || door.wall === 'bottom';
          const maxOffset = (isHorizontal ? room.w : room.h) - door.width;
          const delta = isHorizontal ? dx : dy;
          door.offset = Math.max(0, Math.min(maxOffset, app.snap(app.dragAction.origOffset + delta)));
          this.renderer.render();
          this.updateInspectorFields();
        }
      } else if (app.dragAction.type === 'drag-window') {
        const win = app.getWindow(app.dragAction.winId);
        const room = win ? app.getRoom(win.roomId) : null;
        if (win && room) {
          const isHorizontal = win.wall === 'top' || win.wall === 'bottom';
          const maxOffset = (isHorizontal ? room.w : room.h) - win.width;
          const delta = isHorizontal ? dx : dy;
          win.offset = Math.max(0, Math.min(maxOffset, app.snap(app.dragAction.origOffset + delta)));
          this.renderer.render();
          this.updateInspectorFields();
        }
      } else if (app.dragAction.type === 'drag-item') {
        const item = app.getItem(app.dragAction.itemId);
        if (item) {
          item.x = app.snap(app.dragAction.origX + dx);
          item.y = app.snap(app.dragAction.origY + dy);
          this.renderer.render();
          this.updateInspectorFields();
        }
      } else if (app.dragAction.type === 'resize-item') {
        const item = app.getItem(app.dragAction.itemId);
        if (item) {
          const h = app.dragAction.handle;
          const sX = app.snap(dx);
          const sY = app.snap(dy);
          if (h.includes('e')) item.w = Math.max(15, app.snap(app.dragAction.origW + sX));
          if (h.includes('s')) item.h = Math.max(15, app.snap(app.dragAction.origH + sY));
          if (h.includes('w')) {
            const newW = Math.max(15, app.snap(app.dragAction.origW - sX));
            item.x = app.dragAction.origX + (app.dragAction.origW - newW);
            item.w = newW;
          }
          if (h.includes('n')) {
            const newH = Math.max(15, app.snap(app.dragAction.origH - sY));
            item.y = app.dragAction.origY + (app.dragAction.origH - newH);
            item.h = newH;
          }
          this.renderer.render();
          this.updateInspectorFields();
        }
      }
    }

    onMouseUp(e) {
      if (app.dragAction) {
        if (['move-room', 'resize', 'drag-door', 'drag-window', 'move-vertex', 'drag-item', 'resize-item'].includes(app.dragAction.type)) {
          app.pushHistory();
          if (['drag-item', 'resize-item'].includes(app.dragAction.type)) {
            this.renderInspector();
          }
        }
        app.dragAction = null;
        app.isPanning = false;
        this.renderer.render();
      }
    }

    onStateChanged() {
      this.renderer.render();
      this.renderInspector();
      this.updateRoomsSidebarList();
    }

    updateZoomDisplay() {
      const zoomText = document.getElementById('zoomText');
      if (zoomText) zoomText.textContent = `${Math.round(app.zoom * 100)}%`;
    }

    // --- Add Elements ---
    addRoom(name, kind, w = 220, h = 200) {
      const id = 'r_' + Date.now().toString(36);
      // Place near canvas center
      const centerX = Math.round((-app.pan.x + 350) / app.zoom);
      const centerY = Math.round((-app.pan.y + 250) / app.zoom);

      const room = {
        id,
        name,
        kind,
        x: app.snap(centerX),
        y: app.snap(centerY),
        w: app.snap(w),
        h: app.snap(h),
        showDims: true,
        color: COLOR_MAP[kind] || '#ffe082'
      };

      app.state.rooms.push(room);
      app.selected = { type: 'room', id };
      app.pushHistory();
      this.onStateChanged();
      this.showToast(`Added ${name}`);
    }

    addLPassage(name = 'Walking Area / Passage') {
      const id = 'r_passage_' + Date.now().toString(36);
      const room = {
        id,
        name,
        kind: 'passage',
        shape: 'polygon',
        points: [
          [300, 512],
          [350, 512],
          [350, 578],
          [370, 578],
          [370, 620],
          [300, 620]
        ],
        x: 300,
        y: 512,
        w: 70,
        h: 108,
        showDims: true,
        color: '#e2e8f0'
      };

      app.state.rooms.push(room);
      app.selected = { type: 'room', id };
      app.pushHistory();
      this.onStateChanged();
      this.showToast(`Added ${name}`);
    }

    addDoor(type = 'single', width = 45) {
      let roomId = null;
      if (app.selected && app.selected.type === 'room') {
        roomId = app.selected.id;
      } else if (app.state.rooms.length > 0) {
        roomId = app.state.rooms[0].id;
      } else {
        this.showToast('Please add a room first', 'error');
        return;
      }

      const id = 'd_' + Date.now().toString(36);
      const door = {
        id,
        name: `${type.toUpperCase()} Door`,
        roomId,
        wall: 'bottom',
        offset: 30,
        width,
        swing: 'inward-left',
        type
      };

      app.state.doors.push(door);
      app.selected = { type: 'door', id };
      app.pushHistory();
      this.onStateChanged();
      this.showToast(`Added Door to ${app.getRoom(roomId).name}`);
    }

    addWindow(type = 'standard', width = 50) {
      let roomId = null;
      if (app.selected && app.selected.type === 'room') {
        roomId = app.selected.id;
      } else if (app.state.rooms.length > 0) {
        roomId = app.state.rooms[0].id;
      } else {
        this.showToast('Please add a room first', 'error');
        return;
      }

      const id = 'w_' + Date.now().toString(36);
      const win = {
        id,
        name: `${type.toUpperCase()} Window`,
        roomId,
        wall: 'top',
        offset: 30,
        width,
        type
      };

      app.state.windows.push(win);
      app.selected = { type: 'window', id };
      app.pushHistory();
      this.onStateChanged();
      this.showToast(`Added Window to ${app.getRoom(roomId).name}`);
    }

    deleteSelected() {
      if (!app.selected) return;

      if (app.selected.type === 'room') {
        const room = app.getRoom(app.selected.id);
        const name = room ? room.name : 'Room';
        app.state.rooms = app.state.rooms.filter(r => r.id !== app.selected.id);
        // Also remove linked doors and windows!
        app.state.doors = app.state.doors.filter(d => d.roomId !== app.selected.id);
        app.state.windows = app.state.windows.filter(w => w.roomId !== app.selected.id);
        this.showToast(`Deleted ${name} & its linked doors/windows`);
      } else if (app.selected.type === 'door') {
        app.state.doors = app.state.doors.filter(d => d.id !== app.selected.id);
        this.showToast('Deleted Door');
      } else if (app.selected.type === 'window') {
        app.state.windows = app.state.windows.filter(w => w.id !== app.selected.id);
        this.showToast('Deleted Window');
      } else if (app.selected.type === 'item') {
        const item = app.getItem(app.selected.id);
        const name = item ? item.name : 'Item';
        app.state.items = (app.state.items || []).filter(i => i.id !== app.selected.id);
        this.showToast(`Deleted ${name}`);
      }

      app.selected = null;
      app.pushHistory();
      this.onStateChanged();
    }

    duplicateSelected() {
      if (!app.selected || app.selected.type !== 'room') return;
      const room = app.getRoom(app.selected.id);
      if (!room) return;

      const newId = 'r_' + Date.now().toString(36);
      const cloned = JSON.parse(JSON.stringify(room));
      cloned.id = newId;
      cloned.name = `${room.name} (Copy)`;
      cloned.x += 30;
      cloned.y += 30;

      app.state.rooms.push(cloned);
      app.selected = { type: 'room', id: newId };
      app.pushHistory();
      this.onStateChanged();
      this.showToast(`Duplicated ${room.name}`);
    }

    // --- Inspector Panel Rendering ---
    initInspector() {
      this.renderInspector();
    }

    renderInspector() {
      const container = document.getElementById('inspectorBody');
      const titleEl = document.getElementById('inspectorTitle');
      if (!container) return;

      if (!app.selected) {
        if (titleEl) titleEl.textContent = 'Project Overview';
        container.innerHTML = `
          <div class="area-badge-card">
            <div>
              <div class="area-sub">TOTAL ESTIMATED AREA</div>
              <div class="area-val" id="inspTotalArea">${this.calculateTotalArea()} m²</div>
            </div>
            <button class="btn btn-primary btn-sm" id="inspAddRoomBtn">+ Add Room</button>
          </div>

          <div class="form-group">
            <label class="form-label">Project Name</label>
            <input type="text" class="input-text" id="projNameInput" value="${app.state.project.name || ''}">
          </div>

          <div class="form-group">
            <label class="form-label">Location / Notes</label>
            <input type="text" class="input-text" id="projDescInput" value="${app.state.project.location || ''}">
          </div>

          <div class="form-group">
            <label class="form-label">Grid Snapping</label>
            <div class="form-row">
              <select class="select-input" id="gridSnapToggle">
                <option value="true" ${app.state.project.gridSnap ? 'selected' : ''}>Enabled (Snap on)</option>
                <option value="false" ${!app.state.project.gridSnap ? 'selected' : ''}>Disabled (Free drag)</option>
              </select>
              <select class="select-input" id="gridSizeSelect">
                <option value="5" ${app.state.project.gridSize === 5 ? 'selected' : ''}>5px (Fine)</option>
                <option value="10" ${app.state.project.gridSize === 10 ? 'selected' : ''}>10px (Standard)</option>
                <option value="20" ${app.state.project.gridSize === 20 ? 'selected' : ''}>20px (Coarse)</option>
              </select>
            </div>
          </div>

          <div class="inspector-empty" style="margin-top:20px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M15 15l6 6m-11-4a7 7 0 110-14 7 7 0 010 14z" />
            </svg>
            <p style="font-size:12px;">Click any room, door, or window on the canvas to inspect and edit its properties.</p>
          </div>
        `;

        document.getElementById('inspAddRoomBtn')?.addEventListener('click', () => {
          this.addRoom('New Room', 'bedroom', 200, 200);
        });

        document.getElementById('projNameInput')?.addEventListener('change', (e) => {
          app.state.project.name = e.target.value;
          app.pushHistory();
        });

        document.getElementById('gridSnapToggle')?.addEventListener('change', (e) => {
          app.state.project.gridSnap = e.target.value === 'true';
          app.pushHistory();
        });

        document.getElementById('gridSizeSelect')?.addEventListener('change', (e) => {
          app.state.project.gridSize = parseInt(e.target.value, 10);
          app.pushHistory();
        });

        return;
      }

      if (app.selected.type === 'room') {
        const room = app.getRoom(app.selected.id);
        if (!room) return;
        if (titleEl) titleEl.innerHTML = `🛏️ Edit Room: <span style="color:var(--accent-blue)">${room.name}</span>`;

        const areaM = app.toSqM(room.w, room.h);
        const areaFt = app.toSqFt(room.w, room.h);

        container.innerHTML = `
          <div class="area-badge-card">
            <div>
              <div class="area-sub">CALCULATED CARPET AREA</div>
              <div class="area-val">${areaM} m²</div>
              <div class="area-sub">${areaFt} sq.ft</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-ghost btn-sm" id="btnDupRoom" title="Duplicate">Copy</button>
              <button class="btn btn-danger btn-sm" id="btnDelRoom" title="Delete">Delete</button>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Room Name</label>
            <input type="text" class="input-text" id="roomNameInput" value="${room.name}">
          </div>

          <div class="form-group">
            <label class="form-label">Room Category / Zone</label>
            <select class="select-input" id="roomKindSelect">
              <option value="bedroom" ${room.kind === 'bedroom' ? 'selected' : ''}>Master Bedroom / Bedroom</option>
              <option value="living" ${room.kind === 'living' ? 'selected' : ''}>Living / Dining</option>
              <option value="kitchen" ${room.kind === 'kitchen' ? 'selected' : ''}>Kitchen</option>
              <option value="toilet" ${room.kind === 'toilet' || room.kind === 'wet' ? 'selected' : ''}>Toilet / Bathroom</option>
              <option value="balcony" ${room.kind === 'balcony' ? 'selected' : ''}>Balcony / Terrace</option>
              <option value="utility" ${room.kind === 'utility' ? 'selected' : ''}>Utility / Wash</option>
              <option value="store" ${room.kind === 'store' ? 'selected' : ''}>Store Room</option>
              <option value="foyer" ${room.kind === 'foyer' ? 'selected' : ''}>Foyer / Passage</option>
              <option value="passage" ${room.kind === 'passage' || room.kind === 'common' ? 'selected' : ''}>Walking Area / Common Passage</option>
            </select>
          </div>

          ${room.points ? `
            <div style="font-size:11px; color:#f59e0b; margin-bottom:12px; background:rgba(245,158,11,0.1); padding:6px 10px; border-radius:6px; border:1px solid rgba(245,158,11,0.3); display:flex; align-items:center; gap:6px;">
              <span>★</span>
              <span><strong>Non-rectangular shape</strong> (${room.points.length} corners). Drag the yellow handles on the canvas to adjust corners.</span>
            </div>
          ` : ''}

          <div class="form-group">
            <label class="form-label">${room.points ? 'Bounding Dimensions (Meters)' : 'Dimensions (Meters)'}</label>
            <div class="form-row">
              <div class="input-unit-wrapper">
                <input type="number" step="0.05" class="input-text" id="roomWidthMeter" value="${app.toMeters(room.w)}">
                <span class="input-unit">m</span>
              </div>
              <div class="input-unit-wrapper">
                <input type="number" step="0.05" class="input-text" id="roomHeightMeter" value="${app.toMeters(room.h)}">
                <span class="input-unit">m</span>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Position X & Y (Pixels)</label>
            <div class="form-row">
              <input type="number" class="input-text" id="roomXInput" value="${Math.round(room.x)}">
              <input type="number" class="input-text" id="roomYInput" value="${Math.round(room.y)}">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Wall Attachments</label>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-ghost btn-sm" id="btnQuickAddDoor" style="flex:1;">+ Add Door</button>
              <button class="btn btn-ghost btn-sm" id="btnQuickAddWin" style="flex:1;">+ Add Window</button>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Custom Zone Fill Color</label>
            <div class="color-picker-group">
              ${['#ffe082', '#ffd59e', '#ffb74d', '#b2dfdb', '#c5cae9', '#bbdefb', '#e1bee7', '#cfd8dc', '#e2e8f0'].map(c => `
                <div class="color-swatch ${room.color === c ? 'active' : ''}" style="background:${c};" data-color="${c}"></div>
              `).join('')}
            </div>
          </div>
        `;

        document.getElementById('roomNameInput')?.addEventListener('input', (e) => {
          room.name = e.target.value;
          this.renderer.render();
          this.updateRoomsSidebarList();
        });
        document.getElementById('roomNameInput')?.addEventListener('change', () => app.pushHistory());

        document.getElementById('roomKindSelect')?.addEventListener('change', (e) => {
          room.kind = e.target.value;
          room.color = COLOR_MAP[room.kind] || '#ffe082';
          app.pushHistory();
          this.onStateChanged();
        });

        document.getElementById('roomWidthMeter')?.addEventListener('change', (e) => {
          const valM = parseFloat(e.target.value);
          if (valM > 0) {
            room.w = Math.round(valM * app.state.project.scale);
            app.pushHistory();
            this.onStateChanged();
          }
        });

        document.getElementById('roomHeightMeter')?.addEventListener('change', (e) => {
          const valM = parseFloat(e.target.value);
          if (valM > 0) {
            room.h = Math.round(valM * app.state.project.scale);
            app.pushHistory();
            this.onStateChanged();
          }
        });

        document.getElementById('roomXInput')?.addEventListener('change', (e) => {
          room.x = parseInt(e.target.value, 10) || 0;
          app.pushHistory();
          this.renderer.render();
        });

        document.getElementById('roomYInput')?.addEventListener('change', (e) => {
          room.y = parseInt(e.target.value, 10) || 0;
          app.pushHistory();
          this.renderer.render();
        });

        document.getElementById('btnDupRoom')?.addEventListener('click', () => this.duplicateSelected());
        document.getElementById('btnDelRoom')?.addEventListener('click', () => this.deleteSelected());
        document.getElementById('btnQuickAddDoor')?.addEventListener('click', () => this.addDoor('single', 45));
        document.getElementById('btnQuickAddWin')?.addEventListener('click', () => this.addWindow('standard', 50));

        container.querySelectorAll('.color-swatch').forEach(swatch => {
          swatch.addEventListener('click', () => {
            room.color = swatch.dataset.color;
            app.pushHistory();
            this.onStateChanged();
          });
        });

      } else if (app.selected.type === 'door') {
        const door = app.getDoor(app.selected.id);
        const hostRoom = door ? app.getRoom(door.roomId) : null;
        if (!door || !hostRoom) return;

        if (titleEl) titleEl.innerHTML = `🚪 Edit Door: <span style="color:var(--accent-rose)">${door.name}</span>`;

        const isHorizontal = door.wall === 'top' || door.wall === 'bottom';
        const maxOffset = (isHorizontal ? hostRoom.w : hostRoom.h) - door.width;

        container.innerHTML = `
          <div class="area-badge-card" style="border-color:rgba(244, 63, 94, 0.3);">
            <div>
              <div class="area-sub">ATTACHED TO ROOM</div>
              <div class="area-val" style="color:var(--accent-rose); font-size:15px;">${hostRoom.name}</div>
            </div>
            <button class="btn btn-danger btn-sm" id="btnDelDoor">Delete</button>
          </div>

          <div class="form-group">
            <label class="form-label">Door Name</label>
            <input type="text" class="input-text" id="doorNameInput" value="${door.name}">
          </div>

          <div class="form-group">
            <label class="form-label">Door Type</label>
            <select class="select-input" id="doorTypeSelect">
              <option value="single" ${door.type === 'single' ? 'selected' : ''}>Single Swing Door</option>
              <option value="sliding" ${door.type === 'sliding' ? 'selected' : ''}>Sliding Glass Door</option>
              <option value="opening" ${door.type === 'opening' ? 'selected' : ''}>Open Wall Passage / Arch</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Attached Wall Side</label>
            <div class="wall-selector-grid">
              ${['top', 'bottom', 'left', 'right'].map(w => `
                <button class="wall-btn ${door.wall === w ? 'active' : ''}" data-wall="${w}">${w.toUpperCase()}</button>
              `).join('')}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Position Offset along Wall</label>
            <div class="slider-control">
              <input type="range" class="slider-input" id="doorOffsetSlider" min="0" max="${Math.max(10, maxOffset)}" value="${door.offset}">
              <span class="slider-val" id="doorOffsetVal">${door.offset} px</span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Door Width</label>
            <div class="slider-control">
              <input type="range" class="slider-input" id="doorWidthSlider" min="25" max="100" value="${door.width}">
              <span class="slider-val" id="doorWidthVal">${app.toMeters(door.width)} m</span>
            </div>
          </div>

          ${door.type === 'single' ? `
            <div class="form-group">
              <label class="form-label">Swing Orientation</label>
              <select class="select-input" id="doorSwingSelect">
                <option value="inward-left" ${door.swing === 'inward-left' ? 'selected' : ''}>Inward — Left Hinge</option>
                <option value="inward-right" ${door.swing === 'inward-right' ? 'selected' : ''}>Inward — Right Hinge</option>
                <option value="outward-left" ${door.swing === 'outward-left' ? 'selected' : ''}>Outward — Left Hinge</option>
                <option value="outward-right" ${door.swing === 'outward-right' ? 'selected' : ''}>Outward — Right Hinge</option>
              </select>
            </div>
          ` : ''}

          <div class="form-group">
            <label class="form-label">Switch Host Room</label>
            <select class="select-input" id="doorHostSelect">
              ${app.state.rooms.map(r => `
                <option value="${r.id}" ${r.id === door.roomId ? 'selected' : ''}>${r.name}</option>
              `).join('')}
            </select>
          </div>
        `;

        document.getElementById('doorNameInput')?.addEventListener('input', (e) => {
          door.name = e.target.value;
          app.pushHistory();
        });

        document.getElementById('doorTypeSelect')?.addEventListener('change', (e) => {
          door.type = e.target.value;
          app.pushHistory();
          this.onStateChanged();
        });

        container.querySelectorAll('.wall-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            door.wall = btn.dataset.wall;
            door.offset = 15;
            app.pushHistory();
            this.onStateChanged();
          });
        });

        const offsetSlider = document.getElementById('doorOffsetSlider');
        const offsetVal = document.getElementById('doorOffsetVal');
        offsetSlider?.addEventListener('input', (e) => {
          door.offset = parseInt(e.target.value, 10);
          if (offsetVal) offsetVal.textContent = `${door.offset} px`;
          this.renderer.render();
        });
        offsetSlider?.addEventListener('change', () => app.pushHistory());

        const widthSlider = document.getElementById('doorWidthSlider');
        const widthVal = document.getElementById('doorWidthVal');
        widthSlider?.addEventListener('input', (e) => {
          door.width = parseInt(e.target.value, 10);
          if (widthVal) widthVal.textContent = `${app.toMeters(door.width)} m`;
          this.renderer.render();
        });
        widthSlider?.addEventListener('change', () => app.pushHistory());

        document.getElementById('doorSwingSelect')?.addEventListener('change', (e) => {
          door.swing = e.target.value;
          app.pushHistory();
          this.renderer.render();
        });

        document.getElementById('doorHostSelect')?.addEventListener('change', (e) => {
          door.roomId = e.target.value;
          door.offset = 15;
          app.pushHistory();
          this.onStateChanged();
        });

        document.getElementById('btnDelDoor')?.addEventListener('click', () => this.deleteSelected());

      } else if (app.selected.type === 'window') {
        const win = app.getWindow(app.selected.id);
        const hostRoom = win ? app.getRoom(win.roomId) : null;
        if (!win || !hostRoom) return;

        if (titleEl) titleEl.innerHTML = `🪟 Edit Window: <span style="color:var(--accent-cyan)">${win.name}</span>`;

        const isHorizontal = win.wall === 'top' || win.wall === 'bottom';
        const maxOffset = (isHorizontal ? hostRoom.w : hostRoom.h) - win.width;

        container.innerHTML = `
          <div class="area-badge-card" style="border-color:rgba(6, 182, 212, 0.3);">
            <div>
              <div class="area-sub">ATTACHED TO ROOM</div>
              <div class="area-val" style="color:var(--accent-cyan); font-size:15px;">${hostRoom.name}</div>
            </div>
            <button class="btn btn-danger btn-sm" id="btnDelWin">Delete</button>
          </div>

          <div class="form-group">
            <label class="form-label">Window Name</label>
            <input type="text" class="input-text" id="winNameInput" value="${win.name}">
          </div>

          <div class="form-group">
            <label class="form-label">Window Style</label>
            <select class="select-input" id="winTypeSelect">
              <option value="standard" ${win.type === 'standard' ? 'selected' : ''}>Standard Casement Window</option>
              <option value="sliding" ${win.type === 'sliding' ? 'selected' : ''}>Sliding Window</option>
              <option value="ventilator" ${win.type === 'ventilator' ? 'selected' : ''}>Toilet Ventilator / Louvers</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Attached Wall Side</label>
            <div class="wall-selector-grid">
              ${['top', 'bottom', 'left', 'right'].map(w => `
                <button class="wall-btn ${win.wall === w ? 'active' : ''}" data-wall="${w}">${w.toUpperCase()}</button>
              `).join('')}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Position Offset along Wall</label>
            <div class="slider-control">
              <input type="range" class="slider-input" id="winOffsetSlider" min="0" max="${Math.max(10, maxOffset)}" value="${win.offset}">
              <span class="slider-val" id="winOffsetVal">${win.offset} px</span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Window Width</label>
            <div class="slider-control">
              <input type="range" class="slider-input" id="winWidthSlider" min="20" max="150" value="${win.width}">
              <span class="slider-val" id="winWidthVal">${app.toMeters(win.width)} m</span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Switch Host Room</label>
            <select class="select-input" id="winHostSelect">
              ${app.state.rooms.map(r => `
                <option value="${r.id}" ${r.id === win.roomId ? 'selected' : ''}>${r.name}</option>
              `).join('')}
            </select>
          </div>
        `;

        document.getElementById('winNameInput')?.addEventListener('input', (e) => {
          win.name = e.target.value;
          app.pushHistory();
        });

        document.getElementById('winTypeSelect')?.addEventListener('change', (e) => {
          win.type = e.target.value;
          app.pushHistory();
          this.renderer.render();
        });

        container.querySelectorAll('.wall-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            win.wall = btn.dataset.wall;
            win.offset = 15;
            app.pushHistory();
            this.onStateChanged();
          });
        });

        const offsetSlider = document.getElementById('winOffsetSlider');
        const offsetVal = document.getElementById('winOffsetVal');
        offsetSlider?.addEventListener('input', (e) => {
          win.offset = parseInt(e.target.value, 10);
          if (offsetVal) offsetVal.textContent = `${win.offset} px`;
          this.renderer.render();
        });
        offsetSlider?.addEventListener('change', () => app.pushHistory());

        const widthSlider = document.getElementById('winWidthSlider');
        const widthVal = document.getElementById('winWidthVal');
        widthSlider?.addEventListener('input', (e) => {
          win.width = parseInt(e.target.value, 10);
          if (widthVal) widthVal.textContent = `${app.toMeters(win.width)} m`;
          this.renderer.render();
        });
        widthSlider?.addEventListener('change', () => app.pushHistory());

        document.getElementById('winHostSelect')?.addEventListener('change', (e) => {
          win.roomId = e.target.value;
          win.offset = 15;
          app.pushHistory();
          this.onStateChanged();
        });

        document.getElementById('btnDelWin')?.addEventListener('click', () => this.deleteSelected());
      }

      if (app.selected.type === 'item') {
        const item = app.getItem(app.selected.id);
        if (!item) return;
        const evalResult = app.evaluateVastuCompliance(item);
        if (titleEl) titleEl.innerHTML = `🪑 Vastu Item: <span style="color:var(--accent-blue)">${item.name}</span>`;

        container.innerHTML = `
          <div class="vastu-compliance-box">
            <div class="vastu-compliance-header">
              <span class="vastu-status-tag">${evalResult.icon} ${evalResult.status}</span>
              <span class="vastu-badge badge-${evalResult.zone.id}">${evalResult.zone.name}</span>
            </div>
            <div style="font-size:11px; color:#cbd5e1; font-weight:600;">
              Dominant Element: <strong style="color:${evalResult.zone.color}">${evalResult.zone.element}</strong> (${evalResult.zone.sanskrit})
            </div>
            ${item.facingDirection ? `
              <div class="vastu-facing-pill">🧭 Optimal Facing: ${item.facingDirection}</div>
            ` : ''}
            ${item.assignedTo ? `
              <div style="margin-top:6px; font-size:11px; color:#93c5fd; background:rgba(59,130,246,0.15); padding:4px 8px; border-radius:4px; border:1px solid rgba(59,130,246,0.3);">
                👤 <strong>Assigned Family Member:</strong> ${item.assignedTo}
              </div>
            ` : ''}
            <div class="vastu-rule-text">${evalResult.advice || item.vastuRule || ''}</div>
          </div>

          <div class="form-group">
            <label class="form-label">Item Label / Name</label>
            <input type="text" class="input-text" id="itemNameInput" value="${item.name}">
          </div>

          <div class="form-group">
            <label class="form-label">Assigned Family Member</label>
            <select class="select-input" id="itemAssignedSelect">
              <option value="Jayesh & Dhanashri" ${item.assignedTo === 'Jayesh & Dhanashri' ? 'selected' : ''}>Jayesh & Dhanashri</option>
              <option value="Jayesh" ${item.assignedTo === 'Jayesh' ? 'selected' : ''}>Jayesh</option>
              <option value="Dhanashri" ${item.assignedTo === 'Dhanashri' ? 'selected' : ''}>Dhanashri</option>
              <option value="Baby Shreyash" ${item.assignedTo === 'Baby Shreyash' ? 'selected' : ''}>Baby Shreyash</option>
              <option value="Baby Shreyash & Dhanashri" ${item.assignedTo === 'Baby Shreyash & Dhanashri' ? 'selected' : ''}>Baby Shreyash & Dhanashri</option>
              <option value="Kalpesh" ${item.assignedTo === 'Kalpesh' ? 'selected' : ''}>Kalpesh (Brother)</option>
              <option value="Jayesh, Dhanashri & Baby Shreyash" ${item.assignedTo === 'Jayesh, Dhanashri & Baby Shreyash' ? 'selected' : ''}>Jayesh, Dhanashri & Baby Shreyash</option>
              <option value="Jayesh & Kalpesh" ${item.assignedTo === 'Jayesh & Kalpesh' ? 'selected' : ''}>Jayesh & Kalpesh</option>
              <option value="Entire Family" ${item.assignedTo === 'Entire Family' ? 'selected' : ''}>Entire Family</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Vastu Category</label>
            <select class="select-input" id="itemCatSelect">
              <option value="pooja" ${item.category === 'pooja' ? 'selected' : ''}>🛕 Pooja Mandir / Sacred</option>
              <option value="storage" ${item.category === 'storage' ? 'selected' : ''}>🚪 Cabbad / Heavy Storage / Safe</option>
              <option value="work" ${item.category === 'work' ? 'selected' : ''}>💻 Laptop / Study Desk</option>
              <option value="entertainment" ${item.category === 'entertainment' ? 'selected' : ''}>📺 TV & Media Console</option>
              <option value="kitchen" ${item.category === 'kitchen' ? 'selected' : ''}>🍳 Kitchen Appliance / Stove / Sink</option>
              <option value="baby" ${item.category === 'baby' ? 'selected' : ''}>🧸 Baby Toys / Tent / Play</option>
              <option value="tools" ${item.category === 'tools' ? 'selected' : ''}>🛠️ Tools / Heavy Drum / Hardware</option>
              <option value="disposal" ${item.category === 'disposal' ? 'selected' : ''}>🗑️ Dustbin / Disposal</option>
              <option value="furniture" ${item.category === 'furniture' ? 'selected' : ''}>🛏️ Bed / Sofa / Dining</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Dimensions (Meters)</label>
            <div class="form-row">
              <div class="input-unit-wrapper">
                <input type="number" step="0.05" class="input-text" id="itemWidthMeter" value="${app.toMeters(item.w)}">
                <span class="input-unit">m</span>
              </div>
              <div class="input-unit-wrapper">
                <input type="number" step="0.05" class="input-text" id="itemHeightMeter" value="${app.toMeters(item.h)}">
                <span class="input-unit">m</span>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Position X & Y (Canvas Pixels)</label>
            <div class="form-row">
              <input type="number" class="input-text" id="itemXInput" value="${Math.round(item.x)}">
              <input type="number" class="input-text" id="itemYInput" value="${Math.round(item.y)}">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Item Color</label>
            <div class="color-picker-group">
              ${['#f59e0b', '#8b5cf6', '#06b6d4', '#ec4899', '#d97706', '#10b981', '#ef4444', '#0284c7', '#64748b', '#a855f7', '#0ea5e9', '#14b8a6'].map(c => `
                <div class="color-swatch ${item.color === c ? 'active' : ''}" style="background:${c};" data-color="${c}"></div>
              `).join('')}
            </div>
          </div>

          <div style="margin-top:14px;">
            <button class="btn btn-danger btn-sm" id="btnDelItem" style="width:100%;">🗑️ Delete Item</button>
          </div>
        `;

        document.getElementById('itemNameInput')?.addEventListener('input', (e) => {
          item.name = e.target.value;
          this.renderer.render();
        });
        document.getElementById('itemNameInput')?.addEventListener('change', () => app.pushHistory());

        document.getElementById('itemAssignedSelect')?.addEventListener('change', (e) => {
          item.assignedTo = e.target.value;
          app.pushHistory();
          this.onStateChanged();
        });

        document.getElementById('itemCatSelect')?.addEventListener('change', (e) => {
          item.category = e.target.value;
          app.pushHistory();
          this.onStateChanged();
        });

        document.getElementById('itemWidthMeter')?.addEventListener('change', (e) => {
          item.w = app.snap(parseFloat(e.target.value) * app.state.project.scale);
          app.pushHistory();
          this.renderer.render();
        });

        document.getElementById('itemHeightMeter')?.addEventListener('change', (e) => {
          item.h = app.snap(parseFloat(e.target.value) * app.state.project.scale);
          app.pushHistory();
          this.renderer.render();
        });

        document.getElementById('itemXInput')?.addEventListener('change', (e) => {
          item.x = app.snap(parseInt(e.target.value, 10));
          app.pushHistory();
          this.renderer.render();
        });

        document.getElementById('itemYInput')?.addEventListener('change', (e) => {
          item.y = app.snap(parseInt(e.target.value, 10));
          app.pushHistory();
          this.renderer.render();
        });

        container.querySelectorAll('.color-swatch').forEach(sw => {
          sw.addEventListener('click', () => {
            item.color = sw.dataset.color;
            app.pushHistory();
            this.onStateChanged();
          });
        });

        document.getElementById('btnDelItem')?.addEventListener('click', () => this.deleteSelected());
      }
    }

    updateInspectorFields() {
      if (!app.selected) return;
      if (app.selected.type === 'room') {
        const room = app.getRoom(app.selected.id);
        if (!room) return;
        const xEl = document.getElementById('roomXInput');
        const yEl = document.getElementById('roomYInput');
        const wEl = document.getElementById('roomWidthMeter');
        const hEl = document.getElementById('roomHeightMeter');
        if (xEl) xEl.value = Math.round(room.x);
        if (yEl) yEl.value = Math.round(room.y);
        if (wEl) wEl.value = app.toMeters(room.w);
        if (hEl) hEl.value = app.toMeters(room.h);
      } else if (app.selected.type === 'door') {
        const door = app.getDoor(app.selected.id);
        if (!door) return;
        const sEl = document.getElementById('doorOffsetSlider');
        const vEl = document.getElementById('doorOffsetVal');
        if (sEl) sEl.value = door.offset;
        if (vEl) vEl.textContent = `${door.offset} px`;
      } else if (app.selected.type === 'window') {
        const win = app.getWindow(app.selected.id);
        if (!win) return;
        const sEl = document.getElementById('winOffsetSlider');
        const vEl = document.getElementById('winOffsetVal');
        if (sEl) sEl.value = win.offset;
        if (vEl) vEl.textContent = `${win.offset} px`;
      } else if (app.selected.type === 'item') {
        const item = app.getItem(app.selected.id);
        if (!item) return;
        const xEl = document.getElementById('itemXInput');
        const yEl = document.getElementById('itemYInput');
        const wEl = document.getElementById('itemWidthMeter');
        const hEl = document.getElementById('itemHeightMeter');
        if (xEl) xEl.value = Math.round(item.x);
        if (yEl) yEl.value = Math.round(item.y);
        if (wEl) wEl.value = app.toMeters(item.w);
        if (hEl) hEl.value = app.toMeters(item.h);
      }
    }

    updateRoomsSidebarList() {
      const container = document.getElementById('sidebarRoomsList');
      if (!container) return;

      container.innerHTML = '';
      app.state.rooms.forEach(room => {
        const isSelected = app.selected && app.selected.type === 'room' && app.selected.id === room.id;
        const item = document.createElement('div');
        item.className = `room-list-item ${isSelected ? 'selected' : ''}`;
        item.innerHTML = `
          <div class="room-list-info">
            <div class="room-color-dot" style="background:${room.color || '#ffe082'};"></div>
            <span style="font-weight:600;">${room.name}</span>
          </div>
          <span class="room-list-dims">${app.toMeters(room.w)}×${app.toMeters(room.h)}m</span>
        `;
        item.addEventListener('click', () => {
          app.selected = { type: 'room', id: room.id };
          this.renderer.render();
          this.renderInspector();
          this.updateRoomsSidebarList();
        });
        container.appendChild(item);
      });
    }

    calculateTotalArea() {
      let sum = 0;
      app.state.rooms.forEach(r => {
        sum += parseFloat(app.getRoomArea(r));
      });
      return sum.toFixed(1);
    }

    showToast(message, type = 'success') {
      const container = document.getElementById('toastContainer');
      if (!container) return;

      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;
      toast.innerHTML = `<span>${type === 'success' ? '✓' : '⚠'}</span> <span>${message}</span>`;
      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 250);
      }, 2500);
    }

    // --- Save & Sync Logic ---
    async checkServerSync() {
      const dot = document.getElementById('syncDot');
      const text = document.getElementById('syncText');
      const endpoints = ['/api/status', 'http://localhost:8765/api/status'];
      for (const ep of endpoints) {
        try {
          const res = await fetch(ep, { method: 'GET', signal: AbortSignal.timeout(1500) });
          if (res.ok) {
            app.serverOnline = true;
            app.serverBase = ep.startsWith('http') ? 'http://localhost:8765' : '';
            if (dot) dot.className = 'sync-dot';
            if (text) text.textContent = 'Auto-sync active';
            return;
          }
        } catch (e) {}
      }
      app.serverOnline = false;
      if (dot) dot.className = 'sync-dot offline';
      if (text) text.textContent = 'Standalone mode';
    }

    async saveToFiles() {
      const dot = document.getElementById('syncDot');
      const text = document.getElementById('syncText');
      if (dot) dot.className = 'sync-dot saving';
      if (text) text.textContent = 'Saving...';

      const jsonPayload = JSON.stringify(app.state, null, 2);
      const svgPayload = this.generateCleanSvg();

      if (app.serverOnline) {
        try {
          const saveUrl = (app.serverBase || '') + '/api/save';
          const res = await fetch(saveUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              houseMapJson: jsonPayload,
              svgContent: svgPayload
            })
          });
          if (res.ok) {
            if (dot) dot.className = 'sync-dot';
            if (text) text.textContent = 'Saved to files';
            this.showToast('Successfully saved to house_map.md & flat302_editable_layout.svg!');
            return;
          }
        } catch (e) {
          console.warn("Server save error", e);
        }
      }

      // Standalone mode: Download files or open export dialog
      this.downloadFile('house_map.md', jsonPayload);
      this.downloadFile('flat302_editable_layout.svg', svgPayload);
      if (dot) dot.className = 'sync-dot offline';
      if (text) text.textContent = 'Exported files';
      this.showToast('Downloaded house_map.md & flat302_editable_layout.svg!');
    }

    generateCleanSvg() {
      // Create a standalone SVG representation for export
      const viewBox = "0 0 900 1050";
      let roomsSvg = '';
      app.state.rooms.forEach(r => {
        const wM = app.toMeters(r.w);
        const hM = app.toMeters(r.h);
        const areaM = app.toSqM(r.w, r.h);
        const fillColor = r.color || COLOR_MAP[r.kind] || '#ffe082';

        if (r.points && Array.isArray(r.points) && r.points.length >= 3) {
          const ptsStr = r.points.map(p => `${p[0]},${p[1]}`).join(' ');
          const centroid = app.getPolygonCentroid(r.points);
          const areaM = app.getRoomArea(r);
          roomsSvg += `
          <!-- ${r.name} (Polygon) -->
          <polygon class="room" points="${ptsStr}" fill="${fillColor}" stroke="#334155" stroke-width="2.5" stroke-dasharray="5 3"/>
          <text class="lbl" x="${centroid.x}" y="${centroid.y - 6}">${r.name.toUpperCase()}</text>
          <text class="sub" x="${centroid.x}" y="${centroid.y + 12}">Common Area (${areaM} Sq.M)</text>
          `;
        } else {
          roomsSvg += `
          <!-- ${r.name} -->
          <rect class="room" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${fillColor}" stroke="#334155" stroke-width="2.5" rx="3"/>
          <text class="lbl" x="${r.x + r.w / 2}" y="${r.y + r.h / 2 - 6}">${r.name.toUpperCase()}</text>
          <text class="sub" x="${r.x + r.w / 2}" y="${r.y + r.h / 2 + 12}">${wM} × ${hM} m (${areaM} Sq.M)</text>
          `;
        }
      });

      let doorsSvg = '';
      app.state.doors.forEach(d => {
        const r = app.getRoom(d.roomId);
        if (!r) return;
        const coords = this.renderer.getWallElementCoords(r, d.wall, d.offset, d.width);
        if (!coords) return;

        if (d.type === 'sliding') {
          doorsSvg += `
            <line x1="${coords.x1}" y1="${coords.y1}" x2="${coords.x2}" y2="${coords.y2}" stroke="#ef4444" stroke-width="3"/>
          `;
        } else if (d.type === 'single') {
          const swing = this.renderer.buildDoorSwingPath(coords, d.wall, d.width, d.swing);
          if (swing) {
            doorsSvg += `
              <path d="${swing.arcPath}" fill="none" stroke="#f43f5e" stroke-width="1.5" stroke-dasharray="4 3"/>
              <line x1="${swing.hingeX}" y1="${swing.hingeY}" x2="${swing.leafEndX}" y2="${swing.leafEndY}" stroke="#ef4444" stroke-width="2.5"/>
            `;
          }
        }
      });

      let windowsSvg = '';
      app.state.windows.forEach(w => {
        const r = app.getRoom(w.roomId);
        if (!r) return;
        const coords = this.renderer.getWallElementCoords(r, w.wall, w.offset, w.width);
        if (!coords) return;
        windowsSvg += `
          <line x1="${coords.x1}" y1="${coords.y1}" x2="${coords.x2}" y2="${coords.y2}" stroke="#0284c7" stroke-width="4"/>
          <line x1="${coords.x1}" y1="${coords.y1}" x2="${coords.x2}" y2="${coords.y2}" stroke="#38bdf8" stroke-width="1.5"/>
        `;
      });

      let itemsSvg = '';
      if (app.state.items && app.state.items.length > 0) {
        app.state.items.forEach(it => {
          itemsSvg += `
          <!-- ${it.name} -->
          <g transform="translate(${it.x}, ${it.y})">
            <rect width="${it.w}" height="${it.h}" rx="3" fill="${it.color || '#f59e0b'}" stroke="#334155" stroke-width="1.5"/>
            <text class="item-lbl" x="${it.w / 2}" y="${it.h / 2 + 3}">${it.name.slice(0, 10).toUpperCase()}</text>
          </g>
          `;
        });
      }

      return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="900" height="1050">
  <defs>
    <style>
      .lbl { font: 700 13px Arial, sans-serif; fill: #0f172a; text-anchor: middle; }
      .sub { font: 400 11px Arial, sans-serif; fill: #475569; text-anchor: middle; }
      .item-lbl { font: 700 9px Arial, sans-serif; fill: #0f172a; text-anchor: middle; }
      .title { font: 800 22px Arial, sans-serif; fill: #ffffff; text-anchor: middle; }
      .sub-title { font: 500 12px Arial, sans-serif; fill: #cbd5e1; text-anchor: middle; }
    </style>
  </defs>

  <rect width="900" height="1050" fill="#ffffff"/>

  <!-- Title Banner -->
  <rect x="30" y="25" width="840" height="86" rx="8" fill="#17212b"/>
  <text class="title" x="450" y="58">${app.state.project.name || 'FLAT LAYOUT'}</text>
  <text class="sub-title" x="450" y="84">${app.state.project.description || ''} | ${app.state.project.location || ''}</text>

  <!-- North Marker -->
  <g transform="translate(60, 150)">
    <line x1="0" y1="50" x2="0" y2="0" stroke="#ef4444" stroke-width="3"/>
    <polygon points="0,0 -5,12 5,12" fill="#ef4444"/>
    <text x="0" y="-8" font-family="Arial" font-weight="bold" font-size="14" fill="#ef4444" text-anchor="middle">N</text>
  </g>

  <!-- Architectural Rooms -->
  <g id="rooms">
    ${roomsSvg}
  </g>

  <!-- Vastu Furniture & Fixtures -->
  <g id="furnitureItems">
    ${itemsSvg}
  </g>

  <!-- Linked Windows -->
  <g id="windows">
    ${windowsSvg}
  </g>

  <!-- Linked Doors -->
  <g id="doors">
    ${doorsSvg}
  </g>
</svg>`;
    }

    downloadFile(filename, content) {
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    openExportModal(format) {
      const modal = document.getElementById('exportModal');
      const title = document.getElementById('modalTitle');
      const preview = document.getElementById('codePreview');
      if (!modal || !preview) return;

      const code = JSON.stringify(app.state, null, 2);
      title.textContent = 'Export JSON / house_map.md';
      preview.value = code;
      modal.classList.add('open');

      document.getElementById('btnCopyModal')?.replaceWith(document.getElementById('btnCopyModal').cloneNode(true));
      document.getElementById('btnCopyModal')?.addEventListener('click', () => {
        navigator.clipboard.writeText(preview.value);
        this.showToast('Copied to clipboard!');
      });

      document.getElementById('btnDownloadModal')?.replaceWith(document.getElementById('btnDownloadModal').cloneNode(true));
      document.getElementById('btnDownloadModal')?.addEventListener('click', () => {
        this.downloadFile('house_map.md', preview.value);
      });
    }

    exportSvgFile() {
      const svg = this.generateCleanSvg();
      this.downloadFile('flat302_editable_layout.svg', svg);
      this.showToast('Exported SVG file!');
    }

    openImportModal() {
      const modal = document.getElementById('exportModal');
      const title = document.getElementById('modalTitle');
      const preview = document.getElementById('codePreview');
      if (!modal || !preview) return;

      title.textContent = 'Import Layout JSON';
      preview.value = '';
      modal.classList.add('open');

      document.getElementById('btnCopyModal').textContent = 'Load Defaults';
      document.getElementById('btnCopyModal').onclick = () => {
        app.state = JSON.parse(JSON.stringify(INITIAL_STATE));
        app.pushHistory();
        this.onStateChanged();
        modal.classList.remove('open');
        this.showToast('Reset to default layout');
      };

      document.getElementById('btnDownloadModal').textContent = 'Apply JSON';
      document.getElementById('btnDownloadModal').onclick = () => {
        try {
          const parsed = JSON.parse(preview.value);
          if (Array.isArray(parsed)) {
            // Raw rooms array format
            app.state.rooms = parsed;
          } else if (parsed && parsed.rooms) {
            app.state = parsed;
          }
          if (!app.state.items) app.state.items = JSON.parse(JSON.stringify(INITIAL_STATE.items || []));
          app.pushHistory();
          this.onStateChanged();
          modal.classList.remove('open');
          this.showToast('Successfully imported layout!');
        } catch (err) {
          alert('Invalid JSON: ' + err.message);
        }
      };
    }
  }

  // --- Bootstrap Application ---
  async function initApp() {
    let loadedFromDisk = false;
    const endpoints = ['/api/load', 'http://localhost:8765/api/load'];
    for (const ep of endpoints) {
      try {
        const res = await fetch(ep, { signal: AbortSignal.timeout(1000) });
        if (res.ok) {
          const data = await res.json();
          if (data && data.rooms && data.rooms.length > 0) {
            app.state = data;
            if (!app.state.items) app.state.items = JSON.parse(JSON.stringify(INITIAL_STATE.items || []));
            loadedFromDisk = true;
            break;
          }
        }
      } catch (e) {}
    }

    if (!loadedFromDisk) {
      app.loadLocal();
    }
    if (!app.state.items || app.state.items.length === 0) {
      app.state.items = JSON.parse(JSON.stringify(INITIAL_STATE.items || []));
    }
    app.pushHistory();

    const svgElement = document.getElementById('floorCanvas');
    const renderer = new FloorPlanRenderer(svgElement);
    const controller = new UIController(renderer);

    // Initial render
    renderer.render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})();
