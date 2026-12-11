/* =====================================================================
   OMODA | JAECOO SEREMBAN · SETTINGS AND CAR DATA  (edit here)
   Change your number, name or prices here. Nothing else needs touching.
   ===================================================================== */
const AGENT = {
  name: "OMODA JAECOO",            // used in WhatsApp messages: "Hi OMODA JAECOO, ..."
  phone: "60132220399",            // WhatsApp number: 60 + number, no + or spaces
  phoneLabel: "013-222 0399",
  area: "Seremban & Negeri Sembilan",
};

/* Monthly estimate on the model cards: 10% down payment, 9 years, 3.0% flat */
const EST = { down: 0.10, years: 9, rate: 3.0 };

/* ---------------------------------------------------------------------
   MODELS
   brand:    "JAECOO" or "OMODA"
   type:     "SUV", "EV" or "PHEV"   (used by the filter tabs)
   img:      picture in images/ (put your own photo there with this exact name)
   variants: [variant name, price in RM]   (price 0 = "Ask for price")
   specs:    short key points shown on the card
   Prices: on-the-road without insurance, Peninsular Malaysia, as listed by
   OMODA | JAECOO Malaysia (Dec 2026). Check the official price list PDFs
   and update here whenever prices change.
   --------------------------------------------------------------------- */
const MODELS = [
  {name:"J5", brand:"JAECOO", type:"SUV", img:"jaecoo-j5.png", tag:"Best value",
   variants:[["1.5T", 108000]],
   specs:["1.5L turbo, 147 PS", "B-segment SUV, locally assembled", "18\" alloy wheels"]},

  {name:"J5 EV", brand:"JAECOO", type:"EV", img:"jaecoo-j5-ev.png", tag:"Electric",
   variants:[["EV", 118800]],
   specs:["100% electric, 211 PS", "Up to 461 km range (NEDC)", "Colours: Alpine Green, Fjord Grey, Carbon Crystal Black"]},

  {name:"J7", brand:"JAECOO", type:"SUV", img:"jaecoo-j7.png",
   variants:[["2WD", 138800], ["AWD", 148800]],
   specs:["14.8\" infotainment, Apple CarPlay & Android Auto", "Ventilated seats", "19\" alloy wheels"]},

  {name:"J7 PHEV", brand:"JAECOO", type:"PHEV", img:"jaecoo-j7-phev.png", tag:"Plug-in hybrid",
   variants:[["PHEV", 158800]],
   specs:["Plug-in hybrid SUV", "Drive on electric for daily trips", "Petrol engine for long journeys"]},

  {name:"J8", brand:"JAECOO", type:"SUV", img:"jaecoo-j8.png", tag:"Flagship",
   variants:[["2WD", 178800], ["AWD", 198800]],
   specs:["Intelligent AWD with torque vectoring (AWD)", "CDC adaptive suspension", "20\" alloy wheels · dual 12.3\" displays"]},

  {name:"C7", brand:"OMODA", type:"SUV", img:"omoda-c7.png", tag:"New",
   variants:[["Launch price", 129000]],
   specs:["Launch price for the first 1,000 deliveries by 31 Dec 2026", "Terms and conditions apply"]},

  {name:"C9", brand:"OMODA", type:"SUV", img:"omoda-c9.png",
   variants:[["From", 168800]],
   specs:["Premium flagship SUV", "Ask for variants and current promotion"]},

  {name:"C9 PHEV", brand:"OMODA", type:"PHEV", img:"omoda-c9-phev.png", tag:"Plug-in hybrid",
   variants:[["AWD", 208800]],
   specs:["395 kW / 650 Nm system output", "Up to 169 km electric range (NEDC)", "0–100 km/h in 4.9s"]},
];

/* Frequently asked questions: [question, answer] */
const FAQ = [
  ["Can I book a test drive?", "Yes. Tap \"Book a test drive\", choose your model and a time that suits you, and we confirm on WhatsApp."],
  ["What documents do I need for a car loan?", "IC and your latest 3 months' payslips. If you own a business: SSM and 3 months' bank statements."],
  ["Is the monthly instalment on this page final?", "No, it is an estimate. Your final rate and instalment depend on bank approval. WhatsApp us and we check the best rate for you."],
  ["Can I trade in my current car?", "Yes. Send us your car model, year and mileage on WhatsApp for a trade-in quote."],
];
