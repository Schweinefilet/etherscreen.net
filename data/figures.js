// The numbers behind the Access and Death rates pages. Each row is [label, value].
const FIGURES = {
  // Physician anesthesia providers per 100,000 people, 2017 survey by way of NPR
  physicians: {
    rows: [['Switzerland', 54.22], ['Russia', 20.91], ['United States', 20.82], ['South Africa', 16.18], ['Cuba', 15.68], ['Canada', 12.42], ['Mexico', 6.42], ['China', 5.12], ['Namibia', 4.7], ['Thailand', 2.45], ['Peru', 1.76], ['Gabon', 1.28], ['India', 1.26], ['Gambia', 0.1], ['Central African Republic', 0]],
    home: ['United States', 'Mexico', 'China', 'India', 'Gambia'],
    sources: ['npr']
  },
  // All the numbers in the text of the Access page
  accessSources: ['law', 'npr', 'bmc', 'hms', 'alkire'],
  // Deaths per million anesthetics
  deaths: {
    rows: [['Ten US hospitals, 1948 to 1952', 641], ['World, before the 1970s', 357], ['World, 1990s and 2000s', 34]],
    sources: ['bt', 'bain', 'sr', 'li', 'ja']
  },
  labelSources: ['astm', 'asaLabels', 'labels']
};
