/* =====================================================================
   BLACK LOYAL AUTO PARTS & LOGISTICS — PRODUCT CATALOG
   ---------------------------------------------------------------------
   HOW TO EDIT (no coding knowledge needed):
   • To ADD a product: copy one block { ... }, paste it below, and change
     the text. Keep the commas and quotes exactly as they are.
   • "cat" must be one of the category ids listed in CATEGORIES below.
   • "img" is the photo file inside the "images" folder, e.g.
     "images/brake-pads.jpg". Leave it as "" if there is no photo yet:
     the site will show the category icon instead.
   • "en" = English text, "sw" = Swahili text.
   ===================================================================== */

const CATEGORIES = [
  { id: "suspension", en: "Suspension & Steering", sw: "Suspensheni na Usukani" },
  { id: "brakes",     en: "Brakes",                sw: "Breki" },
  { id: "filters",    en: "Filters",               sw: "Vichujio" },
  { id: "engine",     en: "Engine & Ignition",     sw: "Injini na Uwashaji" },
  { id: "sensors",    en: "Sensors & Electronics", sw: "Sensa na Elektroniki" },
  { id: "electrical", en: "Electrical",            sw: "Umeme" },
  { id: "cooling",    en: "Cooling",               sw: "Mfumo wa Kupoza" },
  { id: "fuel",       en: "Fuel System",           sw: "Mfumo wa Mafuta" },
  { id: "lighting",   en: "Lighting",              sw: "Taa" },
  { id: "body",       en: "Body & Interior",       sw: "Bodi na Ndani ya Gari" },
  { id: "clutch",     en: "Clutch",                sw: "Klachi" },
  { id: "tyres",      en: "Tyres",                 sw: "Matairi" },
  { id: "moto",       en: "Motorcycle Parts",      sw: "Vipuri vya Pikipiki" }
];

