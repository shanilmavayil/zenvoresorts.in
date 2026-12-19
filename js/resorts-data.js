/* ===== ALL RESORTS LIVE HERE =====
   To add a resort, copy one block, change the values and add a comma between blocks.
   "images": file names on Cloudflare (base link is set in js/config.js).
   "guests": [fewest, most] guests the resort takes.
   NOTE: only Hill View (5 to 15) comes from your design. The other guest numbers are SAMPLES, replace them with the real ones. */
window.ZENVO_RESORTS = [
{ id: "cnd1-01", name: "(CND)01-POOLVILLA", price: 18000, priceLabel: "starting price", guests: [6, 12],
  images: ["cnd-01.webp", "cnd1-02.webp", "cnd1-03.webp", "cnd1-04.webp", "cnd1-05.webp"],
  intro: "3 BHK POOL VILLA with balcony and washroom",
  facilities: ["3 AC bedrooms", "Attached bathrooms", "Extra beds", "Infinity pool", "Free breakfast", "Kitchen", "Kids' play area", "Carrom board", "Barbecue space", "Wi-Fi"],
  know: [["Weekend price starts from ", "₹19500"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,100"], ["Child (7 to 12)", "₹700"], ["Campfire", "₹500"],["Liquor not allowed"], ["Network", "Vi, Jio, BSNL"],["Offroad trekking (extra payable"] },
{ id: "cnd-02", name: "(CND)02-TREE COTTAGE", price: 6,400, priceLabel: "starting price", guests: [2,4],
  images: ["cnd2-01.webp", "cnd2-02.webp", "cnd2-03.webp", "cnd2-04.webp", "cnd2-05.webp"],
  intro: "Single Room tree cottage with balcony and  hill view",
  facilities: ["1 AC bedroom", "Attached bathroom","Infinity pool", "Free breakfast", "Kids' play area", "Carrom board", "Mic and Sound", "Wi-Fi"],
  know: [["Weekend price starts from ", "₹6,700"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,100"], ["Child Above 7 counts"],["Liquor not allowed"], ["Network", "Vi, Jio, BSNL"],["Offroad trekking (extra payable"] },  
 { id: "cnd-03", name: "(CND)03-FRAME COTTAGE", price: 7,000, priceLabel: "starting price", guests: [2,5],
  images: ["cnd3-01.webp", "cnd3-02.webp", "cnd3-03.webp", "cnd3-04.webp", "cnd3-05.webp"],
  intro: "Single Room tree cottage with balcony and  hill view",
  facilities: ["1 AC bedroom", "Attached bathroom","Infinity pool", "Free breakfast", "Kids' play area", "Carrom board", "Mic and Sound", "Wi-Fi","View point"],
  know: [["Weekend price starts from ", "₹6,700"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,100"], ["Child above 7 counts"],["Liquor not allowed"], ["Network", "Vi, Jio, BSNL"],["Offroad trekking (extra payable"] },
  { id: "grand-family-suite", name: "The Grand Family Suite", price: 9000, priceLabel: "starting price",   guests: [8], images: ["grandfamily-1.jpg"] },
  { id: "executive-suite",    name: "Executive Suite",        price: 8000,  priceLabel: "starting price",   guests: [6],  images: ["executive-1.jpg"] },
  { id: "grand-penthouse",    name: "The Grand Penthouse",    price: 14000, priceLabel: "starting price",   guests: [12],  images: ["penthouse-1.jpg"] }
];
