{
  "project": {
    "name": "Maruti Mansion — Flat 302",
    "description": "2-BHK Layout with Balconies, Toilets, Utility & Kitchen",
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
  ]
}