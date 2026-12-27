// The numbers behind the Access and Death rates pages. Each row is [label, value].
const FIGURES = {
  // Countries in the bar charts, by code. The numbers come from workforce.js.
  compare: ['DEU', 'USA', 'GBR', 'BRA', 'CHN', 'IND', 'VNM', 'KEN', 'ETH', 'LBR'],
  compareHome: ['USA', 'MEX', 'IND', 'KEN', 'ETH'],
  // All the numbers in the text of the Access page
  accessSources: ['gaws', 'law', 'wfsa5', 'hms', 'alkire', 'mhlw22', 'jpAssist', 'tzPlan', 'natearth'],
  // Deaths per million anesthetics
  deaths: {
    rows: [['Ten US hospitals, 1948 to 1952', 641], ['World, before the 1970s', 357], ['World, 1990s and 2000s', 34]],
    sources: ['bt', 'bain', 'sr', 'li']
  },
  labelSources: ['anzcaLabels', 'asaLabels', 'labels', 'labelCopper']
};
