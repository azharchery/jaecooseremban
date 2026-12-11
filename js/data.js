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
   brochure: link to the official brochure PDF on omodajaecoo.com.my ("" hides the button)
   service:  [first service, then every ..., official maintenance schedule PDF(s)]
   colours:  optional [colour name, file in images/colours/, swatch hex]
             the first colour is the one shown when the page opens
   variants: [variant name, price in RM]   (price 0 = "Ask for price")
   specs:    short key points shown on the card
   Prices: on-the-road without insurance, Peninsular Malaysia, as listed by
   OMODA | JAECOO Malaysia (Dec 2026). Check the official price list PDFs
   and update here whenever prices change.
   --------------------------------------------------------------------- */
const MODELS = [
  {name:"J5", brand:"JAECOO", type:"SUV", img:"jaecoo-j5.png", tag:"Best value",
   brochure:"https://www.omodajaecoo.com.my/themes/demo/assets/pdf/J5_Brochure.pdf",
   service:["1,000 km or 1 month (free)", "10,000 km or 6 months", [["Schedule", "https://www.omodajaecoo.com.my/themes/demo/assets/pdf/J5_Maintenance_Schedule.pdf"]]],
   variants:[["1.5T", 108000]],
   specs:["1.5L turbo, 147 PS", "B-segment SUV, locally assembled", "18\" alloy wheels"]},

  {name:"J5 EV", brand:"JAECOO", type:"EV", img:"jaecoo-j5-ev.png", tag:"Electric",
   brochure:"https://www.omodajaecoo.com.my/themes/demo/assets/pdf/J5EV_Brochure.pdf",
   service:["1,000 km or 1 month (free)", "20,000 km or 12 months", [["Schedule", "https://www.omodajaecoo.com.my/themes/demo/assets/pdf/J5EV-Maintenance-Schedule.pdf"]]],
   variants:[["Standard", 118800]],
   specs:["100% electric, 211 PS", "Up to 461 km range (NEDC)", "Colours: Alpine Green, Fjord Grey, Carbon Crystal Black"],
   colours:[["Fjord Grey", "jaecoo-j5-ev-fjord-grey.png", "#9b9792"], ["Alpine Green", "jaecoo-j5-ev-alpine-green.png", "#3f7d78"], ["Carbon Crystal Black", "jaecoo-j5-ev-carbon-crystal-black.png", "#1d1e21"]]},

  {name:"J7", brand:"JAECOO", type:"SUV", img:"jaecoo-j7.png",
   brochure:"https://www.omodajaecoo.com.my/themes/demo/assets/brochure/J7_brochure_website.pdf",
   service:["1,000 km or 1 month (free)", "10,000 km or 6 months", [["Schedule", "https://www.omodajaecoo.com.my/themes/demo/assets/pdf/J7-AWD-Maintenance-Schedule.pdf"]]],
   variants:[["AWD", 148800]],
   specs:["14.8\" infotainment, Apple CarPlay & Android Auto", "Ventilated seats", "19\" alloy wheels"]},

  {name:"J7 PHEV", brand:"JAECOO", type:"PHEV", img:"jaecoo-j7-phev.png", tag:"Plug-in hybrid",
   brochure:"https://www.omodajaecoo.com.my/themes/demo/assets/pdf/J7_PHEV_Brochure.pdf",
   service:["1,000 km or 1 month (free)", "10,000 km or 12 months", [["Schedule", "https://www.omodajaecoo.com.my/themes/demo/assets/pdf/J7-PHEV-Maintenance-Schedule.pdf"]]],
   variants:[["Standard", 158800]],
   specs:["Plug-in hybrid SUV", "Drive on electric for daily trips", "Petrol engine for long journeys"]},

  {name:"J8", brand:"JAECOO", type:"SUV", img:"jaecoo-j8.png", tag:"Flagship",
   brochure:"https://www.omodajaecoo.com.my/themes/demo/assets/pdf/J8_Brochure.pdf",
   service:["1,000 km or 1 month (free)", "10,000 km or 6 months", [["2WD", "https://www.omodajaecoo.com.my/themes/demo/assets/pdf/Jaecoo-J8-2WD-Maintenance-Schedule.pdf"], ["AWD", "https://www.omodajaecoo.com.my/themes/demo/assets/pdf/Jaecoo-J8-AWD-Maintenance-Schedule.pdf"]]],
   variants:[["2WD", 178800], ["AWD", 198800]],
   specs:["Intelligent AWD with torque vectoring (AWD)", "CDC adaptive suspension", "20\" alloy wheels · dual 12.3\" displays"],
   colours:[["Olive Grey", "jaecoo-j8-olive-grey.png", "#456a6b"], ["Carbon Crystal Black", "jaecoo-j8-carbon-crystal-black.png", "#1d1e21"], ["Khaki White", "jaecoo-j8-khaki-white.png", "#ecebe6"]]},

  {name:"C7", brand:"OMODA", type:"SUV", img:"omoda-c7.png", tag:"New",
   brochure:"https://www.omodajaecoo.com.my/themes/demo/assets/pdf/C7_Brochure.pdf",
   service:["1,000 km or 1 month (free)", "10,000 km or 6 months", [["Schedule", "https://www.omodajaecoo.com.my/themes/demo/assets/pdf/Omoda_C7_Maintenance_Schedule.pdf"]]],
   variants:[["Standard (launch price)", 129000]],
   specs:["Launch price for the first 1,000 deliveries by 31 Dec 2026", "Terms and conditions apply"],
   colours:[["Khaki White", "omoda-c7-khaki-white.png", "#ecebe6"], ["Carbon Crystal Black", "omoda-c7-carbon-crystal-black.png", "#1d1e21"], ["Moonlight Silver", "omoda-c7-moonlight-silver.png", "#a8b3bd"]]},

  {name:"C9", brand:"OMODA", type:"SUV", img:"omoda-c9.png",
   brochure:"https://www.omodajaecoo.com.my/themes/demo/assets/pdf/C9_Brochure.pdf",
   service:["1,000 km or 1 month (free)", "10,000 km or 6 months", [["2WD", "https://www.omodajaecoo.com.my/themes/demo/assets/pdf/C9_2WD_Maintenance_Schedule.pdf"], ["AWD", "https://www.omodajaecoo.com.my/themes/demo/assets/pdf/C9_AWD_Maintenance_Schedule.pdf"]]],
   variants:[["2WD", 168800]],
   specs:["Premium flagship SUV", "2.0L turbo, 257 hp, 400 Nm (2WD)", "Matte Grey is an extra RM 3,000"],
   colours:[["Matte Grey", "omoda-c9-matte-grey.png", "#77797c"], ["Carbon Crystal Black", "omoda-c9-carbon-crystal-black.png", "#1d1e21"], ["Khaki White", "omoda-c9-khaki-white.png", "#ecebe6"]]},

  {name:"C9 PHEV", brand:"OMODA", type:"PHEV", img:"omoda-c9-phev.png", tag:"Plug-in hybrid",
   brochure:"https://www.omodajaecoo.com.my/themes/demo/assets/brochure/C9PHEV-Brochure.pdf",
   service:["1,000 km or 1 month (free)", "10,000 km or 6 months", [["Schedule", "https://www.omodajaecoo.com.my/themes/demo/assets/pdf/Omoda_C9_PHEV_Maintenance_Schedule.pdf"]]],
   variants:[["AWD", 208800]],
   specs:["395 kW / 650 Nm system output", "Up to 169 km electric range (NEDC)", "0–100 km/h in 4.9s"],
   colours:[["Matte Grey", "omoda-c9-phev-matte-grey.png", "#77797c"], ["Carbon Crystal Black", "omoda-c9-phev-carbon-crystal-black.png", "#1d1e21"], ["Khaki White", "omoda-c9-phev-khaki-white.png", "#ecebe6"]]},
];

/* Frequently asked questions: [question, answer] */
const FAQ = [
  ["How often does my car need a service?", "Most models every 10,000 km or 6 months, whichever comes first. J5 EV every 20,000 km or 12 months; J7 PHEV every 10,000 km or 12 months. The first service is at 1,000 km or 1 month. See the Service & Maintenance section for each model."],
  ["Can I book a test drive?", "Yes. Tap \"Book a test drive\", choose your model and a time that suits you, and we confirm on WhatsApp."],
  ["What documents do I need for a car loan?", "IC and your latest 3 months' payslips. If you own a business: SSM and 3 months' bank statements."],
  ["Is the monthly instalment on this page final?", "No, it is an estimate. Your final rate and instalment depend on bank approval. WhatsApp us and we check the best rate for you."],
  ["Can I trade in my current car?", "Yes. Send us your car model, year and mileage on WhatsApp for a trade-in quote."],
];