const PRODUCTS = [
  /* ---------- Suspension & Steering ---------- */
  { id: "shock-absorbers", cat: "suspension", img: "images/shock-absorbers.jpg",
    name: { en: "Shock absorbers", sw: "Shock absorbers" },
    desc: { en: "Smooth, stable ride on rough roads. Front and rear.", sw: "Safari laini na thabiti kwenye barabara mbaya. Mbele na nyuma." } },
  { id: "ball-joints", cat: "suspension", img: "images/ball-joints.jpg",
    name: { en: "Ball joints", sw: "Ball joints" },
    desc: { en: "Keep your steering precise and your wheels aligned.", sw: "Huweka usukani sahihi na magurudumu yakiwa sawa." } },
  { id: "control-arms", cat: "suspension", img: "images/control-arms.jpg",
    name: { en: "Control arms", sw: "Control arms (mikono ya suspensheni)" },
    desc: { en: "Strong arms that connect the suspension to the frame.", sw: "Mikono imara inayounganisha suspensheni na fremu ya gari." } },
  { id: "tie-rod-ends", cat: "suspension", img: "images/tie-rod-ends.jpg",
    name: { en: "Tie rod ends", sw: "Tie rod ends" },
    desc: { en: "Restore tight, responsive steering.", sw: "Rudisha usukani imara unaoitikia vizuri." } },
  { id: "stabilizer-links", cat: "suspension", img: "images/stabilizer-links.jpg",
    name: { en: "Stabilizer links", sw: "Stabilizer links" },
    desc: { en: "Reduce body roll and knocking noises in corners.", sw: "Hupunguza kuyumba kwa gari na milio ya kugonga kwenye kona." } },
  { id: "leaf-springs", cat: "suspension", img: "images/leaf-springs.jpg",
    name: { en: "Leaf springs", sw: "Springi bapa (leaf springs)" },
    desc: { en: "Heavy-duty springs for pickups, trucks and vans.", sw: "Springi imara kwa pickup, malori na vani." } },
  { id: "suspension-bushings", cat: "suspension", img: "images/suspension-bushings.jpg",
    name: { en: "Heavy-duty suspension bushings", sw: "Bushi za suspensheni (heavy duty)" },
    desc: { en: "Absorb vibration and stop rattles. Built for tough roads.", sw: "Hufyonza mtetemo na kuzuia kelele. Zimeundwa kwa barabara ngumu." } },
  { id: "wheel-bearings", cat: "suspension", img: "images/wheel-bearings.jpg",
    name: { en: "Wheel bearings", sw: "Bearing za magurudumu" },
    desc: { en: "Quiet, smooth-turning wheels. Stop the humming noise.", sw: "Magurudumu yanayozunguka kwa utulivu. Ondoa mlio wa kuvuma." } },
  { id: "wheel-hubs", cat: "suspension", img: "images/wheel-hubs.jpg",
    name: { en: "Wheel hubs", sw: "Hub za magurudumu" },
    desc: { en: "Complete hub assemblies for secure wheel mounting.", sw: "Hub kamili kwa ufungaji salama wa gurudumu." } },

  /* ---------- Brakes ---------- */
  { id: "brake-pads", cat: "brakes", img: "images/brake-pads.jpg",
    name: { en: "Brake pads", sw: "Brake pads (pedi za breki)" },
    desc: { en: "Reliable stopping power for everyday driving.", sw: "Nguvu ya kusimama unayoweza kuitegemea kila siku." } },
  { id: "brake-calipers", cat: "brakes", img: "images/brake-calipers.jpg",
    name: { en: "Brake calipers", sw: "Kalipa za breki" },
    desc: { en: "Even clamping force for safe, straight braking.", sw: "Hubana sawasawa kwa breki salama na zilizonyooka." } },
  { id: "brake-shoes", cat: "brakes", img: "images/brake-shoes.jpg",
    name: { en: "Brake shoes", sw: "Brake shoes (viatu vya breki)" },
    desc: { en: "For drum brakes. Long-lasting lining.", sw: "Kwa breki za ngoma (drum). Hudumu muda mrefu." } },
  { id: "brake-discs", cat: "brakes", img: "images/brake-discs.jpg",
    name: { en: "Brake discs (rotors)", sw: "Diski za breki (rotors)" },
    desc: { en: "Smooth braking without vibration.", sw: "Breki laini bila mtetemo." } },
  { id: "master-cylinders", cat: "brakes", img: "images/master-cylinders.jpg",
    name: { en: "Brake master cylinders", sw: "Master cylinder ya breki" },
    desc: { en: "Firm brake pedal and steady hydraulic pressure.", sw: "Pedali ya breki imara na shinikizo thabiti la mafuta ya breki." } },

  /* ---------- Filters ---------- */
  { id: "oil-filters", cat: "filters", img: "images/oil-filters.jpg",
    name: { en: "Oil filters", sw: "Vichujio vya oili" },
    desc: { en: "Keep engine oil clean and protect your engine.", sw: "Huweka oili ya injini safi na kulinda injini yako." } },
  { id: "air-filters", cat: "filters", img: "images/air-filters.jpg",
    name: { en: "Air filters", sw: "Vichujio vya hewa" },
    desc: { en: "Clean air for more power and better fuel economy. Essential on dusty roads.", sw: "Hewa safi kwa nguvu zaidi na matumizi bora ya mafuta. Muhimu kwenye barabara zenye vumbi." } },
  { id: "fuel-filters", cat: "filters", img: "images/fuel-filters.jpg",
    name: { en: "Fuel filters", sw: "Vichujio vya mafuta" },
    desc: { en: "Stop dirt from reaching your injectors and pump.", sw: "Huzuia uchafu kufika kwenye injekta na pampu." } },

  /* ---------- Engine & Ignition ---------- */
  { id: "spark-plugs", cat: "engine", img: "images/spark-plugs.jpg",
    name: { en: "Spark plugs", sw: "Plagi (spark plugs)" },
    desc: { en: "Strong spark for easy starts and smooth running.", sw: "Cheche imara kwa kuwasha kwa urahisi na injini kwenda vizuri." } },
  { id: "ignition-coils", cat: "engine", img: "images/ignition-coils.jpg",
    name: { en: "Ignition coils", sw: "Koili za uwashaji" },
    desc: { en: "Fix misfires and restore lost power.", sw: "Rekebisha injini inayokwama na urudishe nguvu iliyopotea." } },

  /* ---------- Sensors & Electronics ---------- */
  { id: "air-flow-meters", cat: "sensors", img: "images/air-flow-meters.jpg",
    name: { en: "Air flow meters (MAF)", sw: "Air flow meter (MAF)" },
    desc: { en: "Accurate air readings for the correct fuel mixture.", sw: "Vipimo sahihi vya hewa kwa mchanganyiko sahihi wa mafuta." } },
  { id: "oxygen-sensors", cat: "sensors", img: "images/oxygen-sensors.jpg",
    name: { en: "Oxygen sensors", sw: "Sensa za oksijeni" },
    desc: { en: "Better fuel economy and no more check-engine light.", sw: "Matumizi bora ya mafuta na kuzima taa ya “check engine”." } },
  { id: "abs-sensors", cat: "sensors", img: "images/abs-sensors.jpg",
    name: { en: "ABS sensors", sw: "Sensa za ABS" },
    desc: { en: "Keep your anti-lock brakes working safely.", sw: "Huweka breki za ABS zikifanya kazi kwa usalama." } },
  { id: "ecu", cat: "sensors", img: "images/ecu.jpg",
    name: { en: "ECU units", sw: "ECU (kompyuta ya injini)" },
    desc: { en: "Engine control units. Send your part number for an exact match.", sw: "Kompyuta za kuongoza injini. Tuma namba ya kipuri ili kupata inayolingana kabisa." } },

  /* ---------- Electrical ---------- */
  { id: "batteries", cat: "electrical", img: "images/batteries.jpg",
    name: { en: "Car batteries", sw: "Betri za magari" },
    desc: { en: "Dependable starting power, in many sizes.", sw: "Nguvu ya kuwasha unayoweza kuitegemea, kwa saizi nyingi." } },
  { id: "alternators", cat: "electrical", img: "images/alternators.jpg",
    name: { en: "Alternators", sw: "Alternator" },
    desc: { en: "Keep your battery charged and your electrics running.", sw: "Huchaji betri na kuendesha mfumo wa umeme." } },
  { id: "starter-motors", cat: "electrical", img: "images/starter-motors.jpg",
    name: { en: "Starter motors", sw: "Starter (mota ya kuwasha)" },
    desc: { en: "Fast, reliable engine starts.", sw: "Kuwasha injini haraka na kwa uhakika." } },

  /* ---------- Cooling ---------- */
  { id: "radiators", cat: "cooling", img: "images/radiators.jpg",
    name: { en: "Radiators", sw: "Rejeta (radiator)" },
    desc: { en: "Keep your engine cool in the heat.", sw: "Huweka injini yako baridi wakati wa joto." } },
  { id: "radiator-fans", cat: "cooling", img: "images/radiator-fans.jpg",
    name: { en: "Radiator fans", sw: "Feni za rejeta" },
    desc: { en: "Strong airflow to prevent overheating in traffic.", sw: "Upepo wa kutosha kuzuia joto kupita kiasi kwenye msongamano." } },
  { id: "water-pumps", cat: "cooling", img: "images/water-pumps.jpg",
    name: { en: "Water pumps", sw: "Pampu za maji" },
    desc: { en: "Circulate coolant and protect against overheating.", sw: "Huzungusha maji ya kupoza na kulinda dhidi ya joto kupita kiasi." } },
  { id: "thermostats", cat: "cooling", img: "images/thermostats.jpg",
    name: { en: "Thermostat valves", sw: "Thermostat" },
    desc: { en: "The right engine temperature, every time.", sw: "Joto sahihi la injini kila wakati." } },

  /* ---------- Fuel System ---------- */
  { id: "fuel-pumps", cat: "fuel", img: "images/fuel-pumps.jpg",
    name: { en: "Fuel pumps", sw: "Pampu za mafuta" },
    desc: { en: "Steady fuel delivery from tank to engine.", sw: "Husafirisha mafuta kwa uthabiti kutoka tangi hadi injini." } },
  { id: "fuel-injectors", cat: "fuel", img: "images/fuel-injectors.jpg",
    name: { en: "Fuel injectors", sw: "Injekta za mafuta" },
    desc: { en: "Precise fuel spray for power and economy.", sw: "Hunyunyiza mafuta kwa usahihi kwa nguvu na kubana matumizi." } },
  { id: "pressure-regulators", cat: "fuel", img: "images/pressure-regulators.jpg",
    name: { en: "Fuel pressure regulators", sw: "Regulator za shinikizo la mafuta" },
    desc: { en: "Correct fuel pressure for smooth running.", sw: "Shinikizo sahihi la mafuta ili injini iende vizuri." } },

  /* ---------- Lighting ---------- */
  { id: "headlamps", cat: "lighting", img: "images/headlamps.jpg",
    name: { en: "Headlamps", sw: "Taa za mbele" },
    desc: { en: "Bright, clear headlights for safe night driving.", sw: "Taa angavu kwa kuendesha usiku kwa usalama." } },
  { id: "tail-lights", cat: "lighting", img: "images/tail-lights.jpg",
    name: { en: "Tail lights", sw: "Taa za nyuma" },
    desc: { en: "Be seen: brake and indicator lights.", sw: "Onekana barabarani: taa za breki na indiketa." } },
  { id: "fog-lamps", cat: "lighting", img: "images/fog-lamps.jpg",
    name: { en: "Fog lamps", sw: "Taa za ukungu" },
    desc: { en: "Extra visibility in rain, dust and fog.", sw: "Mwonekano zaidi kwenye mvua, vumbi na ukungu." } },

  /* ---------- Body & Interior ---------- */
  { id: "side-mirrors", cat: "body", img: "images/side-mirrors.jpg",
    name: { en: "Side mirrors", sw: "Vioo vya pembeni" },
    desc: { en: "Replacement side mirrors, left and right.", sw: "Vioo vya pembeni vya kubadilisha, kushoto na kulia." } },
  { id: "bumpers", cat: "body", img: "images/bumpers.jpg",
    name: { en: "Bumpers", sw: "Bampa" },
    desc: { en: "Front and rear bumpers to restore your car's look.", sw: "Bampa za mbele na nyuma kurudisha muonekano wa gari lako." } },
  { id: "grilles", cat: "body", img: "images/grilles.jpg",
    name: { en: "Grilles", sw: "Grili" },
    desc: { en: "Front grilles for a fresh, clean look.", sw: "Grili za mbele kwa muonekano mpya na safi." } },
  { id: "wheel-caps", cat: "body", img: "images/wheel-caps.jpg",
    name: { en: "Wheel caps", sw: "Vifuniko vya magurudumu" },
    desc: { en: "Give your wheels a clean finish.", sw: "Pendezesha magurudumu yako." } },
  { id: "car-seats", cat: "body", img: "images/car-seats.jpg",
    name: { en: "Car seats", sw: "Viti vya gari" },
    desc: { en: "Comfortable replacement seats.", sw: "Viti vya kubadilisha vyenye starehe." } },

  /* ---------- Clutch ---------- */
  { id: "clutch-plates", cat: "clutch", img: "images/clutch-plates.jpg",
    name: { en: "Clutch plates", sw: "Clutch plate" },
    desc: { en: "Smooth gear changes, no slipping.", sw: "Kubadilisha gia kwa ulaini bila kuteleza." } },
  { id: "pressure-plates", cat: "clutch", img: "images/pressure-plates.jpg",
    name: { en: "Pressure plates", sw: "Pressure plate" },
    desc: { en: "Firm clutch engagement. Best replaced together with the clutch plate.", sw: "Klachi inayoshika vizuri. Ni bora kubadilisha pamoja na clutch plate." } },

  /* ---------- Tyres ---------- */
  { id: "tyres", cat: "tyres", img: "images/tyres.jpg",
    name: { en: "Tyres", sw: "Matairi" },
    desc: { en: "Tyres for cars, SUVs and pickups. Tell us your size.", sw: "Matairi ya magari, SUV na pickup. Tuambie saizi yako." } },

  /* ---------- Motorcycle Parts ---------- */
  { id: "moto-chains", cat: "moto", img: "images/moto-chains.jpg",
    name: { en: "Motorcycle chains", sw: "Cheni za pikipiki" },
    desc: { en: "Strong chains for boda bodas and everyday bikes.", sw: "Cheni imara kwa boda boda na pikipiki za kila siku." } },
  { id: "sprockets", cat: "moto", img: "images/sprockets.jpg",
    name: { en: "Sprockets", sw: "Sproketi" },
    desc: { en: "Front and rear sprockets. Best replaced together with the chain.", sw: "Sproketi za mbele na nyuma. Ni bora kubadilisha pamoja na cheni." } },
  { id: "inner-tubes", cat: "moto", img: "images/inner-tubes.jpg",
    name: { en: "Inner tubes", sw: "Mipira ya ndani (tubes)" },
    desc: { en: "Tough inner tubes for motorcycle tyres.", sw: "Mipira ya ndani imara kwa matairi ya pikipiki." } },
  { id: "clutch-cables", cat: "moto", img: "images/clutch-cables.jpg",
    name: { en: "Clutch cables", sw: "Waya za klachi" },
    desc: { en: "Smooth, light clutch action.", sw: "Klachi laini na nyepesi." } },
  { id: "carburettors", cat: "moto", img: "images/carburettors.jpg",
    name: { en: "Carburettors", sw: "Kabureta" },
    desc: { en: "Restore a smooth idle and strong acceleration.", sw: "Rudisha injini kutulia vizuri na kuongeza kasi kwa nguvu." } }
];
