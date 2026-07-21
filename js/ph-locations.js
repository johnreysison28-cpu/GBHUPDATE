// ═══════════════════════════════════════════════
// ph-locations.js — Philippine States (Provinces) & Locations (Cities/Municipalities)
// Powers the cascading "State" → "Location" dropdowns on the Create Account form.
// ═══════════════════════════════════════════════

const PH_LOCATIONS = {
  "Metro Manila (NCR)": ["Manila","Quezon City","Caloocan","Makati","Pasig","Taguig","Parañaque","Las Piñas","Muntinlupa","Marikina","Mandaluyong","Pasay","Valenzuela","Malabon","Navotas","San Juan","Pateros"],

  // Cordillera Administrative Region
  "Abra": ["Bangued","Boliney","Bucay","Dolores","La Paz","Pilar","Tayum"],
  "Apayao": ["Kabugao","Conner","Luna","Pudtol","Santa Marcela"],
  "Benguet": ["Baguio City","La Trinidad","Itogon","Sablan","Tuba","Kabayan"],
  "Ifugao": ["Lagawe","Banaue","Kiangan","Lamut","Mayoyao"],
  "Kalinga": ["Tabuk City","Rizal","Pinukpuk","Tanudan"],
  "Mountain Province": ["Bontoc","Sagada","Besao","Bauko","Sabangan"],

  // Region I — Ilocos
  "Ilocos Norte": ["Laoag City","Batac City","Paoay","Pagudpud","Vintar"],
  "Ilocos Sur": ["Vigan City","Candon City","Narvacan","Santa Maria","Cabugao"],
  "La Union": ["San Fernando City","Agoo","Bauang","Bacnotan","Naguilian"],
  "Pangasinan": ["Dagupan City","Alaminos City","San Carlos City","Urdaneta City","Lingayen","Binmaley"],

  // Region II — Cagayan Valley
  "Batanes": ["Basco","Itbayat","Ivana","Mahatao","Sabtang","Uyugan"],
  "Cagayan": ["Tuguegarao City","Aparri","Gonzaga","Lal-lo","Santa Ana"],
  "Isabela": ["Ilagan City","Cauayan City","Santiago City","Roxas","Echague"],
  "Nueva Vizcaya": ["Bayombong","Solano","Bambang","Aritao"],
  "Quirino": ["Cabarroguis","Diffun","Maddela","Saguday"],

  // Region III — Central Luzon
  "Aurora": ["Baler","Casiguran","Dilasag","Dingalan","Maria Aurora"],
  "Bataan": ["Balanga City","Mariveles","Dinalupihan","Orion","Limay"],
  "Bulacan": ["Malolos City","Meycauayan City","San Jose del Monte City","Baliuag","Marilao","Sta. Maria"],
  "Nueva Ecija": ["Cabanatuan City","Gapan City","Palayan City","San Jose City","Muñoz City"],
  "Pampanga": ["San Fernando City","Angeles City","Mabalacat City","Guagua","Apalit"],
  "Tarlac": ["Tarlac City","Capas","Concepcion","Paniqui","Camiling"],
  "Zambales": ["Olongapo City","Iba","Subic","Castillejos","Botolan","San Antonio"],

  // Region IV-A — CALABARZON
  "Batangas": ["Batangas City","Lipa City","Tanauan City","Santo Tomas","Bauan","Nasugbu"],
  "Cavite": ["Bacoor City","Dasmariñas City","Imus City","Cavite City","Tagaytay City","General Trias"],
  "Laguna": ["Calamba City","San Pablo City","Santa Rosa City","Biñan City","Los Baños","Cabuyao City"],
  "Quezon": ["Lucena City","Tayabas City","Lucban","Sariaya","Candelaria"],
  "Rizal": ["Antipolo City","Cainta","Taytay","Rodriguez","San Mateo","Angono"],

  // Region IV-B — MIMAROPA
  "Marinduque": ["Boac","Gasan","Mogpog","Santa Cruz","Torrijos"],
  "Occidental Mindoro": ["Mamburao","San Jose","Sablayan","Abra de Ilog"],
  "Oriental Mindoro": ["Calapan City","Puerto Galera","Pinamalayan","Roxas","Bongabong"],
  "Palawan": ["Puerto Princesa City","Coron","El Nido","Narra","Brooke's Point"],
  "Romblon": ["Romblon","Odiongan","San Agustin","Cajidiocan","Looc"],

  // Region V — Bicol
  "Albay": ["Legazpi City","Tabaco City","Ligao City","Daraga","Guinobatan"],
  "Camarines Norte": ["Daet","Labo","Jose Panganiban","Mercedes"],
  "Camarines Sur": ["Naga City","Iriga City","Pili","Goa","Sipocot"],
  "Catanduanes": ["Virac","Bato","San Andres","Baras"],
  "Masbate": ["Masbate City","Aroroy","Mobo","Cataingan"],
  "Sorsogon": ["Sorsogon City","Bulan","Gubat","Irosin","Casiguran"],

  // Region VI — Western Visayas
  "Aklan": ["Kalibo","Boracay (Malay)","Ibajay","Numancia"],
  "Antique": ["San Jose de Buenavista","Culasi","Sibalom","Tibiao"],
  "Capiz": ["Roxas City","Panay","Pontevedra","Sigma"],
  "Guimaras": ["Jordan","Buenavista","Nueva Valencia","San Lorenzo"],
  "Iloilo": ["Iloilo City","Passi City","Oton","Pavia","Santa Barbara"],
  "Negros Occidental": ["Bacolod City","Bago City","Silay City","Talisay City","Kabankalan City"],

  // Region VII — Central Visayas
  "Bohol": ["Tagbilaran City","Panglao","Loon","Tubigon","Carmen"],
  "Cebu": ["Cebu City","Mandaue City","Lapu-Lapu City","Talisay City","Toledo City","Danao City"],
  "Negros Oriental": ["Dumaguete City","Bais City","Bayawan City","Canlaon City"],
  "Siquijor": ["Siquijor","Larena","Lazi","San Juan"],

  // Region VIII — Eastern Visayas
  "Biliran": ["Naval","Caibiran","Kawayan"],
  "Eastern Samar": ["Borongan City","Guiuan","Oras"],
  "Leyte": ["Tacloban City","Ormoc City","Baybay City","Palo","Carigara"],
  "Northern Samar": ["Catarman","Laoang","Allen"],
  "Samar": ["Catbalogan City","Calbayog City","Basey"],
  "Southern Leyte": ["Maasin City","Sogod","Hinunangan"],

  // Region IX — Zamboanga Peninsula
  "Zamboanga del Norte": ["Dipolog City","Dapitan City","Sindangan","Liloy"],
  "Zamboanga del Sur": ["Pagadian City","Zamboanga City","Molave"],
  "Zamboanga Sibugay": ["Ipil","Kabasalan","Naga"],

  // Region X — Northern Mindanao
  "Bukidnon": ["Malaybalay City","Valencia City","Manolo Fortich","Maramag"],
  "Camiguin": ["Mambajao","Catarman","Mahinog","Sagay"],
  "Lanao del Norte": ["Iligan City","Tubod","Kapatagan"],
  "Misamis Occidental": ["Oroquieta City","Ozamiz City","Tangub City"],
  "Misamis Oriental": ["Cagayan de Oro City","Gingoog City","El Salvador City"],

  // Region XI — Davao
  "Davao de Oro": ["Nabunturan","Monkayo","Pantukan"],
  "Davao del Norte": ["Tagum City","Panabo City","Samal City"],
  "Davao del Sur": ["Davao City","Digos City","Bansalan"],
  "Davao Occidental": ["Malita","Jose Abad Santos","Sarangani"],
  "Davao Oriental": ["Mati City","Baganga","Cateel"],

  // Region XII — SOCCSKSARGEN
  "Cotabato": ["Kidapawan City","Midsayap","Kabacan"],
  "Sarangani": ["Alabel","Malapatan","Glan"],
  "South Cotabato": ["Koronadal City","General Santos City","Polomolok"],
  "Sultan Kudarat": ["Isulan","Tacurong City","Esperanza"],

  // Region XIII — Caraga
  "Agusan del Norte": ["Butuan City","Cabadbaran City","Nasipit"],
  "Agusan del Sur": ["Bayugan City","Prosperidad","San Francisco"],
  "Dinagat Islands": ["San Jose","Basilisa","Cagdianao"],
  "Surigao del Norte": ["Surigao City","Siargao (General Luna)","Dapa"],
  "Surigao del Sur": ["Tandag City","Bislig City","Cantilan"],

  // BARMM
  "Basilan": ["Isabela City","Lamitan City","Maluso"],
  "Lanao del Sur": ["Marawi City","Malabang","Wao"],
  "Maguindanao del Norte": ["Datu Odin Sinsuat","Parang","Barira"],
  "Maguindanao del Sur": ["Buluan","Datu Paglas","Shariff Aguak"],
  "Sulu": ["Jolo","Patikul","Indanan"],
  "Tawi-Tawi": ["Bongao","Simunul","Panglima Sugala"]
};

