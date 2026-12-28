/* ===== ALL RESORTS LIVE HERE =====
   To add a resort, copy one block, change the values and add a comma between blocks.
   "images": file names on Cloudflare (base link is set in js/config.js).
   "guests": [fewest, most] guests the resort takes. */
window.ZENVO_RESORTS = [
/*Resort-1 --> CND01-POOLVILLA */
{ id: "cnd-01", folder: "cnd01-pool-villa", name: "(CND)01-POOLVILLA", price: 18000, priceLabel: "starting price", guests: [6, 12],
  childAge: "7–12", childRate: 700,
  images: ["cnd01-1.webp", "cnd01-2.webp", "cnd01-3.webp", "cnd01-4.webp", "cnd01-5.webp", "cnd01-6.webp"],
  intro: "3 BHK POOL VILLA with balcony and washroom",
  facilities: ["3 AC bedrooms", "Attached bathrooms", "Extra beds", "Infinity pool", "Free breakfast", "Kitchen", "Kids' play area", "Carrom board", "Barbecue space","Liquor not allowed","Wi-Fi"],
  know: [["Weekend price starts from ", "₹19500"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,100"], ["Child (7 to 12)", "₹700"], ["Campfire", "₹500"], ["Network", "Vi, Jio, BSNL"],["Offroad trekking", "Extra payable"]] },
/*Resort-2 --> CND02-TREE COTTAGE */
{ id: "cnd-02", folder: "cnd02-tree-cottage",name: "(CND)02-TREE COTTAGE", price: 6400, priceLabel: "starting price", guests: [2,4],
  images: ["cnd02-1.webp", "cnd02-2.webp", "cnd02-3.webp", "cnd02-4.webp", "cnd02-5.webp"],
  intro: "Single Room tree cottage with balcony and  hill view",
  facilities: ["1 AC bedroom", "Attached bathroom","Infinity pool", "Free breakfast", "Kids' play area", "Entertainment area", "Mic and Sound","Liquor not allowed","Child Above 7 counts", "Wi-Fi"],
  know: [["Weekend price starts from ", "₹6,700"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,100"], ["Network", "Vi, Jio, BSNL"],["Offroad trekking","Extra payable"]]},  
/*Resort-3 --> CND03-FRAME COTTAGE */
{ id: "cnd-03", folder: "cnd03-frame-cottage", name: "(CND)03-FRAME COTTAGE", price: 7000, priceLabel: "starting price", guests: [2,5],
  images: ["cnd03-1.webp", "cnd03-2.webp", "cnd03-3.webp", "cnd03-4.webp", "cnd03-5.webp"],
  intro: "A frame cottage with double room open balcony kids deck washroom room and Mountain View",
  facilities: ["2 bedroom", "Attached bathroom","Infinity pool", "Free breakfast", "Kids' play area", "Entertainment area", "Mic and Sound", "Wi-Fi","View point","Child above 7 counts","Liquor not allowed"],
  know: [["Weekend price starts from ", "₹7,500"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,100"], ["Network", "Vi, Jio, BSNL"],["Offroad trekking", "Extra payable"]] },
/*Resort-4 --> CND04-DOUBLE ROOM COTTAGE */
{ id: "cnd-04", folder: "cnd04-double-room-cottage", name: "(CND)04-DOUBLE ROOM COTTAGE", price: 11700, priceLabel: "starting price", guests: [4,8],
  images: ["cnd04-1.webp", "cnd04-2.webp", "cnd04-3.webp", "cnd04-4.webp", "cnd04-5.webp"],
  intro: "Double room cottage with attached washroom and balcony",
  facilities: ["1 AC bedroom", "Attached bathroom","Infinity pool", "Free breakfast", "Kids' play area", "Entertainment area", "Mic and Sound", "Wi-Fi","View point","Child above 7 counts","Liquor not allowed","View point"],
  know: [["Weekend price starts from ", "₹12,200"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,100"], ["Network", "Vi, Jio, BSNL"],["Offroad trekking", "Extra payable"]] },
/*Resort-5 --> CND05-DOUBLE TREE COTTAGE */
{ id: "cnd-05", folder: "cnd05-double-tree-cottage", name: "(CND)05-DOUBLE TREE COTTAGE", price: 5900, priceLabel: "starting price", guests: [2,4],
  images: ["cnd05-1.webp", "cnd05-2.webp", "cnd05-3.webp", "cnd05-4.webp", "cnd05-5.webp"],
  intro: "Double room tree cottage with attached washroom and balcony",
  facilities: ["2 bedroom", "Attached bathroom","Infinity pool", "Free breakfast", "Kids' play area", "Entertainment area", "Mic and Sound", "Wi-Fi","View point","Child above 7 counts","Liquor not allowed","View point"],
  know: [["Weekend price starts from ", "₹6,400"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,100"], ["Network", "Vi, Jio, BSNL"],["Offroad trekking", "Extra payable"]] },
/*Resort-6 --> CND06-FAMILY ROOM FRAME */
{ id: "cnd-06", folder: "cnd06-family-room-frame", name: "(CND)06-FAMILY ROOM FRAME", price: 8900, priceLabel: "starting price", guests: [5,14],
  images: ["cnd06-1.webp", "cnd06-2.webp", "cnd06-3.webp", "cnd06-4.webp", "cnd06-5.webp"],
  intro: "Single room family cottage with three king size bed, balcony, washroom",
  facilities: [" 1 room with 3 king size bed", "Attached bathroom","Infinity pool", "Free breakfast", "Kids' play area", "Entertainment area", "Mic and Sound", "Wi-Fi","View point","Child above 7 counts","Liquor not allowed","View point"],
  know: [["Weekend price starts from ", "₹9,400"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,100"], ["Network", "Vi, Jio, BSNL"],["Offroad trekking", "Extra payable"]] },
/*Resort-7 --> CND07-SINGLE COTTAGE*/
{ id: "cnd-07", folder: "cnd07-single-cottage",name: "(CND)07-SINGLE COTTAGE", price: 6500, priceLabel: "starting price", guests: [2,4],
  images: ["cnd07-1.webp", "cnd07-2.webp", "cnd07-3.webp", "cnd07-4.webp", "cnd07-5.webp"],
  intro: "Single room cottage with balcony washroom and living room",
  facilities: ["1 bedroom", "Attached bathroom","Infinity pool", "Free breakfast", "Kids' play area", "Entertainment area", "Mic and Sound", "Wi-Fi","View point","Child above 7 counts","Liquor not allowed","View point"],
  know: [["Weekend price starts from ", "₹6,800"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,100"], ["Network", "Vi, Jio, BSNL"],["Offroad trekking", "Extra payable"]] },
/*Resort-8--> NHR01-FAMILY COTTAGE*/
{ id: "nhr-01", folder: "nhr01-family-cottage", name: " (NHR)01-FAMILY COTTAGE", price: 12000, priceLabel: "starting price", guests: [9,15],
  childAge: "6–12", childRate: 700,
  images: ["nhr01-1.webp", "nhr01-2.webp", "nhr01-3.webp", "nhr01-4.webp", "nhr01-5.webp", "nhr01-6.webp"],
  intro: "3 room cottage with balcony washroom and living room",
  facilities: ["3 Ac Bedrooms", "Attached bathroom","Infinity pool", "Free breakfast", "Kids' play area", "Entertainment area", "Mic and Sound", "Wi-Fi","View point","Kitchen facility","Liquor not allowed","BBQ Space"],
  know: [["Weekend price starts from ", "₹14000"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,000"], ["Network", "Vi, Jio, BSNL"],["Child (6 to 12)", "₹700"],["Campfire"," ₹500"],[" Bluetooth Speaker Time","9:30 PM"]] },
/*Resort-9--> HV01-FULL PROPERTY*/
{ id: "hv-01", folder: "hv01-full-property", name: " (HV)01-FULL PROPERTY", price: 40000, priceLabel: "starting price", guests: [40,55],
  childAge: "6–12", childRate: 600,
  images: ["hv01-1.webp", "hv01-2.webp", "hv01-3.webp", "hv01-4.webp", "hv01-5.webp", "hv01-6.webp", "hv01-7.webp"],
  intro: "Full property for families and groups",
  facilities: ["Adult per head ₹1300","Bedrooms with addiitional bed facility", "Attached bathroom","Infinity pool", "Free breakfast", "Kids' play area", "Entertainment area", "Mic and Sound", "Wi-Fi","View point","Kitchen facility","Liquor not allowed","BBQ Space"],
  know: [["Weekend price starts from ", "₹45000"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,000"], ["Network", "Vi, Jio, BSNL"],["Child (6 to 12)", "₹600"],[" Bluetooth Speaker Time","9:30 PM"]] },
/*Resort-10-->MSK01-ENOKI FAMILY HUT */
{ id: "msk-01", folder: "msk01-enoki-family-hut", name: " (MSK)01- ENOKI FAMILY HUT", price: 80000, priceLabel: "starting price", guests: [4,6],
  images: ["msk01-1.webp", "msk01-2.webp", "msk01-3.webp", "msk01-4.webp", "msk01-5.webp"],
  intro: "A family hut for perfect stay ",
  facilities: ["2 AC Bedrooms ", "Attached bathroom","Infinity pool", "Free breakfast", "Kids' play area", "Entertainment area", "Mic and Sound", "Wi-Fi","View point","Kitchen facility","Liquor not allowed","BBQ Space"],
  know: [["Weekend price starts from ", "Null"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,100"], ["Network", "Vi, Jio, BSNL"],["Child (5 to 12)", "₹700"]] },
/*Resort-11-->MSK02-FULL PROPERTY */
{ id: "msk-02", folder: "msk02-full-property", name: " (MSK)02-FULL PROPERTY", price: 30000, priceLabel: "starting price", guests: [18,25],
  images: ["msk02-1.webp", "msk02-2.webp", "msk02-3.webp", "msk02-4.webp", "msk02-5.webp"],
  intro: "Full property  stay for families",
  facilities: ["Full propert includes 3 different villas in one compound", "A frame(15 pax)","Family hut(6pax)","Couple hut(2)","Infinity pool", "Free breakfast", "Kids' play area", "Entertainment area", "Mic and Sound", "Wi-Fi","View point","Kitchen facility","Liquor not allowed","BBQ Space"],
  know: [["Weekend price starts from ", "Null"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Extra adult", "₹1,200"], ["Network", "Vi, Jio, BSNL"],["Child (5 to 12)", "₹700"]] },
/*Resort-12-->WD01-HORIZON DOME */
{ id: "wd-01", folder: "wd01-horizon-dome", name: " (WD)01- HORIZON DOME", price:6500, priceLabel: "starting price", guests: [2,4],
  images: ["wd01-1.webp", "wd01-2.webp", "wd01-3.webp", "wd01-4.webp", "wd01-5.webp"],
  intro: "A camping dome perfect for a stay with family ",
  facilities: ["1 AC Bedroom ", "Attached bathroom","Infinity pool", "Free breakfast","270° panoramic views", "Entertainment area", "King-size bed", "Wi-Fi","Liquor not allowed","BBQ Space"],
  know: [["Weekend price starts from ", "₹7,000"],["Check-in / check-out", "3:00 PM / 12:00 PM"], ["Network", "Vi, Jio, BSNL"],["Child (5 to 12)", "Null"]] },
/*Resort-13-->WD02-CAMPING DOME */
{ id: "wd-02", folder: "wd02-camping-dome", name: " (WD)02- CAMPING DOME", price:8000, priceLabel: "starting price", guests: [6,12],
  images: ["wd02-1.webp", "wd02-2.webp", "wd02-3.webp", "wd02-4.webp", "wd02-5.webp"],
  intro: "A couple dome for perfect stay ",
  facilities: ["AC Bedrooms ", "Attached bathroom","Infinity pool", "Free breakfast","Bunk beds", "Entertainment area", "Spacious stay for larger groups", "Wi-Fi","Liquor not allowed","BBQ Space"],
  know: [["Weekend price starts from ", "₹9,000"],["Check-in / check-out", "3:00 PM / 12:00 PM"],["Extra adult", "₹1,000"], ["Network", "Vi, Jio, BSNL"],["Child (5 to 12)", "Null"]] },
/*Resort-14-->SNC01-FAMILY COTTAGE*/
{ id: "snc-01", folder: "snc01-family-cottage", name: " (SNC)01-FAMILY COTTAGE", price:20000, priceLabel: "starting price", guests: [15,35],
  images: ["snc01-1.webp", "snc01-2.webp", "snc01-3.webp", "snc01-4.webp", "snc01-5.webp"],
  intro: "A full property stay for family and friends ",
  facilities: ["2 Villas","AC Bedrooms ", "Attached bathroom","Outdoor bathroom","Infinity pool", "Free breakfast","Extra beds","Kids' play area", "Entertainment area"," Party Hall with Mic and Sound","3 Open hut for relaxing ", "Spacious stay for larger groups", "Wi-Fi","Liquor not allowed","BBQ Space"],
  know: [["Weekend price starts from ", "₹25,000"],["Check-in / check-out", "3:00 PM / 12:00 PM"],["Extra adult", "₹1,000"], ["Network", "Vi, Jio, BSNL"],["Child (5 to 12)", "Null"]] },
/*Resort-15-->DIMO01-ROUND VILLA  */
{ id: "dimo-01", folder: "dimo01-round-villa", name: " (DIMO)01-ROUND VILLA-502", price:6500, priceLabel: "starting price", guests: [2,4],
  images: ["dimo01-1.webp", "dimo01-2.webp", "dimo01-3.webp", "dimo01-4.webp", "dimo01-5.webp"],
  intro: "A single room perfect for a stay with family ",
  facilities: ["1 AC Bedroom ", "Attached bathroom","Infinity pool(Common)", "Free breakfast","Mini bar", "Entertainment area", "King-size bed", "Wi-Fi","Liquor not allowed","BBQ Space"],
  know: [["Weekend price starts from ", "₹7,000"],["Check-in / check-out", "2:00 PM / 11:00 PM"], ["Network", "Vi, Jio, BSNL"],["Child (5 to 12)", "Null"],["Pool Timing","8:00 am/8:00pm"]] },
/*Resort-16-->DIMO02-PREMIUM CASTLE  */
{ id: "dimo-02", folder: "dimo02-premium-castle", name: " (DIMO)02-PREMIUM CASTLE", price:7000, priceLabel: "starting price", guests: [2,4],
  images: ["dimo02-1.webp", "dimo02-2.webp", "dimo02-3.webp", "dimo02-4.webp", "dimo02-5.webp"],
  intro: "A single room perfect for a stay with family ",
  facilities: ["1 AC Bedroom ", "Attached bathroom","Infinity pool(Common)", "Free breakfast","Mini bar", "Entertainment area", "King-size bed", "Wi-Fi","Liquor not allowed","BBQ Space"],
  know: [["Weekend price starts from ", "₹7,500"],["Check-in / check-out", "2:00 PM / 11:00 PM"], ["Network", "Vi, Jio, BSNL"],["Child (5 to 12)", "Null"],["Pool Timing","8:00 am/8:00pm"]] },
/*Resort-17-->DIMO03-VALLEY VILLA */
{ id: "dimo-03", folder: "dimo03-valley-villa", name: " (DIMO)03-VALLEY VILLA", price:6000, priceLabel: "starting price", guests: [2,4],
  images: ["dimo03-1.webp", "dimo03-2.webp", "dimo03-3.webp", "dimo03-4.webp", "dimo03-5.webp"],
  intro: "A single room perfect for a stay with family ",
  facilities: ["1 AC Bedroom ", "Attached bathroom","Infinity pool(Common)", "Free breakfast","Mini bar", "Entertainment area", "King-size bed", "Wi-Fi","Liquor not allowed","BBQ Space"],
  know: [["Weekend price starts from ", "₹6,500"],["Check-in / check-out", "2:00 PM / 11:00 PM"], ["Network", "Vi, Jio, BSNL"],["Child (5 to 12)", "Null"],["Pool Timing","8:00 am/8:00pm"]] },
/*Resort-18-->DIMO04-LUXURY CASTLE */
{ id: "dimo-04", folder: "dimo04-luxury-castle", name: " (DIMO)04-LUXURY CASTLE", price:6000, priceLabel: "starting price", guests: [2,4],
  images: ["dimo04-1.webp", "dimo04-2.webp", "dimo04-3.webp", "dimo04-4.webp", "dimo04-5.webp"],
  intro: "A single room perfect for a stay with family ",
  facilities: ["1 AC Bedroom ", "Attached bathroom","Infinity pool(Common)", "Free breakfast","Mini bar", "Entertainment area", "King-size bed", "Wi-Fi","Liquor not allowed","BBQ Space"],
  know: [["Weekend price starts from ", "₹6,500"],["Check-in / check-out", "2:00 PM / 11:00 PM"], ["Network", "Vi, Jio, BSNL"],["Child (5 to 12)", "Null"],["Pool Timing","8:00 am/8:00pm"]] },
/*Resort-19-->ATB01-ROCK CASTLE */
{ id: "atb-01", folder: "", name: " (ATB)01-ROCK CASTLE", price:9000, priceLabel: "starting price", guests: [10,15],
  images: ["atb01-1.webp", "atb01-2.webp", "atb01-3.webp", "atb01-4.webp", "atb01-5.webp"],
  intro: "A full property banglow for family and friends ",
  facilities: ["1 BEDROOM 1 DOMETRY", "Attached bathroom","Common pool", "Free breakfast","Extra beds","Kids play area", "Entertainment area"," Party Hall with Mic and Sound","Kitchen Facility (Rs-500)", "Wi-Fi","BBQ Space"],
  know: [["Weekend price starts from ", "₹10,000"],["Check-in / check-out", "2:00 PM / 11:00 PM"],["Extra adult", "₹750"], ["Network", "Vi, Jio, BSNL"],["Child (7 to 12)", "250"]] },
/*Resort-20-->ATB01-BANGLOW STAY */
{ id: "atb-02", folder: "atb02-banglow-stay", name: " (ATB)02-BANGLOW STAY", price:9000, priceLabel: "starting price", guests: [10,15],
  images: ["atb02-1.webp", "atb02-2.webp", "atb02-3.webp", "atb02-4.webp", "atb02-5.webp"],
  intro: "A full property banglow for family and friends ",
  facilities: ["3 Bedrooms ", "Attached bathroom","Common pool", "Free breakfast","Extra beds","Kids play area", "Entertainment area"," Party Hall with Mic and Sound", "Kitchen Facility (Rs-500)", "Wi-Fi","BBQ Space"],
  know: [["Weekend price starts from ", "₹10,000"],["Check-in / check-out", "2:00 PM / 11:00 PM"],["Extra adult", "₹750"], ["Network", "Vi, Jio, BSNL"],["Child (7 to 12)", "250"]] },
/*Resort-21-->MTP01-FULL PROPERTY */
{ id: "mtp-01", folder: "mtp01-full-property", name: " (MTP)01-FULL PROPERTY", price:25000, priceLabel: "starting price", guests: [20,30],
  images: ["mtp01-1.webp", "mtp01-2.webp", "mtp01-3.webp", "mtp01-4.webp", "mtp01-5.webp","mtp01-6.webp","mtp01-7.webp"],
  intro: "A luxury full property for family and friends ",
  facilities: ["4 Bedrooms + Dormitory", "Attached bathroom","Private infinite pool", "Free breakfast","Extra beds","Kids' play area", "Entertainment area"," Party Hall with Mic and Sound", "Kitchen Facility", "Wi-Fi","BBQ Space"],
  know: [["Weekend price starts from ", "₹30,000"],["Check-in / check-out", "3:00 PM / 12:00 PM"],["Extra adult", "₹1000"], ["Network", "Vi, Jio, BSNL"],["Child (6 to 12)", "₹500"]] },
/*Resort-22-->DUR01-TREE SPACE 
{ id: "dur-01", name: " (DUR)01-TREE SPACE ", price:22000, priceLabel: "starting price", guests: [15,15],
  images: ["dur01-1.webp", "dur01-2.webp", "dur01-3.webp", "dur01-4.webp", "dur01-5.webp","dur01-6.webp","dur01-7.webp"],
  intro: "A premium resort with private infinity pool",
  facilities: ["2 Bedrooms + 2 Dormitory", "Attached bathroom","Private infinite pool", "Complimentary breakfast","king size bed","Kids play area", "Entertainment area"," Party Hall with Mic and Sound", "Kitchen Facility", "Wi-Fi","BBQ Space"],
  know: [["Weekend price starts from ", "₹30,000"],["Check-in / check-out", "3:00 PM / 12:00 PM"],["Extra adult", "₹1000"], ["Network", "Vi, Jio, BSNL"],["Child (6 to 12)", "₹500"]] },
*/
];
