// Places. Change entries with tools/entry.mjs, which keeps the evidence in step.
const PLACES = [
{
  id: "ether-dome", name: "The Ether Dome",
  where: "Massachusetts General Hospital, Boston, Massachusetts, United States",
  lat: "42.3635",
  lon: "-71.0679",
  open: "When the hospital is not using the room",
  checked: "2026-12-25",
  one: "The Ether Dome is the old operating room in Boston where ether was shown in public in 1846.",
  body: `
    The architect Charles Bulfinch put the room under a dome at the top of the hospital.
    Surgeons worked there from 1821 until 1867.
    [[person-morton|William Morton]] gave [[drug-ether|ether]] to a patient at the hospital on [[culture-first-operation-with-ether|October 16, 1846]].
    Later the room was at different times a dormitory for nurses, a dining hall and a storage area.
    It became a National Historic Landmark in 1965.

    The hospital still uses it for meetings and lectures.
    The steel tiers of seats date from about 1930.
    A mural of the ether operation was painted there in 2000 and 2001 by Warren and Lucia Prosperi.
    In 1823 Boston was given an Egyptian mummy, and the city passed it on to the hospital, whose trustees took it as an ornament for the operating room.

    See also [[place-old-operating-theatre|the old operating theatre in London]] and [[culture-ether-daguerreotypes|the ether daguerreotypes]].
  `,
  sources: ["npsEtherT", "rusdome", "changEther", "mghlib"]
},
{
  id: "ether-monument", name: "The Ether Monument",
  where: "Public Garden, Boston, Massachusetts, United States",
  lat: "42.3548",
  lon: "-71.0714",
  open: "Outdoors in a public park",
  checked: "2026-12-25",
  one: "A monument in the Boston Public Garden celebrates the use of ether as an anesthetic.",
  body: `
    It was a gift to the city from Thomas Lee, who died before it was finished.
    The dedication was on June 27, 1868.
    The surgeon [[doc-bigelow-insensibility|Henry J. Bigelow]] of Massachusetts General Hospital gave the address.
    It is the oldest monument in the garden, and it stands 40 feet tall.

    The two figures at the top are the Good Samaritan and the injured stranger he helped.
    John Quincy Adams Ward was the sculptor.
    One of the reliefs below shows an operation under [[drug-ether|ether]].
    Poppies and oak leaves are carved on the capitals.
    The monument was restored in 2006, and its fountain with it.
    The words on its sides have [[culture-ether-monument-words|an entry of their own]].

    See also [[place-morton-grave|Morton’s grave]].
  `,
  sources: ["friends", "nlmMon"]
},
{
  id: "wood-library-museum", name: "The Wood Library-Museum", where: "Schaumburg, Illinois, United States",
  lat: "42.0476",
  lon: "-88.0541",
  open: "Contact the museum first",
  checked: "2026-12-25",
  one: "The Wood Library-Museum holds one of the largest collections in the world on anesthesiology.",
  body: `
    Paul Meyer Wood, a doctor and an officer of what is now the American Society of Anesthesiologists, began it with his own books.
    In 1933 he gave the collection to the society, which asked him to keep it at his home.
    It moved to Schaumburg, Illinois, in 2014.

    The library has more than 13,000 books, and a rare book room on the start of surgical anesthesia.
    The museum keeps instruments, anesthesia machines, drug packages and memorabilia.
    The museum’s main emphasis is on the time since the 1840s, when [[person-long|Crawford Long]] and [[person-morton|William Morton]] gave ether.
    The papers of [[person-waters|Ralph Waters]] are among its manuscripts.

    See also [[place-museum-of-anaesthesia|the museum in London]].
  `,
  sources: ["woodnlm", "wikW", "siLong", "changEther"]
},
{
  id: "crawford-long-museum", name: "The Crawford W. Long Museum", where: "Jefferson, Georgia, United States",
  lat: "34.1182",
  lon: "-83.5730",
  open: "Museum, open to visitors",
  checked: "2026-12-25",
  one: "This museum in Jefferson, Georgia, tells the life of Crawford Long, who used ether for surgery in 1842.",
  body: `
    James Venable had asked [[person-long|Long]] to take a cyst from his neck.
    Three witnesses reported that Venable felt no pain in the operation of March 30, 1842.
    The drug was [[drug-ether|ether]].

    Visitors can see things that belonged to Long, papers about his life and early anesthesia equipment.
    A store building of 1858 holds a doctor’s office and an apothecary shop, made to look as they would have in the 1840s.
    The City of Jefferson took ownership of the museum on September 30, 2007.
    It reopened in January 2010 after 18 months of repairs.
  `,
  sources: ["long1", "siLong", "long2"]
},
{
  id: "wells-hartford", name: "Horace Wells in Hartford",
  where: "Bushnell Park and Main Street, Hartford, Connecticut, United States",
  lat: "41.7650",
  lon: "-72.6794",
  open: "Statue outdoors in a public park",
  checked: "2026-12-25",
  one: "Hartford has a statue, a plaque and a church window for the dentist Horace Wells.",
  body: `
    In December 1844 [[person-wells|Wells]], a Hartford dentist, had a tooth pulled under [[drug-nitrous|nitrous oxide]].
    His bronze statue stands in Bushnell Park.
    Truman Howe Bartlett made it, and it was cast in Paris in 1874 and dedicated on July 22, 1875.
    The base calls Wells “the discoverer of anaesthesia” and gives the date December 1844.

    A plaque of 1894 marks the site of his main office, at 805 Main Street.
    Center Church has a window to his memory, which his son, Charles, ordered and Tiffany Studios made in 1903.
    His grave is in [[place-cedar-hill|Cedar Hill Cemetery]].

    See also [[culture-ether-dome-play|the play Ether Dome]].
  `,
  sources: ["bushn", "hstage", "asa", "ced2"]
},
{
  id: "cedar-hill", name: "Horace Wells’s grave at Cedar Hill",
  where: "Cedar Hill Cemetery, Hartford, Connecticut, United States",
  lat: "41.7222",
  lon: "-72.7033",
  open: "Cemetery, outdoors",
  checked: "2026-12-25",
  one: "Horace Wells and his wife, Elizabeth, lie at Cedar Hill Cemetery under a monument of 1909.",
  body: `
    [[person-wells|Wells]] died in New York in 1848.
    He and Elizabeth were first buried in Hartford’s Old North Cemetery, and they were moved here in 1908.
    His son Charles put up the monument in 1909.
    Louis Potter and Montague Flagg designed it.

    The front reads “There shall be no pain”.
    Morning glories on the left go with the words “I awaken to glory”.
    Poppies on the right go with “I sleep to awaken”.
    Thieves took the two end pieces in the early 1980s.
    The sculptor Anatole Mikhailov made new ones, and the work was finished in 2004.
    The city has [[place-wells-hartford|more memorials to Wells]].
  `,
  sources: ["ced2", "ced1", "lhWells", "hstage"]
},
{
  id: "broad-street-pump", name: "The Broad Street pump", where: "Broadwick Street, Soho, London, England",
  lat: "51.5133",
  lon: "-0.1366",
  open: "Outdoors on a public street",
  checked: "2026-12-25",
  one: "A copy of a water pump in Soho marks the cholera outbreak that John Snow mapped in 1854.",
  body: `
    [[person-snow|Snow]] also gave anesthetics in many London hospitals, and gave [[drug-chloroform|chloroform]] to Queen Victoria.
    He found that nearly all the deaths in Soho were close to one pump.
    He persuaded the local authorities to take its handle off.

    The first pump is gone.
    A copy without a handle was unveiled on July 20, 1992, some distance from the old spot.
    In 2018 it was moved to the place where the real pump had stood.
    It is next to a pub named after Snow.

    See also [[place-snow-grave|Snow’s grave]].
  `,
  sources: ["snowucla", "hektSnow", "asa", "snowhim"]
},
{
  id: "snow-grave", name: "John Snow’s grave", where: "Brompton Cemetery, London, England",
  lat: "51.4849",
  lon: "-0.1908",
  open: "Cemetery, outdoors",
  checked: "2026-12-25",
  one: "John Snow was buried in Brompton Cemetery in London in 1858.",
  body: `
    [[person-snow|Snow]] studied the effects of [[drug-ether|ether]] and [[drug-chloroform|chloroform]] and made instruments for giving them.
    He died of a stroke at 45.
    Colleagues and friends put up the first monument on the grave.
    Its lettering was restored in 1938 by anesthetists from Britain and the United States.

    An air raid destroyed the monument in April 1941.
    The stone there now is a copy.
    The Association of Anaesthetists put it up in September 1951.
    A replica of the [[place-broad-street-pump|Broad Street pump]] stands in Soho.
  `,
  disagree: `
    The text of the stone as copied by a visitor says the monument was restored in 1895.
    Another page on the grave gives 1885.
  `,
  sources: ["snowpmc", "snowroyal", "snowg3", "snowg2", "snowucla"]
},
{
  id: "shunrinken", name: "Hanaoka’s house, Shunrinken", where: "Seishu-no-Sato, Kinokawa, Wakayama, Japan",
  lat: "34.2814",
  lon: "135.4425",
  open: "Museum park, open to visitors",
  checked: "2026-12-25",
  one: "Shunrinken was the home, clinic and school of the surgeon Hanaoka Seishu.",
  body: `
    [[person-hanaoka|Hanaoka]] removed a breast tumor under general anesthesia in 1804.
    His patients drank [[drug-tsusensan|a mixture of herbs]].
    He named the house for the scent of the woods.
    When he built it is not known, but the years between 1804 and 1816 are usually given.

    The main hall was moved to the town of Kokawa in the early 20th century.
    In 1997 it came back to Hirayama.
    The main hall and the warehouse are the ones Hanaoka used, and the other buildings are reconstructions.
    Visitors find figures, audio guides and films about his operations and his lessons.
    A museum in the same park shows records of his work.
  `,
  sources: ["kotler", "jsaHistory", "rscWilkinson"]
},
{
  id: "blegdam-hospital", name: "Blegdam Hospital", where: "Blegdamsvej, Copenhagen, Denmark",
  lat: "55.6936",
  lon: "12.5639",
  open: "Demolished, university building on the site",
  checked: "2026-12-25",
  one: "At Blegdam Hospital in Copenhagen, students kept polio patients breathing by hand in 1952.",
  body: `
    The city built it in 1879 for infectious diseases, with the wards in separate pavilions.
    It became known around the world for the way it treated patients in the polio epidemic of 1952.
    The chief physician, Dr. Lassen, called in the anesthetist [[person-ibsen|Bjørn Ibsen]].
    [[case-ebert|Vivi Ebert]], aged 12, was the polio patient on whom he showed the method, with a tube in the windpipe and a bag squeezed by hand.
    About 1,500 students took turns squeezing the bags.

    The hospital was torn down in the 1970s.
    The demolition made room for the Panum Institute.

    See also [[case-copenhagen-ward|the ward in Copenhagen]].
  `,
  sources: ["ibsen24", "lexB", "ibs"]
},
{
  id: "museum-of-anaesthesia", name: "The Museum of Anaesthesia in London",
  where: "21 Portland Place, London, England",
  lat: "51.5194",
  lon: "-0.1450",
  open: "Museum, open to visitors",
  checked: "2026-12-25",
  one: "The Association of Anaesthetists runs a museum of its craft at its head office in London.",
  body: `
    Its first objects came from A. Charles King, who collected old anesthetic equipment.
    He gave them to the association in 1953.
    There are now nearly 5,000 objects, 1,000 archive documents and 7,000 library items.
    They run from the 1840s, the years of [[drug-ether|ether]] and [[drug-chloroform|chloroform]], to modern equipment.
    Some are about war and childbirth.

    Visitors find a permanent display and one that changes.
    Drawers and flip books hold lives of anesthetists and details of the large machines.

    See also [[place-old-operating-theatre|the old operating theatre]] and [[place-science-museum|the Science Museum]].
  `,
  sources: ["aaHer", "changEther", "embSimpson"]
},
{
  id: "kaye-museum", name: "The Kaye Anaesthesia Museum", where: "630 St Kilda Road, Melbourne, Australia",
  lat: "-37.8539",
  lon: "144.9813",
  open: "Museum, contact it first",
  checked: "2026-12-25",
  one: "Geoffrey Kaye founded this museum of anesthesia in Melbourne in 1935.",
  body: `
    [[person-kaye|Kaye]] used the collection to teach students at the University of Melbourne from 1946.
    In 1951 he set aside space for it in a part of his home, with a library.
    A 2023 assessment names the Australian and New Zealand College of Anaesthetists as the owner of the museum and its collection.
    It is kept in Ulimaroa, a historic house at the head office of the college.

    The museum counts more than 9,000 objects, instruments, photographs and records.
    In 2023 about 2% of the collection was on display, on the ground floor.
    The 2023 assessment calls it the Geoffrey Kaye Museum of Anaesthetic History.
    London has [[place-museum-of-anaesthesia|a museum of the same kind]].

    See also [[place-wood-library-museum|the Wood Library-Museum]].
  `,
  sources: ["gk2", "gk1", "aaHer"]
},
{
  id: "simpson-house", name: "Simpson’s house, 52 Queen Street",
  where: "52 Queen Street, Edinburgh, Scotland",
  lat: "55.9540",
  lon: "-3.2031",
  open: "Plaque on the street front, the house is not a museum",
  checked: "2026-12-25",
  one: "James Young Simpson lived at 52 Queen Street and tried chloroform there in 1847.",
  body: `
    [[person-simpson|Simpson]] had the house from 1845 until his death in 1870.
    He tested drugs on himself with two assistants, George Keith and James Matthews Duncan.
    When they breathed in [[drug-chloroform|chloroform]], they soon fell to the floor.
    The house was listed in category A in 1966.
    It was much rebuilt inside, but the old stair is still there.

    A plaque on the house recalls the discovery.
    The Church of Scotland’s social care service uses the building to help people with drug problems.

    See also [[doc-simpson-chloroform|Simpson’s pamphlet]].
  `,
  disagree: "The official listing dates the house to about 1790. The Gazetteer for Scotland says about 1786.",
  sources: ["hesQ", "rcpe", "wawersik", "simpcan", "simpov"]
},
{
  id: "old-operating-theatre", name: "The Old Operating Theatre",
  where: "St Thomas Street, Southwark, London, England",
  lat: "51.5051",
  lon: "-0.0885",
  open: "Museum, open to visitors",
  checked: "2026-12-25",
  one: "An operating room of 1822 survives under the roof of a church in London.",
  body: `
    The church belonged to St Thomas’ Hospital and opened in 1703.
    In the 18th century the hospital’s apothecary dried herbs in the attic.
    From 1822 to 1862 women had operations there while students watched.
    [[drug-ether|Ether]] and [[drug-chloroform|chloroform]] arrived in the 1840s, and the room saw little of them.

    The hospital left in 1862, and the attic was boarded up.
    It was found again in 1956 and has been a museum since 1962.
    More than 1,000 objects from 19th-century surgery and pharmacy are kept there.
  `,
  sources: ["oot5", "oot2", "hektSnow", "embSimpson"]
},
{
  id: "nuffield-oxford", name: "The Nuffield Department in Oxford",
  where: "John Radcliffe Hospital, Oxford, England",
  lat: "51.7636",
  lon: "-1.2186",
  open: "Working hospital, not a museum",
  checked: "2026-12-25",
  one: "Oxford’s hospital calls its Nuffield Department the first independent department of anesthesia in Europe.",
  body: `
    In 1936 Lord Nuffield offered the university a large gift, and he wanted part of it to pay for a professor of anesthetics.
    The university turned that part down until he withdrew the whole gift.
    [[person-macintosh|Robert Macintosh]] got the chair in 1937.
    He gave the laryngoscope the [[kit-blade|curved blade]] that has his name.

    Today the hospital department is in the John Radcliffe Hospital and has 140 consultants.
    They cover 48 operating rooms.
  `,
  sources: ["ndox", "ndsm", "aaMac", "lMac"]
},
{
  id: "sidcup", name: "The Queen’s Hospital, Sidcup", where: "Frognal Avenue, Sidcup, England",
  lat: "51.4189",
  lon: "0.1039",
  open: "Working hospital on the site, little left of the old one",
  checked: "2026-12-25",
  one: "Ivan Magill began to work with breathing tubes at this hospital for wounded faces.",
  body: `
    The hospital opened in 1917 in the grounds of Frognal House, under the surgeon Harold Gillies.
    It was built of wooden huts in five months.
    [[person-magill|Magill]] came in early 1919.
    Gillies asked him to keep the anesthetic gas out of the way of the surgeon.
    Magill took up rubber tubes for [[term-intubation|intubation]].

    The Queen’s Hospital closed in 1929, and the buildings later reopened as a general hospital.
    Its name is now Queen Mary’s Hospital.
    An account from October 2008 mentions just a few bricks of the old hospital.
    Frognal House became apartments in 1999.
  `,
  sources: ["mclachlan", "sid4", "sid3", "sid1"]
},
{
  id: "chesterfield", name: "The hospital of Woolley and Roe",
  where: "Holywell Street, Chesterfield, England",
  lat: "53.2379",
  lon: "-1.4259",
  open: "Seen from the street, the hospital has moved",
  checked: "2026-12-25",
  one: "Two men were paralyzed by spinal anesthetics at the hospital in Chesterfield on October 13, 1947.",
  body: `
    The two were [[case-woolley-roe|Albert Woolley and Cecil Roe]].
    Their drug was [[drug-cinchocaine|cinchocaine]], sold as Nupercaine, from glass ampoules that had been kept in phenol.
    The Court of Appeal accepted in 1954 that phenol had leaked in through cracks nobody could see.

    The front block of the Royal Hospital opened in 1859 on Holywell Street.
    In April 1984 the hospital moved to a new site at Calow.
    Holywell House, once part of the hospital, is a listed building of the early 19th century.
    It became a medical center.
  `,
  sources: ["roeCourt", "asa", "che2", "che4"]
},
{
  id: "kiel", name: "Kiel, the first spinal anesthetic", where: "University hospital, Kiel, Germany",
  lat: "54.3305",
  lon: "10.1429",
  open: "Working hospital, not a museum",
  checked: "2026-12-25",
  one: "The surgical clinic in Kiel is where August Bier gave the first spinal anesthetic with cocaine in 1898.",
  body: `
    Another doctor in Kiel, Heinrich Quincke, had worked out in 1891 how to draw fluid from the lower back with a needle.
    [[person-bier|Bier]] worked in the same hospital, and he linked Quincke’s puncture with the idea of numbing by injecting [[drug-cocaine|cocaine]].
    On August 24, 1898, he and his assistant, August Hildebrandt, tried [[tech-spinal|the method]] on each other.
    Bier’s injection failed because the syringe did not fit the needle.
    Hildebrandt’s injection worked, and his sense of pain began to come back after 45 minutes.
    Later he had a severe headache.
    Bier reported six patients who had operations without pain.
  `,
  sources: ["lBier", "oehmeBier", "kiel1", "aoaBier"]
},
{
  id: "groote-schuur", name: "Groote Schuur Hospital", where: "Observatory, Cape Town, South Africa",
  lat: "-33.9414",
  lon: "18.4628",
  open: "Museum inside the hospital, guided tours",
  checked: "2026-12-25",
  one: "The operating rooms of the first human heart transplant are now a museum in Cape Town.",
  body: `
    The surgeon Christiaan Barnard led the operation on December 3, 1967.
    The Heart of Cape Town Museum keeps two of the old operating rooms and has laid them out to show that operation.
    It gives guided tours.

    The new hospital building also holds a museum of anesthesia, named after Nagin Parbhoo.
    It has a copy of the inhaler of [[person-morton|William Morton]] and an [[drug-ether|ether]] inhaler of 1877 by [[person-clover|Joseph Clover]].
    In April 1847 ether was being used in Cape Town for pulling teeth.
  `,
  sources: ["hct3", "ct6", "ct1"]
},
{
  id: "mutter-museum", name: "The Mütter Museum",
  where: "19 South 22nd Street, Philadelphia, Pennsylvania, United States",
  lat: "39.9533",
  lon: "-75.1767",
  open: "Museum, open to visitors",
  checked: "2026-12-25",
  one: "A surgeon who used ether in 1846 gave this medical museum in Philadelphia its first collection.",
  body: `
    Thomas Dent Mütter was professor of surgery at Jefferson Medical College.
    On December 23, 1846, he cut a tumor from the cheek of a patient under [[drug-ether|ether]].
    That was about ten weeks after [[person-morton|William Morton]] showed ether in Boston.
    The university’s archive calls it the first operation with ether recorded in the city.

    Mütter gave the College of Physicians of Philadelphia 1,700 objects and $30,000.
    The museum’s first building was finished in 1863, and it moved to its present home in 1909.
    It now has more than 25,000 objects, among them specimens, models and medical instruments.
  `,
  sources: ["mut4", "mut1", "changEther"]
},
{
  id: "morton-grave", name: "William Morton’s grave",
  where: "Mount Auburn Cemetery, Cambridge, Massachusetts, United States",
  lat: "42.3704",
  lon: "-71.1473",
  open: "Cemetery, outdoors",
  checked: "2026-12-25",
  one: "Citizens of Boston put up the monument on William Morton’s grave at Mount Auburn Cemetery.",
  body: `
    [[person-morton|Morton]] had shown [[drug-ether|ether]] in public in 1846.
    He died poor.
    An appeal went out for money for a simple monument and for his family.
    The doctor Jacob Bigelow wrote the words on the stone.

    They call Morton “inventor and revealer of anaesthetic inhalation”.
    Before him, the stone says, surgery was agony “in all time”.
    It ends with the words “since whom science has control of pain”.
    In Hartford, the base of a statue gives [[person-wells|Horace Wells]] the title “the discoverer of anaesthesia”.

    See also [[culture-great-moment|the film The Great Moment]].
  `,
  disagree: "A medical journal gives the first line as “inventor and revealer of inhalation anaesthesia”.",
  sources: ["mor2", "changEther", "mor1", "hstage", "morimr"]
},
{
  id: "brompton-hospital", name: "Magill’s Brompton Hospital", where: "Fulham Road, London, England",
  lat: "51.4894",
  lon: "-0.1707",
  open: "Working hospital, the old building is private apartments",
  checked: "2026-12-25",
  one: "Ivan Magill worked out ways to give anesthetics for [[tech-one-lung|chest surgery]] at the Brompton Hospital in London.",
  body: `
    The hospital was founded in 1841 for consumption and other diseases of the chest.
    [[person-magill|Magill]] made it one of his two main places of work, with the Westminster Hospital.
    In 1928 he gave the anesthetic when the surgeon Tudor Edwards removed a lobe of a lung.
    In 1936 he called [[drug-cyclopropane|cyclopropane]] a “godsend in surgery of the chest”.

    The old building north of Fulham Road was sold at the end of the 1990s and became apartments.
    Its name is now The Bromptons, and its gardens are private.
    The south block stayed in use for outpatients.
  `,
  sources: ["mclachlan", "brgard", "bro2", "brlost"]
},
{
  id: "science-museum", name: "The Science Museum in London", where: "Exhibition Road, London, England",
  lat: "51.4975",
  lon: "-0.1747",
  open: "Museum, open to visitors",
  checked: "2026-12-25",
  one: "The medicine galleries of the Science Museum show early ether inhalers and later anesthesia equipment.",
  body: `
    The galleries hold 3,000 objects.
    One is an inhaler for [[drug-ether|ether]] made by Weiss of London in 1847 or 1848.
    Another is a copy of the inhaler of [[person-morton|William Morton]].
    The museum says that the original is on show at Massachusetts General Hospital in Boston.

    The museum’s catalog lists more pieces in these galleries.
    Among them are a [[kit-wire-mask|Schimmelbusch mask]] and a glass bottle for [[drug-chloroform|chloroform]].
    There is also a Lucy Baldwin machine and a Fluotec vaporizer of 1979.
    The museum asks people who come for one object to check first that it is on display.
  `,
  sources: ["smEar", "smsearch", "sm1", "smMort"]
}
];
