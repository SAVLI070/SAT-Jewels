(function (global) {
  'use strict';

  const SAT_GEO_DATA = {
    "United States": {
      "Alabama": ["Birmingham", "Montgomery", "Huntsville", "Mobile", "Tuscaloosa"],
      "Alaska": ["Anchorage", "Fairbanks", "Juneau", "Sitka", "Wasilla"],
      "Arizona": ["Phoenix", "Scottsdale", "Tucson", "Mesa", "Chandler"],
      "Arkansas": ["Little Rock", "Fayetteville", "Fort Smith", "Springdale", "Jonesboro"],
      "California": ["Los Angeles", "San Francisco", "San Diego", "San Jose", "Beverly Hills", "Irvine", "Sacramento"],
      "Colorado": ["Denver", "Colorado Springs", "Boulder", "Aurora", "Aspen"],
      "Connecticut": ["Bridgeport", "New Haven", "Stamford", "Hartford", "Greenwich"],
      "Delaware": ["Wilmington", "Dover", "Newark", "Middletown", "Rehoboth Beach"],
      "District of Columbia": ["Washington"],
      "Florida": ["Miami", "Orlando", "Tampa", "Fort Lauderdale", "Jacksonville", "Naples"],
      "Georgia": ["Atlanta", "Savannah", "Augusta", "Alpharetta", "Marietta"],
      "Hawaii": ["Honolulu", "Hilo", "Kailua", "Kapolei", "Kahului"],
      "Idaho": ["Boise", "Meridian", "Nampa", "Idaho Falls", "Coeur d'Alene"],
      "Illinois": ["Chicago", "Naperville", "Aurora", "Rockford", "Joliet"],
      "Indiana": ["Indianapolis", "Fort Wayne", "Evansville", "South Bend", "Carmel"],
      "Iowa": ["Des Moines", "Cedar Rapids", "Davenport", "Sioux City", "Iowa City"],
      "Kansas": ["Wichita", "Overland Park", "Kansas City", "Topeka", "Olathe"],
      "Kentucky": ["Louisville", "Lexington", "Bowling Green", "Owensboro", "Covington"],
      "Louisiana": ["New Orleans", "Baton Rouge", "Shreveport", "Lafayette", "Metairie"],
      "Maine": ["Portland", "Lewiston", "Bangor", "South Portland", "Augusta"],
      "Maryland": ["Baltimore", "Bethesda", "Rockville", "Annapolis", "Silver Spring"],
      "Massachusetts": ["Boston", "Cambridge", "Worcester", "Springfield", "Newton"],
      "Michigan": ["Detroit", "Grand Rapids", "Ann Arbor", "Lansing", "Troy"],
      "Minnesota": ["Minneapolis", "Saint Paul", "Rochester", "Bloomington", "Duluth"],
      "Mississippi": ["Jackson", "Gulfport", "Southaven", "Biloxi", "Hattiesburg"],
      "Missouri": ["Kansas City", "St. Louis", "Springfield", "Columbia", "Independence"],
      "Montana": ["Billings", "Missoula", "Bozeman", "Great Falls", "Helena"],
      "Nebraska": ["Omaha", "Lincoln", "Bellevue", "Grand Island", "Kearney"],
      "Nevada": ["Las Vegas", "Reno", "Henderson", "Carson City", "Summerlin"],
      "New Hampshire": ["Manchester", "Nashua", "Concord", "Portsmouth", "Dover"],
      "New Jersey": ["Jersey City", "Newark", "Princeton", "Hoboken", "Edison"],
      "New Mexico": ["Albuquerque", "Santa Fe", "Las Cruces", "Rio Rancho", "Roswell"],
      "New York": ["New York City", "Brooklyn", "Manhattan", "Queens", "Buffalo", "Rochester", "Albany"],
      "North Carolina": ["Charlotte", "Raleigh", "Durham", "Greensboro", "Cary"],
      "North Dakota": ["Fargo", "Bismarck", "Grand Forks", "Minot", "West Fargo"],
      "Ohio": ["Columbus", "Cleveland", "Cincinnati", "Dayton", "Toledo"],
      "Oklahoma": ["Oklahoma City", "Tulsa", "Norman", "Broken Arrow", "Edmond"],
      "Oregon": ["Portland", "Eugene", "Salem", "Bend", "Beaverton"],
      "Pennsylvania": ["Philadelphia", "Pittsburgh", "Allentown", "Erie", "Harrisburg"],
      "Rhode Island": ["Providence", "Warwick", "Cranston", "Pawtucket", "Newport"],
      "South Carolina": ["Charleston", "Columbia", "Greenville", "Mount Pleasant", "Myrtle Beach"],
      "South Dakota": ["Sioux Falls", "Rapid City", "Aberdeen", "Brookings", "Watertown"],
      "Tennessee": ["Nashville", "Memphis", "Knoxville", "Chattanooga", "Franklin"],
      "Texas": ["Houston", "Dallas", "Austin", "San Antonio", "Fort Worth", "Plano"],
      "Utah": ["Salt Lake City", "Provo", "West Valley City", "Park City", "Sandy"],
      "Vermont": ["Burlington", "South Burlington", "Rutland", "Montpelier", "Essex"],
      "Virginia": ["Virginia Beach", "Richmond", "Arlington", "Alexandria", "McLean"],
      "Washington": ["Seattle", "Bellevue", "Tacoma", "Spokane", "Redmond"],
      "West Virginia": ["Charleston", "Huntington", "Morgantown", "Parkersburg", "Wheeling"],
      "Wisconsin": ["Milwaukee", "Madison", "Green Bay", "Kenosha", "Racine"],
      "Wyoming": ["Cheyenne", "Casper", "Laramie", "Gillette", "Jackson"]
    },
    "India": {
      "Gujarat": ["Surat", "Ahmedabad", "Vadodara", "Rajkot", "Bhavnagar", "Navsari", "Gandhinagar", "Jamnagar"],
      "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad"],
      "Delhi": ["New Delhi", "Central Delhi", "South Delhi", "North Delhi", "West Delhi"],
      "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"],
      "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
      "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"],
      "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner"],
      "Uttar Pradesh": ["Lucknow", "Kanpur", "Agra", "Varanasi", "Noida", "Ghaziabad"],
      "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Siliguri", "Asansol"],
      "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Mohali"],
      "Haryana": ["Gurugram", "Faridabad", "Panipat", "Ambala", "Karnal"],
      "Kerala": ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur"],
      "Madhya Pradesh": ["Indore", "Bhopal", "Gwalior", "Jabalpur"],
      "Goa": ["Panaji", "Margao", "Vasco da Gama", "Mapusa"]
    },
    "United Kingdom": {
      "England": ["London", "Manchester", "Birmingham", "Leeds", "Liverpool", "Bristol", "Newcastle"],
      "Scotland": ["Edinburgh", "Glasgow", "Aberdeen", "Dundee"],
      "Wales": ["Cardiff", "Swansea", "Newport"],
      "Northern Ireland": ["Belfast", "Derry", "Lisburn"]
    },
    "Canada": {
      "Ontario": ["Toronto", "Ottawa", "Mississauga", "Hamilton", "London"],
      "Quebec": ["Montreal", "Quebec City", "Laval", "Gatineau"],
      "British Columbia": ["Vancouver", "Victoria", "Surrey", "Burnaby", "Richmond"],
      "Alberta": ["Calgary", "Edmonton", "Red Deer", "Lethbridge"]
    },
    "Australia": {
      "New South Wales": ["Sydney", "Newcastle", "Central Coast", "Wollongong"],
      "Victoria": ["Melbourne", "Geelong", "Ballarat", "Bendigo"],
      "Queensland": ["Brisbane", "Gold Coast", "Sunshine Coast", "Townsville", "Cairns"],
      "Western Australia": ["Perth", "Mandurah", "Bunbury"],
      "South Australia": ["Adelaide", "Mount Gambier"],
      "Tasmania": ["Hobart", "Launceston"]
    },
    "United Arab Emirates": {
      "Dubai": ["Dubai City", "Downtown Dubai", "Dubai Marina", "Palm Jumeirah", "Jumeirah Beach"],
      "Abu Dhabi": ["Abu Dhabi City", "Al Ain", "Al Dhafra", "Yas Island"],
      "Sharjah": ["Sharjah City", "Khor Fakkan", "Kalba"],
      "Ajman": ["Ajman City"],
      "Ras Al Khaimah": ["Ras Al Khaimah City"]
    },
    "Singapore": {
      "Central": ["Singapore", "Orchard", "Marina Bay", "Downtown Core", "Bugis", "Novena"],
      "East": ["Tampines", "Bedok", "Pasir Ris", "Changi"],
      "West": ["Jurong East", "Clementi", "Bukit Batok"],
      "North": ["Woodlands", "Yishun", "Sembawang"]
    },
    "Germany": {
      "Bavaria": ["Munich", "Nuremberg", "Augsburg", "Regensburg"],
      "Berlin": ["Berlin City", "Mitte", "Charlottenburg", "Pankow"],
      "North Rhine-Westphalia": ["Cologne", "Düsseldorf", "Dortmund", "Essen", "Bonn"],
      "Hesse": ["Frankfurt", "Wiesbaden", "Kassel", "Darmstadt"],
      "Hamburg": ["Hamburg City", "Altona", "Wandsbek"]
    },
    "France": {
      "Île-de-France": ["Paris", "Boulogne-Billancourt", "Saint-Denis", "Versailles"],
      "Provence-Alpes-Côte d'Azur": ["Marseille", "Nice", "Toulon", "Aix-en-Provence", "Cannes"],
      "Auvergne-Rhône-Alpes": ["Lyon", "Saint-Étienne", "Grenoble", "Villeurbanne"],
      "Nouvelle-Aquitaine": ["Bordeaux", "Limoges", "Poitiers", "Pau"]
    }
  };

  const US_STATE_ZIP_PREFIXES = {
    "Alabama": ["35", "36"],
    "Alaska": ["99"],
    "Arizona": ["85", "86"],
    "Arkansas": ["71", "72"],
    "California": ["90", "91", "92", "93", "94", "95", "96"],
    "Colorado": ["80", "81"],
    "Connecticut": ["06"],
    "Delaware": ["19"],
    "District of Columbia": ["20", "56"],
    "Florida": ["32", "33", "34"],
    "Georgia": ["30", "31", "39"],
    "Hawaii": ["96"],
    "Idaho": ["83"],
    "Illinois": ["60", "61", "62"],
    "Indiana": ["46", "47"],
    "Iowa": ["50", "51", "52"],
    "Kansas": ["66", "67"],
    "Kentucky": ["40", "41", "42"],
    "Louisiana": ["70", "71"],
    "Maine": ["03", "04"],
    "Maryland": ["20", "21"],
    "Massachusetts": ["01", "02", "05"],
    "Michigan": ["48", "49"],
    "Minnesota": ["55", "56"],
    "Mississippi": ["38", "39"],
    "Missouri": ["63", "64", "65"],
    "Montana": ["59"],
    "Nebraska": ["68", "69"],
    "Nevada": ["88", "89"],
    "New Hampshire": ["03"],
    "New Jersey": ["07", "08"],
    "New Mexico": ["87", "88"],
    "New York": ["00", "06", "10", "11", "12", "13", "14"],
    "North Carolina": ["27", "28"],
    "North Dakota": ["58"],
    "Ohio": ["43", "44", "45"],
    "Oklahoma": ["73", "74"],
    "Oregon": ["97"],
    "Pennsylvania": ["15", "16", "17", "18", "19"],
    "Rhode Island": ["02"],
    "South Carolina": ["29"],
    "South Dakota": ["57"],
    "Tennessee": ["37", "38"],
    "Texas": ["73", "75", "76", "77", "78", "79", "88"],
    "Utah": ["84"],
    "Vermont": ["05"],
    "Virginia": ["20", "22", "23", "24"],
    "Washington": ["98", "99"],
    "West Virginia": ["24", "25", "26"],
    "Wisconsin": ["53", "54"],
    "Wyoming": ["82", "83"]
  };

  const INDIA_STATE_PIN_PREFIXES = {
    "Gujarat": ["36", "37", "38", "39"],
    "Maharashtra": ["40", "41", "42", "43", "44"],
    "Delhi": ["11"],
    "Karnataka": ["56", "57", "58", "59"],
    "Tamil Nadu": ["60", "61", "62", "63", "64"],
    "Telangana": ["50"],
    "Rajasthan": ["30", "31", "32", "33", "34"],
    "Uttar Pradesh": ["20", "21", "22", "23", "24", "25", "26", "27", "28"],
    "West Bengal": ["70", "71", "72", "73", "74"],
    "Punjab": ["14", "15"],
    "Haryana": ["12", "13"],
    "Kerala": ["67", "68", "69"],
    "Madhya Pradesh": ["45", "46", "47", "48"],
    "Goa": ["40"]
  };

  function getPostalPlaceholder(country) {
    switch (country) {
      case 'India': return '396445 (6-digit PIN)';
      case 'United States': return '10021 / 90210 (5-digit ZIP)';
      case 'United Kingdom': return 'SW1A 1AA / EC1A 1BB';
      case 'Canada': return 'M5V 2T6';
      case 'Australia': return '2000 / 3000';
      default: return 'Postal / ZIP Code';
    }
  }

  function sanitizePostalInput(inputEl, country) {
    if (!inputEl) return;
    if (country === 'United States') {
      inputEl.value = inputEl.value.replace(/[^0-9\-]/g, '');
    } else if (country === 'India' || country === 'Australia') {
      inputEl.value = inputEl.value.replace(/[^0-9]/g, '');
    } else {
      inputEl.value = inputEl.value.replace(/[^a-zA-Z0-9\-\s]/g, '');
    }
  }

  function populateSelectOptions(selectEl, values, targetVal, fallbackLabel) {
    if (!selectEl) return;
    selectEl.innerHTML = '';
    const list = (values && values.length > 0) ? values.slice() : [targetVal || fallbackLabel];
    let matched = false;
    const normTarget = (targetVal || '').trim().toLowerCase();

    list.forEach(val => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = val;
      if (normTarget && val.toLowerCase() === normTarget) {
        opt.selected = true;
        matched = true;
      }
      selectEl.appendChild(opt);
    });

    if (normTarget && !matched && targetVal.trim()) {
      const customOpt = document.createElement('option');
      customOpt.value = targetVal.trim();
      customOpt.textContent = targetVal.trim();
      customOpt.selected = true;
      selectEl.appendChild(customOpt);
    }
  }

  function populateStateDropdown(stateEl, country, targetState, onAfter) {
    const states = SAT_GEO_DATA[country] || {};
    populateSelectOptions(stateEl, Object.keys(states), targetState, 'Standard');
    if (typeof onAfter === 'function') onAfter();
  }

  function populateCityDropdown(cityEl, country, state, targetCity) {
    const cities = (SAT_GEO_DATA[country] && SAT_GEO_DATA[country][state]) ? SAT_GEO_DATA[country][state] : [];
    populateSelectOptions(cityEl, cities, targetCity, 'Metro Area');
  }

  function validatePostalStrict(postal, country, state) {
    if (!postal || !postal.trim()) {
      return { valid: false, message: 'Postal / ZIP code is required.' };
    }
    const clean = postal.trim().toUpperCase();
    const digitsOnly = clean.replace(/\D/g, '');

    if (country === 'United States') {
      if (digitsOnly.length === 6) {
        return {
          valid: false,
          message: `"${postal.trim()}" is a 6-digit Indian PIN. For US, enter a 5-digit ZIP code (e.g. 90210).`
        };
      }
      if (!/^\d{5}(-\d{4})?$/.test(clean)) {
        return { valid: false, message: 'Please enter a valid 5-digit US ZIP code (e.g. 90210 or 10001).' };
      }

      const prefix = clean.substring(0, 2);
      if (state) {
        const matchedKey = Object.keys(US_STATE_ZIP_PREFIXES).find(k => k.toLowerCase() === state.trim().toLowerCase());
        if (matchedKey) {
          const allowed = US_STATE_ZIP_PREFIXES[matchedKey];
          if (!allowed.includes(prefix)) {
            const matchingStates = Object.keys(US_STATE_ZIP_PREFIXES).filter(s => US_STATE_ZIP_PREFIXES[s].includes(prefix));
            const hint = matchedKey === 'California' ? 'e.g. 90001 or 90210' : (matchedKey === 'New York' ? 'e.g. 10001 or 10021' : '');
            return {
              valid: false,
              message: matchingStates.length > 0
                ? `ZIP code ${clean} belongs to ${matchingStates.join(' / ')}, not ${matchedKey}. ${hint ? '(' + hint + ')' : ''}`
                : `ZIP code ${clean} is not valid for ${matchedKey}.`
            };
          }
        }
      }
      return { valid: true, message: `Valid ${state || 'United States'} postal format & armored service area.` };
    }

    if (country === 'India') {
      if (digitsOnly.length === 5) {
        return {
          valid: false,
          message: `"${postal.trim()}" is a 5-digit US ZIP code. India requires a 6-digit PIN code (e.g. 411001).`
        };
      }
      if (!/^\d{6}$/.test(clean)) {
        return { valid: false, message: 'Please enter a valid 6-digit Indian PIN code (e.g. 395006 or 411001).' };
      }

      const prefix = clean.substring(0, 2);
      if (state) {
        const matchedKey = Object.keys(INDIA_STATE_PIN_PREFIXES).find(k => k.toLowerCase() === state.trim().toLowerCase());
        if (matchedKey) {
          const allowed = INDIA_STATE_PIN_PREFIXES[matchedKey];
          if (!allowed.includes(prefix)) {
            const foundState = Object.keys(INDIA_STATE_PIN_PREFIXES).find(s => INDIA_STATE_PIN_PREFIXES[s].includes(prefix));
            return {
              valid: false,
              message: foundState
                ? `PIN code ${clean} belongs to ${foundState}, not ${matchedKey}.`
                : `PIN code ${clean} does not match state of ${matchedKey}.`
            };
          }
        }
      }
      return { valid: true, message: `Valid ${state || 'India'} PIN format & armored service area.` };
    }

    if (country === 'United Kingdom') {
      if (!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(clean)) {
        return { valid: false, message: 'Please enter a valid UK postcode (e.g. SW1A 1AA).' };
      }
      return { valid: true, message: 'Valid UK postal format & armored service area.' };
    }

    if (country === 'Canada') {
      if (!/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(clean)) {
        return { valid: false, message: 'Please enter a valid Canadian Postal Code (e.g. K1A 0B1).' };
      }
      return { valid: true, message: 'Valid Canada postal format & armored service area.' };
    }

    if (country === 'Australia') {
      if (!/^\d{4}$/.test(clean)) {
        return { valid: false, message: 'Please enter a valid 4-digit Australian postcode (e.g. 2000).' };
      }
      return { valid: true, message: 'Valid Australia postal format & armored service area.' };
    }

    if (clean.length < 3) {
      return { valid: false, message: 'Please enter a valid postal / ZIP code.' };
    }

    return { valid: true, message: `Valid ${country} postal format & armored service area.` };
  }

  global.SATGeo = {
    GEO_DATA: SAT_GEO_DATA,
    US_STATE_ZIP_PREFIXES: US_STATE_ZIP_PREFIXES,
    INDIA_STATE_PIN_PREFIXES: INDIA_STATE_PIN_PREFIXES,
    getPostalPlaceholder: getPostalPlaceholder,
    sanitizePostalInput: sanitizePostalInput,
    populateStateDropdown: populateStateDropdown,
    populateCityDropdown: populateCityDropdown,
    validatePostalStrict: validatePostalStrict
  };
})(window);