// Populate the State dropdown with all provinces (alphabetically, NCR first)
function populatePHStates(selectEl) {
  const provinces = Object.keys(PH_LOCATIONS);
  const ncr = "Metro Manila (NCR)";
  const rest = provinces.filter(p => p !== ncr).sort((a, b) => a.localeCompare(b));
  const ordered = [ncr, ...rest];

  selectEl.innerHTML = '<option value="">Select state / province</option>' +
    ordered.map(p => `<option value="${p}">${p}</option>`).join('');
}

// Populate the Location dropdown based on the chosen State
function populatePHLocations(stateValue, locationEl) {
  locationEl.innerHTML = '';

  if (!stateValue || !PH_LOCATIONS[stateValue]) {
    locationEl.innerHTML = '<option value="">Select state first</option>';
    locationEl.disabled = true;
    return;
  }

  locationEl.disabled = false;
  const cities = PH_LOCATIONS[stateValue];
  locationEl.innerHTML = '<option value="">Select your city / municipality</option>' +
    cities.map(c => `<option value="${c}">${c}</option>`).join('');
}

function onPHStateChange() {
  const stateEl = document.getElementById('regState');
  const locEl   = document.getElementById('regLocation');
  if (stateEl && locEl) populatePHLocations(stateEl.value, locEl);
}

document.addEventListener('DOMContentLoaded', () => {
  const stateEl = document.getElementById('regState');
  const locEl   = document.getElementById('regLocation');
  if (stateEl && locEl) {
    populatePHStates(stateEl);
    populatePHLocations('', locEl);
  }
});
