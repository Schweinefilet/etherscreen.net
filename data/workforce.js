// Who gives anesthesia, by country. Drives the map on the Access page.
// From the 2024 Global Anesthesia Workforce Survey, by way of the country table at globalanesthesiamaps.com.
//   doctors   how many physicians give anesthesia
//   rate      the same, for every 100,000 people. This is what colors the map.
//   others    nurses and other people who give anesthesia, for every 100,000. Left out where nobody reported any.
//   rate2016  the older survey, used only where the new one has no figure
//   second    another official count, with its source. Shown on the country page
//   survey    what the 2024 survey says, where a better source contradicts it. The rate is then the better source’s, named in "from" and "fromSource"
// Codes are the three-letter ISO ones, the same as in world.js. Countries that are not here show as "no figure".
const WORKFORCE = {
  ALB: { doctors: 210, rate: 7.43 }, // Albania
  DZA: { doctors: 500, rate: 1.1, others: 5.51 }, // Algeria
  ARG: { doctors: 4900, rate: 10.61 }, // Argentina
  AUS: { doctors: 5400, rate: 20.57 }, // Australia
  AUT: { doctors: 2650, rate: 29.6, others: 1.45, second: { source: 'eurostatAne', text: 'Eurostat counted 2,691 specialists in anesthesiology and intensive care in 2015, or 31.1 per 100,000.' } }, // Austria
  BGD: { doctors: 1939, rate: 1.15 }, // Bangladesh
  BLR: { doctors: 2395, rate: 25.59 }, // Belarus
  BEL: { doctors: 2873, rate: 24.74, second: { source: 'eurostatAne', text: 'Eurostat counted 1,931 specialists in anesthesiology and intensive care in 2015, or 17.1 per 100,000.' } }, // Belgium
  BLZ: { doctors: 20, rate: 4.85, others: 4.61 }, // Belize
  BEN: { doctors: 26, rate: 0.2, others: 3.25 }, // Benin
  BTN: { doctors: 13, rate: 1.65, others: 3.81 }, // Bhutan
  BOL: { doctors: 450, rate: 3.75 }, // Bolivia
  BIH: { rate2016: 6.04 }, // Bosnia and Herzegovina
  BRA: { doctors: 25484, rate: 11.83 }, // Brazil
  BRN: { doctors: 31, rate: 6.97 }, // Brunei
  BFA: { doctors: 57, rate: 0.26, others: 3.62 }, // Burkina Faso
  BDI: { doctors: 17, rate: 0.13, others: 3.96 }, // Burundi
  KHM: { doctors: 290, rate: 1.69, others: 2.1 }, // Cambodia
  CAN: { doctors: 3678, rate: 9.51 }, // Canada
  CAF: { doctors: 2, rate: 0.04, others: 0.06 }, // Central African Republic
  TCD: { doctors: 12, rate: 0.07, others: 0.4 }, // Chad
  CHL: { doctors: 2131, rate: 11.07 }, // Chile
  CHN: { doctors: 92726, rate: 6.53, others: 1.99 }, // China
  COL: { doctors: 4148, rate: 8.05 }, // Colombia
  COK: { doctors: 1, rate: 5.69 }, // Cook Islands
  CRI: { doctors: 353, rate: 6.81 }, // Costa Rica
  CIV: { doctors: 132, rate: 0.48, others: 1.6 }, // Côte d’Ivoire
  HRV: { doctors: 676, rate: 16.9, others: 24.98, second: { source: 'eurostatAne', text: 'Eurostat counted 877 specialists in anesthesiology and intensive care in 2015, or 20.8 per 100,000.' } }, // Croatia
  CUB: { doctors: 1452, rate: 12.84 }, // Cuba
  CYP: { doctors: 207, rate: 16.93, second: { source: 'eurostatAne', text: 'Eurostat counted 176 specialists in anesthesiology and intensive care in 2015, or 20.8 per 100,000.' } }, // Cyprus
  CZE: { doctors: 2500, rate: 23.31, second: { source: 'eurostatAne', text: 'Eurostat counted 1,989 specialists in anesthesiology and intensive care in 2013, or 18.9 per 100,000.' } }, // Czechia
  COD: { doctors: 90, rate: 0.09, others: 0.79 }, // Democratic Republic of the Congo
  DNK: { doctors: 1204, rate: 20.5, others: 37.47, second: { source: 'eurostatAne', text: 'Eurostat counted 1,029 specialists in anesthesiology and intensive care in 2014, or 18.2 per 100,000.' } }, // Denmark
  DOM: { doctors: 1167, rate: 10.56 }, // Dominican Republic
  ECU: { doctors: 500, rate: 2.76 }, // Ecuador
  EGY: { doctors: 8436, rate: 7.95 }, // Egypt
  SLV: { doctors: 143, rate: 2.18, others: 11.45 }, // El Salvador
  ERI: { others: 2.76, rate2016: 0.02 }, // Eritrea
  EST: { doctors: 340, rate: 25.74, second: { source: 'eurostatAne', text: 'Eurostat counted 257 specialists in anesthesiology and intensive care in 2015, or 19.5 per 100,000.' } }, // Estonia
  SWZ: { doctors: 7, rate: 0.59 }, // Eswatini
  ETH: { doctors: 106, rate: 0.09, others: 3.76 }, // Ethiopia
  FJI: { doctors: 23, rate: 2.53 }, // Fiji
  FIN: { doctors: 903, rate: 16.29, others: 54.13, second: { source: 'eurostatAne', text: 'Eurostat counted 813 specialists in anesthesiology and intensive care in 2014, or 14.9 per 100,000.' } }, // Finland
  FRA: { doctors: 11524, rate: 17.02, others: 16.02, second: { source: 'eurostatAne', text: 'Eurostat counted 11,805 specialists in anesthesiology and intensive care in 2016, or 17.7 per 100,000.' } }, // France
  GAB: { doctors: 36, rate: 1.54, others: 3.86 }, // Gabon
  GMB: { doctors: 3, rate: 0.12, others: 2.46 }, // Gambia
  GEO: { doctors: 500, rate: 13.51 }, // Georgia
  DEU: { doctors: 31014, rate: 37.37, others: 1.69, second: { source: 'eurostatAne', text: 'Eurostat counted 21,214 specialists in anesthesiology and intensive care in 2015, or 26.0 per 100,000.' } }, // Germany
  GHA: { others: 2.54, rate2016: 0.4 }, // Ghana
  GRC: { doctors: 1000, rate: 9.45, others: 9.92, second: { source: 'eurostatAne', text: 'Eurostat counted 2,227 specialists in anesthesiology and intensive care in 2015, or 20.6 per 100,000.' } }, // Greece
  GTM: { doctors: 554, rate: 3.17 }, // Guatemala
  GUY: { doctors: 16, rate: 2.02, others: 3.15 }, // Guyana
  HND: { doctors: 200, rate: 1.96, others: 0.88 }, // Honduras
  HUN: { doctors: 1857, rate: 19.16, others: 6.19, second: { source: 'eurostatAne', text: 'Eurostat counted 1,245 specialists in anesthesiology and intensive care in 2009, or 12.4 per 100,000.' } }, // Hungary
  ISL: { others: 18.87, rate2016: 20.36, second: { source: 'eurostatAne', text: 'Eurostat counted 57 specialists in anesthesiology and intensive care in 2015, or 17.2 per 100,000.' } }, // Iceland
  IND: { doctors: 60000, rate: 4.27 }, // India
  IDN: { doctors: 4134, rate: 1.48, others: 1.43 }, // Indonesia
  IRN: { doctors: 6000, rate: 6.97, others: 9.07 }, // Iran
  IRQ: { doctors: 800, rate: 1.9 }, // Iraq
  ISR: { doctors: 550, rate: 5.79 }, // Israel
  ITA: { doctors: 15000, rate: 25.34, second: { source: 'eurostatAne', text: 'Eurostat counted 13,046 specialists in anesthesiology and intensive care in 2016, or 21.5 per 100,000.' } }, // Italy
  JPN: { doctors: 10350, rate: 8, others: 0.02, survey: 3.67, from: 'the health ministry’s 2022 count', fromSource: 'mhlw22' }, // Japan
  JOR: { doctors: 474, rate: 4.6 }, // Jordan
  KAZ: { doctors: 2570, rate: 13.4 }, // Kazakhstan
  KEN: { doctors: 208, rate: 0.37 }, // Kenya
  KIR: { doctors: 6, rate: 4.88 }, // Kiribati
  KWT: { doctors: 1500, rate: 34.25 }, // Kuwait
  LAO: { doctors: 92, rate: 1.23, others: 0.53 }, // Laos
  LVA: { doctors: 350, rate: 18.77, second: { source: 'eurostatAne', text: 'Eurostat counted 354 specialists in anesthesiology and intensive care in 2015, or 17.9 per 100,000.' } }, // Latvia
  LBN: { doctors: 420, rate: 6.28 }, // Lebanon
  LSO: { others: 1.93, rate2016: 0.23 }, // Lesotho
  LBR: { doctors: 1, rate: 0.02, others: 1.7 }, // Liberia
  LBY: { doctors: 350, rate: 4.97, others: 9.94 }, // Libya
  LTU: { doctors: 851, rate: 31.06, second: { source: 'eurostatAne', text: 'Eurostat counted 891 specialists in anesthesiology and intensive care in 2015, or 30.7 per 100,000.' } }, // Lithuania
  LUX: { doctors: 85, rate: 13.18, others: 63.41, second: { source: 'eurostatAne', text: 'Eurostat counted 95 specialists in anesthesiology and intensive care in 2016, or 16.3 per 100,000.' } }, // Luxembourg
  MDG: { doctors: 71, rate: 0.24, others: 1.03 }, // Madagascar
  MWI: { doctors: 10, rate: 0.05, others: 0.82 }, // Malawi
  MYS: { doctors: 1100, rate: 3.32, others: 0.56 }, // Malaysia
  MDV: { doctors: 48, rate: 8.87 }, // Maldives
  MLI: { doctors: 36, rate: 0.17 }, // Mali
  MLT: { doctors: 93, rate: 17.95, second: { source: 'eurostatAne', text: 'Eurostat counted 102 specialists in anesthesiology and intensive care in 2016, or 22.4 per 100,000.' } }, // Malta
  MHL: { doctors: 1, rate: 1.67, others: 5 }, // Marshall Islands
  MRT: { doctors: 24, rate: 0.49 }, // Mauritania
  MUS: { doctors: 76, rate: 5.99 }, // Mauritius
  MEX: { doctors: 9665, rate: 7.35 }, // Mexico
  FSM: { doctors: 3, rate: 2.56, others: 1.71 }, // Micronesia
  MDA: { doctors: 420, rate: 16.12 }, // Moldova
  MNG: { doctors: 272, rate: 8.05 }, // Mongolia
  MNE: { doctors: 117, rate: 18.84, second: { source: 'eurostatAne', text: 'Eurostat counted 83 specialists in anesthesiology and intensive care in 2016, or 13.3 per 100,000.' } }, // Montenegro
  MAR: { doctors: 830, rate: 2.2, others: 5.29 }, // Morocco
  MOZ: { doctors: 35, rate: 0.11, others: 0.47 }, // Mozambique
  MMR: { doctors: 684, rate: 1.24 }, // Myanmar
  NAM: { doctors: 54, rate: 2.05 }, // Namibia
  NRU: { doctors: 1, rate: 9.09 }, // Nauru
  NPL: { doctors: 400, rate: 1.32 }, // Nepal
  NLD: { others: 15.87, rate2016: 13.68, second: { source: 'eurostatAne', text: 'Eurostat counted 2,053 specialists in anesthesiology and intensive care in 2015, or 12.1 per 100,000.' } }, // Netherlands
  NZL: { doctors: 942, rate: 18.26 }, // New Zealand
  NIC: { doctors: 250, rate: 3.69, others: 6.64 }, // Nicaragua
  NER: { doctors: 160, rate: 0.61, others: 0.58 }, // Niger
  NGA: { doctors: 550, rate: 0.25, others: 0.39 }, // Nigeria
  NIU: { doctors: 1, rate: 61.5 }, // Niue
  MKD: { doctors: 237, rate: 11.45, second: { source: 'eurostatAne', text: 'Eurostat counted 225 specialists in anesthesiology and intensive care in 2015, or 10.9 per 100,000.' } }, // North Macedonia
  NOR: { doctors: 1099, rate: 20.09, others: 36.56, second: { source: 'eurostatAne', text: 'Eurostat counted 860 specialists in anesthesiology and intensive care in 2015, or 16.6 per 100,000.' } }, // Norway
  OMN: { doctors: 304, rate: 5.71 }, // Oman
  PAK: { doctors: 3393, rate: 1.48 }, // Pakistan
  PLW: { doctors: 2, rate: 11.11, others: 5.56 }, // Palau
  PSE: { doctors: 133, rate: 2.64 }, // Palestine
  PAN: { doctors: 400, rate: 8.99 }, // Panama
  PNG: { doctors: 103, rate: 1.11, others: 0.85 }, // Papua New Guinea
  PRY: { doctors: 310, rate: 4.24, others: 2.19 }, // Paraguay
  PER: { doctors: 2850, rate: 8.46 }, // Peru
  PHL: { doctors: 2542, rate: 2.26 }, // Philippines
  POL: { doctors: 12400, rate: 32.82, second: { source: 'eurostatAne', text: 'Eurostat counted 5,062 specialists in anesthesiology and intensive care in 2015, or 13.3 per 100,000.' } }, // Poland
  PRT: { doctors: 1542, rate: 15.07, second: { source: 'eurostatAne', text: 'Eurostat counted 1,827 specialists in anesthesiology and intensive care in 2015, or 17.6 per 100,000.' } }, // Portugal
  ROU: { doctors: 1159, rate: 6.08, second: { source: 'eurostatAne', text: 'Eurostat counted 2,021 specialists in anesthesiology and intensive care in 2015, or 10.2 per 100,000.' } }, // Romania
  RUS: { doctors: 39000, rate: 27.1 }, // Russia
  RWA: { doctors: 30, rate: 0.22, others: 2.06 }, // Rwanda
  WSM: { doctors: 4, rate: 1.98 }, // Samoa
  SAU: { doctors: 2372, rate: 6.62, others: 0.01 }, // Saudi Arabia
  SEN: { doctors: 108, rate: 0.61, others: 0.73 }, // Senegal
  SRB: { doctors: 900, rate: 13.19, others: 10.26, second: { source: 'eurostatAne', text: 'Eurostat counted 966 specialists in anesthesiology and intensive care in 2015, or 13.6 per 100,000.' } }, // Serbia
  SLE: { doctors: 3, rate: 0.04, others: 0.72 }, // Sierra Leone
  SGP: { doctors: 551, rate: 9.55 }, // Singapore
  SVN: { doctors: 298, rate: 14.19, others: 14.29, second: { source: 'eurostatAne', text: 'Eurostat counted 330 specialists in anesthesiology and intensive care in 2015, or 16.0 per 100,000.' } }, // Slovenia
  SLB: { doctors: 7, rate: 0.97, others: 0.55 }, // Solomon Islands
  SOM: { doctors: 36, rate: 0.21 }, // Somalia
  ZAF: { doctors: 1750, rate: 2.88 }, // South Africa
  KOR: { doctors: 5830, rate: 11.25, others: 1.31 }, // South Korea
  ESP: { doctors: 8000, rate: 16.92, others: 0.36, second: { source: 'eurostatAne', text: 'Eurostat counted 11,093 specialists in anesthesiology and intensive care in 2015, or 23.9 per 100,000.' } }, // Spain
  LKA: { doctors: 1623, rate: 7.35 }, // Sri Lanka
  SDN: { doctors: 350, rate: 0.76, others: 3.7 }, // Sudan
  SWE: { doctors: 1947, rate: 18.6, others: 49.19, second: { source: 'eurostatAne', text: 'Eurostat counted 1,667 specialists in anesthesiology and intensive care in 2014, or 17.2 per 100,000.' } }, // Sweden
  CHE: { doctors: 2695, rate: 30.81, others: 21.72, second: { source: 'eurostatAne', text: 'Eurostat counted 2,048 specialists in anesthesiology and intensive care in 2016, or 24.5 per 100,000.' } }, // Switzerland
  SYR: { doctors: 450, rate: 2.32 }, // Syria
  TWN: { others: 16.97 }, // Taiwan
  TZA: { doctors: 85, rate: 0.14, others: 2.37, survey: 2.48, from: 'the medical register in June 2022', fromSource: 'tzPlan' }, // Tanzania
  THA: { doctors: 1167, rate: 1.66, others: 7.13 }, // Thailand
  TLS: { doctors: 12, rate: 0.88, others: 1.39 }, // Timor-Leste
  TGO: { doctors: 10, rate: 0.12, others: 1.73 }, // Togo
  TON: { doctors: 2, rate: 1.85, others: 0.93 }, // Tonga
  TTO: { doctors: 177, rate: 12.58 }, // Trinidad and Tobago
  TUN: { doctors: 156, rate: 1.29, others: 21.58 }, // Tunisia
  TUR: { doctors: 8570, rate: 10.02, others: 7.58, second: { source: 'eurostatAne', text: 'Eurostat counted 6,206 specialists in anesthesiology and intensive care in 2015, or 7.9 per 100,000.' } }, // Turkey
  TUV: { doctors: 1, rate: 8.33 }, // Tuvalu
  UGA: { doctors: 76, rate: 0.16, others: 1.03 }, // Uganda
  GBR: { doctors: 9645, rate: 14.23, others: 0.26, second: { source: 'eurostatAne', text: 'Eurostat counted 15,884 specialists in anesthesiology and intensive care in 2016, or 24.2 per 100,000.' } }, // United Kingdom
  USA: { doctors: 53250, rate: 15.88, others: 16.76 }, // United States
  URY: { doctors: 422, rate: 12.07 }, // Uruguay
  VUT: { doctors: 3, rate: 0.93, others: 0.93 }, // Vanuatu
  VEN: { doctors: 800, rate: 2.73 }, // Venezuela
  VNM: { doctors: 1500, rate: 1.52 }, // Vietnam
  YEM: { doctors: 95, rate: 0.3 }, // Yemen
  ZMB: { doctors: 129, rate: 0.66, others: 0.51 }, // Zambia
  ZWE: { doctors: 73, rate: 0.48 } // Zimbabwe
};
