'use strict';

/*
 * CougarGeo question bank.
 * Every answer is a real place, and every question carries a source so the
 * "reveal" panel can show where the fact came from.
 *
 * cat: 'Football' | 'Basketball' | 'Other sports' | 'Campus' | 'Culture'
 * kind: 'sports' | 'culture'  (used to keep each daily round balanced)
 */

const QUESTIONS = [
  // ───────────────────────────── FOOTBALL ─────────────────────────────
  {
    id: 'q-holiday-84',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "BYU finished 13–0 and claimed the 1984 national championship by beating Michigan 24–17 in a December bowl game. Which city was it played in?",
    place: 'San Diego, California',
    lat: 32.7157,
    lng: -117.1611,
    story:
      "Robbie Bosco threw for 343 yards on a torn-up knee and found Kelly Smith from 13 yards out with 1:23 left for a 24–17 win at Jack Murphy Stadium. The Cougars were voted No. 1 the next week — still the only national title in BYU history.",
    src: 'https://en.wikipedia.org/wiki/1984_Holiday_Bowl',
    srcLabel: '1984 Holiday Bowl'
  },
  {
    id: 'q-miracle-bowl',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "Jim McMahon's 41-yard Hail Mary to Clay Brown as time expired capped a 46–45 comeback over SMU in a 1980 bowl game. Which city hosted it?",
    place: 'San Diego, California',
    lat: 32.7157,
    lng: -117.1611,
    story:
      "BYU trailed 45–25 with four minutes left and scored three touchdowns, the last on a tipped prayer at the gun. It is still the most-replayed finish in Holiday Bowl history.",
    src: 'https://en.wikipedia.org/wiki/1980_Holiday_Bowl',
    srcLabel: '1980 Holiday Bowl'
  },
  {
    id: 'q-pitt-84',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "BYU opened the 1984 national-title season with a 20–14 upset at a campus in the Steel City. Which city?",
    place: 'Pittsburgh, Pennsylvania',
    lat: 40.4406,
    lng: -79.9959,
    story:
      "The Cougars scored 11 points in the fourth quarter, capped by Bosco's 50-yard touchdown pass, and the win gave the 1984 schedule the credibility it needed all season.",
    src: 'https://www.deseret.com/2000/12/4/19781095/1984-holiday-bowl-byu-24-michigan-17/',
    srcLabel: 'Deseret News, 1984 season review'
  },
  {
    id: 'q-detmer-heisman',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "Ty Detmer won the 1990 Heisman Trophy at the Downtown Athletic Club. In which city did he pick up the hardware?",
    place: 'New York City, New York',
    lat: 40.7128,
    lng: -74.006,
    story:
      "Detmer threw for 5,188 yards that fall — still an NCAA single-season record — and edged Notre Dame's Raghib Ismail in the closest Heisman vote since 1985. He is the only Cougar to win it.",
    src: 'https://en.wikipedia.org/wiki/Ty_Detmer',
    srcLabel: 'Ty Detmer'
  },
  {
    id: 'q-miami-90',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "On Sept. 8, 1990, BYU knocked off No. 1 and defending national champion Miami 28–21 in front of a stadium-record crowd. Which city?",
    place: 'Provo, Utah',
    lat: 40.2338,
    lng: -111.6585,
    story:
      "Detmer threw for 406 yards and three scores as the Cougars beat a No. 1 team for the first time. Fans tore down the goalposts at Cougar Stadium — the building now called LaVell Edwards Stadium.",
    src: 'https://www.deseret.com/sports/2010/11/20/20142697/cougars-epic-upset-of-miami-no-1-moment/',
    srcLabel: 'Deseret News'
  },
  {
    id: 'q-cotton-97',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "BYU closed a 14–1 season by beating Kansas State 19–15 on New Year's Day. Which city hosted that bowl?",
    place: 'Dallas, Texas',
    lat: 32.7767,
    lng: -96.797,
    story:
      "The Cougars held off Bill Snyder's Wildcats at the Cotton Bowl stadium on New Year's Day, finishing No. 5 in the country — still the highest final ranking since the 1984 title team.",
    src: 'https://en.wikipedia.org/wiki/1997_Cotton_Bowl_Classic',
    srcLabel: '1997 Cotton Bowl Classic'
  },
  {
    id: 'q-oklahoma-09',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "In the 2009 season opener, No. 20 BYU upset No. 3 Oklahoma 14–13 at a neutral site. Which city hosted it?",
    place: 'Arlington, Texas',
    lat: 32.7357,
    lng: -97.1081,
    story:
      "Max Hall threw for 329 yards and the Cougar defense stopped the Sooners on a late fourth down after Heisman winner Sam Bradford left with a shoulder injury. The game was the first college football played in Jerry Jones' new stadium.",
    src: 'https://byucougars.com/news/2009/09/05/no-20-byu-upsets-no-3-oklahoma-in-dallas-cowboys-stadium',
    srcLabel: 'BYU Athletics'
  },
  {
    id: 'q-vegas-06',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "BYU blasted Oregon 38–8 in a December 2006 bowl game — its first bowl win in a decade. Which city?",
    place: 'Las Vegas, Nevada',
    lat: 36.1699,
    lng: -115.1398,
    story:
      "It was the tenth straight win of a 11–2 season under Bronco Mendenhall and came in front of a Sam Boyd Stadium record crowd of 44,615.",
    src: 'https://en.wikipedia.org/wiki/2006_Las_Vegas_Bowl',
    srcLabel: '2006 Las Vegas Bowl'
  },
  {
    id: 'q-alamo-24',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "In December 2024, BYU closed an 11–2 season by beating Colorado 36–14 in a bowl game. Which city?",
    place: 'San Antonio, Texas',
    lat: 29.4241,
    lng: -98.4936,
    story:
      "LJ Martin ran for 93 yards and two touchdowns and the Cougar defense picked off Shedeur Sanders twice, ending Deion Sanders' Colorado season in the Alamodome.",
    src: 'https://alamobowl.com/2024-valero-alamo-bowl/',
    srcLabel: 'Valero Alamo Bowl'
  },
  {
    id: 'q-wisconsin-18',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "In 2018 BYU went on the road and shocked No. 6 Wisconsin 24–21 at Camp Randall Stadium. Which city?",
    place: 'Madison, Wisconsin',
    lat: 43.0731,
    lng: -89.4012,
    story:
      "Squally Canada ran for 118 yards and two scores, and the Badgers' late field-goal try drifted wide — Wisconsin's first non-conference home loss since 2003.",
    src: 'https://www.espn.com/college-football/game/_/gameId/401013018',
    srcLabel: 'ESPN'
  },
  {
    id: 'q-sitake',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "Kalani Sitake, BYU's head coach since 2016, was born in this Pacific capital city. Where is it?",
    place: "Nuku'alofa, Tonga",
    lat: -21.1394,
    lng: -175.2048,
    story:
      "Sitake is the first Tongan-born head coach in major college football and the first of Polynesian descent to lead the Cougars. He played fullback for BYU in the late 1990s.",
    src: 'https://en.wikipedia.org/wiki/Kalani_Sitake',
    srcLabel: 'Kalani Sitake'
  },
  {
    id: 'q-taysom',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "Taysom Hill, the do-everything quarterback who later starred for the Saints, was born in this city on the Snake River plain.",
    place: 'Pocatello, Idaho',
    lat: 42.8713,
    lng: -112.4455,
    story:
      "Hill grew up in Pocatello, served a mission in Australia, and ran for 2,815 yards at BYU before a decade in New Orleans as the NFL's most versatile player.",
    src: 'https://en.wikipedia.org/wiki/Taysom_Hill',
    srcLabel: 'Taysom Hill'
  },
  {
    id: 'q-steve-young',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "Steve Young, the Hall of Fame quarterback and great-great-great-grandson of Brigham Young, was born in this city before his family moved to Connecticut.",
    place: 'Salt Lake City, Utah',
    lat: 40.7608,
    lng: -111.891,
    story:
      "Young was born in Salt Lake City, raised in Greenwich, and returned to Provo to set 13 NCAA passing records. He finished second in the 1983 Heisman voting.",
    src: 'https://en.wikipedia.org/wiki/Steve_Young',
    srcLabel: 'Steve Young'
  },
  {
    id: 'q-fiesta-74',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "BYU's first-ever bowl appearance was a 16–6 loss to Oklahoma State on New Year's Day 1974 at Sun Devil Stadium. Which city?",
    place: 'Tempe, Arizona',
    lat: 33.4255,
    lng: -111.94,
    story:
      "The Fiesta Bowl was in its fourth year and BYU was the first WAC team invited. A decade later the Cougars were national champions.",
    src: 'https://en.wikipedia.org/wiki/1974_Fiesta_Bowl',
    srcLabel: '1974 Fiesta Bowl'
  },
  {
    id: 'q-miami-beach-14',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "BYU's 2014 bowl trip to face Memphis ended in a 55–48 double-overtime loss and a midfield brawl. Which city hosted it?",
    place: 'Miami, Florida',
    lat: 25.7617,
    lng: -80.1918,
    story:
      "The Miami Beach Bowl was played at Marlins Park, the baseball stadium, and the postgame scuffle became the lasting image of a 8–5 season.",
    src: 'https://en.wikipedia.org/wiki/2014_Miami_Beach_Bowl',
    srcLabel: '2014 Miami Beach Bowl'
  },

  // ──────────────────────────── BASKETBALL ────────────────────────────
  {
    id: 'q-ainge-shot',
    kind: 'sports',
    cat: 'Basketball',
    prompt:
      "Danny Ainge's coast-to-coast layup beat No. 2 Notre Dame 51–50 in the 1981 Sweet 16 at The Omni. Which city?",
    place: 'Atlanta, Georgia',
    lat: 33.749,
    lng: -84.388,
    story:
      "Ainge took the inbounds pass with eight seconds left, went behind his back at midcourt, and floated the winner over Orlando Woolridge at the buzzer. It is the most famous play in BYU basketball history.",
    src: 'https://www.deseret.com/sports/2026/03/17/ncaa-tournament-look-at-byu-cougars-ncaa-tournament-history/',
    srcLabel: 'Deseret News'
  },
  {
    id: 'q-elite-eight',
    kind: 'sports',
    cat: 'Basketball',
    prompt:
      "Two days after beating Notre Dame, BYU's only Elite Eight run ended 74–60 against Ralph Sampson and Virginia at The Omni. Which city?",
    place: 'Atlanta, Georgia',
    lat: 33.749,
    lng: -84.388,
    story:
      "The 1981 East Regional final at The Omni is still the deepest NCAA tournament run in program history, and Ainge was named national player of the year that season.",
    src: 'https://en.wikipedia.org/wiki/1981_NCAA_Division_I_basketball_tournament',
    srcLabel: '1981 NCAA tournament'
  },
  {
    id: 'q-jimmer-52',
    kind: 'sports',
    cat: 'Basketball',
    prompt:
      "Jimmer Fredette dropped a career-high 52 points in the 2011 Mountain West tournament at the Thomas & Mack Center. Which city?",
    place: 'Las Vegas, Nevada',
    lat: 36.1699,
    lng: -115.1398,
    story:
      "He hit 22 of 37 shots against New Mexico with only one free throw, the highest-scoring game by a Division I player that season. BYU won 87–76.",
    src: 'https://byucougars.com/news/2011/03/11/fredettes-52-propel-byu-to-championship-game',
    srcLabel: 'BYU Athletics'
  },
  {
    id: 'q-florida-11',
    kind: 'sports',
    cat: 'Basketball',
    prompt:
      "Jimmer Fredette's last college game was an overtime loss to Florida in the 2011 Sweet 16. Which city hosted that regional?",
    place: 'New Orleans, Louisiana',
    lat: 29.9511,
    lng: -90.0715,
    story:
      "BYU's winningest season (32–5) ended 83–74 at the New Orleans Arena, two rounds short of the Final Four the Cougars have never reached.",
    src: 'https://byucougars.com/news/2011/03/24/record-breaking-season-ends-in-new-orleans',
    srcLabel: 'BYU Athletics'
  },
  {
    id: 'q-alabama-25',
    kind: 'sports',
    cat: 'Basketball',
    prompt:
      "In March 2025, BYU's Sweet 16 game against Alabama was played at the Prudential Center. Which city?",
    place: 'Newark, New Jersey',
    lat: 40.7357,
    lng: -74.1724,
    story:
      "The Cougars' first Sweet 16 since 2011 came in Kevin Young's first season as head coach, and the East Regional final the same weekend was played in the same building.",
    src: 'https://en.wikipedia.org/wiki/2025_NCAA_Division_I_men%27s_basketball_tournament',
    srcLabel: '2025 NCAA tournament'
  },
  {
    id: 'q-gonzaga-20',
    kind: 'sports',
    cat: 'Basketball',
    prompt:
      "In February 2020, BYU handed No. 2 Gonzaga its first conference loss of the season, 91–78, in front of a sold-out crowd.",
    place: 'Provo, Utah',
    lat: 40.2338,
    lng: -111.6585,
    story:
      "The Marriott Center crowd stormed the floor after BYU's eighth win over a top-five team. It was the Cougars' first victory over a No. 2 team in 28 years.",
    src: 'https://byucougars.com/news/2020/02/23/byu-beats-gonzaga-for-eighth-victory-over-top-five-team-in-program-history',
    srcLabel: 'BYU Athletics'
  },
  {
    id: 'q-kansas-24',
    kind: 'sports',
    cat: 'Basketball',
    prompt:
      "In February 2024, BYU ended No. 7 Kansas' 19-game home winning streak 76–68 at Allen Fieldhouse. Which city?",
    place: 'Lawrence, Kansas',
    lat: 38.9717,
    lng: -95.2353,
    story:
      "Jaxson Robinson and Dallin Hall combined for 36 points at Allen Fieldhouse in BYU's first Big 12 season — one of the toughest road venues in college basketball.",
    src: 'https://byucougars.com/news/2024/02/27/byu-rallies-late-defeats-no-7-kansas-at-allen-fieldhouse',
    srcLabel: 'BYU Athletics'
  },
  {
    id: 'q-ainge-born',
    kind: 'sports',
    cat: 'Basketball',
    prompt:
      "Danny Ainge, BYU's only consensus national player of the year in basketball, was born in this Pacific Northwest city.",
    place: 'Eugene, Oregon',
    lat: 44.0521,
    lng: -123.0868,
    story:
      "Ainge was a three-sport star at North Eugene High before becoming a two-time All-American at BYU and winning two NBA titles with the Celtics.",
    src: 'https://en.wikipedia.org/wiki/Danny_Ainge',
    srcLabel: 'Danny Ainge'
  },
  {
    id: 'q-jimmer-born',
    kind: 'sports',
    cat: 'Basketball',
    prompt:
      "Jimmer Fredette — 'Jimmermania' himself — was born in this town at the southern edge of the Adirondacks.",
    place: 'Glens Falls, New York',
    lat: 43.3095,
    lng: -73.644,
    story:
      "Glens Falls sits at the edge of the Adirondacks, about 45 minutes north of Albany. Jimmer averaged 28.9 points as a senior at BYU and won every national player-of-the-year award.",
    src: 'https://en.wikipedia.org/wiki/Jimmer_Fredette',
    srcLabel: 'Jimmer Fredette'
  },
  {
    id: 'q-warner',
    kind: 'sports',
    cat: 'Basketball',
    prompt:
      "Fred Warner, the All-Pro linebacker, was born in this city in the coastal hills between Los Angeles and San Diego.",
    place: 'San Marcos, California',
    lat: 33.1434,
    lng: -117.1661,
    story:
      "Warner grew up in San Marcos, north of San Diego, and walked on at BYU before becoming a third-round pick and the anchor of the 49ers' defense.",
    src: 'https://en.wikipedia.org/wiki/Fred_Warner_(American_football)',
    srcLabel: 'Fred Warner'
  },

  // ─────────────────────────── OTHER SPORTS ───────────────────────────
  {
    id: 'q-volleyball-04',
    kind: 'sports',
    cat: 'Other sports',
    prompt:
      "BYU men's volleyball won the 2004 NCAA championship at the Stan Sheriff Center. Which city?",
    place: 'Honolulu, Hawaii',
    lat: 21.3069,
    lng: -157.8583,
    story:
      "The Cougars beat Long Beach State in a five-set thriller for the program's second national title, on the beach-adjacent campus of the University of Hawaii.",
    src: 'https://byucougars.com/national-championships',
    srcLabel: 'BYU Athletics'
  },
  {
    id: 'q-rugby-13',
    kind: 'sports',
    cat: 'Other sports',
    prompt:
      "Jonny Linehan's kick with no time left gave BYU rugby a 27–24 win over Cal in the 2013 Varsity Cup final. Which city?",
    place: 'Provo, Utah',
    lat: 40.2338,
    lng: -111.6585,
    story:
      "Jonny Linehan's kick with no time left won it. BYU rugby has won more national titles than any other program on campus.",
    src: 'https://en.wikipedia.org/wiki/Varsity_Cup_Championship',
    srcLabel: 'Varsity Cup'
  },
  {
    id: 'q-byuh',
    kind: 'culture',
    cat: 'Campus',
    prompt:
      "The smallest of BYU's three campuses sits beside the Polynesian Cultural Center, in a town on the North Shore of an island in the middle of the Pacific.",
    place: 'Laie, Hawaii',
    lat: 21.6431,
    lng: -157.9219,
    story:
      "Founded in 1955 as the Church College of Hawaii, the Laie campus became BYU–Hawaii in 1974 and is the smallest of the three BYU campuses.",
    src: 'https://en.wikipedia.org/wiki/Brigham_Young_University%E2%80%93Hawaii',
    srcLabel: 'BYU–Hawaii'
  },
  {
    id: 'q-draft-21',
    kind: 'sports',
    cat: 'Other sports',
    prompt:
      "Zach Wilson went No. 2 overall to the Jets in the 2021 NFL Draft, held that year at the Great Lakes Science Center. Which city?",
    place: 'Cleveland, Ohio',
    lat: 41.4993,
    lng: -81.6944,
    story:
      "Wilson threw for 3,692 yards and 33 touchdowns in 2020, leading BYU to an 11–1 season and becoming the highest-drafted Cougar quarterback ever.",
    src: 'https://en.wikipedia.org/wiki/2021_NFL_draft',
    srcLabel: '2021 NFL Draft'
  },

  // ───────────────────────────── CAMPUS ─────────────────────────────
  {
    id: 'q-founded',
    kind: 'culture',
    cat: 'Campus',
    prompt:
      "Brigham Young bought the Lewis Building in this city in 1875 and opened an academy there. Which city?",
    place: 'Provo, Utah',
    lat: 40.2338,
    lng: -111.6585,
    story:
      "The school opened in the Lewis Building at 300 West Center Street with 29 students. It became Brigham Young University in 1903.",
    src: 'https://en.wikipedia.org/wiki/History_of_Brigham_Young_University',
    srcLabel: 'History of BYU'
  },
  {
    id: 'q-brigham-born',
    kind: 'culture',
    cat: 'Campus',
    prompt:
      "Brigham Young, the church leader who founded the school that became BYU, was born in this New England town in 1801.",
    place: 'Whitingham, Vermont',
    lat: 42.7887,
    lng: -72.8681,
    story:
      "Young was born in 1801 in Whitingham, the ninth of eleven children, and never saw the university that carries his name grow past an academy.",
    src: 'https://en.wikipedia.org/wiki/Brigham_Young',
    srcLabel: 'Brigham Young'
  },
  {
    id: 'q-maeser',
    kind: 'culture',
    cat: 'Campus',
    prompt:
      "Karl G. Maeser, the academy's founding principal and namesake of the Maeser Building, was born in this Saxon city on the Elbe.",
    place: 'Meissen, Germany',
    lat: 51.1619,
    lng: 13.4736,
    story:
      "Maeser was a German convert who ran the school from 1876 to 1892 and coined its motto: 'The glory of God is intelligence.'",
    src: 'https://en.wikipedia.org/wiki/Karl_G._Maeser',
    srcLabel: 'Karl G. Maeser'
  },
  {
    id: 'q-jerusalem',
    kind: 'culture',
    cat: 'Campus',
    prompt:
      "An eight-level limestone building dedicated in 1989 still houses BYU study-abroad students on a ridge overlooking the Old City.",
    place: 'Jerusalem',
    lat: 31.7683,
    lng: 35.2137,
    story:
      "The eight-level limestone building on the Mount of Olives houses study-abroad students and was dedicated by President Howard W. Hunter in 1989.",
    src: 'https://en.wikipedia.org/wiki/BYU_Jerusalem_Center',
    srcLabel: 'BYU Jerusalem Center'
  },
  {
    id: 'q-london',
    kind: 'culture',
    cat: 'Campus',
    prompt:
      "BYU's study-abroad centre occupies two Victorian mansions on Palace Court, in this city's Kensington district.",
    place: 'London, England',
    lat: 51.5074,
    lng: -0.1278,
    story:
      "BYU bought the townhomes in 1977 and now sends about 41 students a term to live and study a block from Kensington Gardens.",
    src: 'https://news.byu.edu/four-things-to-know-about-the-byu-london-centre',
    srcLabel: 'BYU News'
  },
  {
    id: 'q-byui',
    kind: 'culture',
    cat: 'Campus',
    prompt:
      "The former Ricks College, now a BYU campus, sits in this city at the western foot of the Tetons.",
    place: 'Rexburg, Idaho',
    lat: 43.8261,
    lng: -111.7897,
    story:
      "The school began in 1888 as Bannock Stake Academy and was renamed Ricks College in 1923. It became BYU–Idaho in 2001.",
    src: 'https://en.wikipedia.org/wiki/Brigham_Young_University%E2%80%93Idaho',
    srcLabel: 'BYU–Idaho'
  },

  // ───────────────────────────── CULTURE ─────────────────────────────
  {
    id: 'q-jennings',
    kind: 'culture',
    cat: 'Culture',
    prompt:
      "Ken Jennings, the Jeopardy! record-holder and now host, was born in this city on Puget Sound where the ferries leave for Kingston.",
    place: 'Edmonds, Washington',
    lat: 47.8107,
    lng: -122.3774,
    story:
      "Jennings won 74 straight games in 2004 and later became the show's host. He earned a computer science degree at BYU in 2000.",
    src: 'https://en.wikipedia.org/wiki/Ken_Jennings',
    srcLabel: 'Ken Jennings'
  },
  {
    id: 'q-sanderson',
    kind: 'culture',
    cat: 'Culture',
    prompt:
      "Brandon Sanderson, the fantasy author who finished Robert Jordan's Wheel of Time, was born in this city that is home to the Cornhuskers.",
    place: 'Lincoln, Nebraska',
    lat: 40.8136,
    lng: -96.7026,
    story:
      "Sanderson was born in Lincoln in 1975 and wrote a dozen novels before selling one. He now teaches a famous creative-writing course at BYU.",
    src: 'https://en.wikipedia.org/wiki/Brandon_Sanderson',
    srcLabel: 'Brandon Sanderson'
  },
  {
    id: 'q-meyer',
    kind: 'culture',
    cat: 'Culture',
    prompt:
      "Stephenie Meyer wrote Twilight after graduating from BYU. She was born in this New England capital city.",
    place: 'Hartford, Connecticut',
    lat: 41.7658,
    lng: -72.6734,
    story:
      "Meyer was born in Hartford in 1973, raised in Phoenix, and had never written fiction before the dream that became Twilight.",
    src: 'https://en.wikipedia.org/wiki/Stephenie_Meyer',
    srcLabel: 'Stephenie Meyer'
  },
  {
    id: 'q-card',
    kind: 'culture',
    cat: 'Culture',
    prompt:
      "Orson Scott Card, who wrote Ender's Game, was born in this city on the Columbia River that grew up around the Hanford nuclear site.",
    place: 'Richland, Washington',
    lat: 46.2857,
    lng: -119.2845,
    story:
      "Card was born in Richland in 1951, where his father worked on the Hanford nuclear site. He later taught at BYU and co-founded its sci-fi magazine.",
    src: 'https://en.wikipedia.org/wiki/Orson_Scott_Card',
    srcLabel: 'Orson Scott Card'
  },
  {
    id: 'q-romney',
    kind: 'culture',
    cat: 'Culture',
    prompt:
      "Mitt Romney, BYU class of 1971, was born in this city that gave the world Motown.",
    place: 'Detroit, Michigan',
    lat: 42.3314,
    lng: -83.0458,
    story:
      "Romney was born in Detroit in 1947, the son of an auto executive and future governor. He met his wife Ann at a party in high school and both attended BYU.",
    src: 'https://en.wikipedia.org/wiki/Mitt_Romney',
    srcLabel: 'Mitt Romney'
  },
  {
    id: 'q-heder',
    kind: 'culture',
    cat: 'Culture',
    prompt:
      "Jon Heder — Napoleon Dynamite himself — was born in this city at the foot of the Front Range, home to the Rams.",
    place: 'Fort Collins, Colorado',
    lat: 40.5853,
    lng: -105.0844,
    story:
      "Heder was born in Fort Collins in 1977 and was working as a BYU student when he took the role that made 'Vote for Pedro' a national catchphrase.",
    src: 'https://en.wikipedia.org/wiki/Jon_Heder',
    srcLabel: 'Jon Heder'
  },
  {
    id: 'q-stirling',
    kind: 'culture',
    cat: 'Culture',
    prompt:
      "Lindsey Stirling, the violinist and BYU graduate, was born in this city that shares its name with the hot desert wind that blows through mountain passes toward the coast.",
    place: 'Santa Ana, California',
    lat: 33.7455,
    lng: -117.8677,
    story:
      "Stirling was born in Santa Ana in 1986 and studied recreation management at BYU while busking and competing on America's Got Talent.",
    src: 'https://en.wikipedia.org/wiki/Lindsey_Stirling',
    srcLabel: 'Lindsey Stirling'
  },
  {
    id: 'q-lavell-born',
    kind: 'culture',
    cat: 'Culture',
    prompt:
      "LaVell Edwards was born and raised a few miles north of the campus he later made famous.",
    place: 'Orem, Utah',
    lat: 40.2969,
    lng: -111.6946,
    story:
      "Edwards was born in Orem in 1930, played at Utah State, and won 257 games at BYU before retiring in 2000. The stadium was renamed for him that year.",
    src: 'https://en.wikipedia.org/wiki/LaVell_Edwards',
    srcLabel: 'LaVell Edwards'
  },
  {
    id: 'q-detmer-born',
    kind: 'sports',
    cat: 'Football',
    prompt:
      "Ty Detmer, BYU's 1990 Heisman winner, was born in this city that is home to Texas State.",
    place: 'San Marcos, Texas',
    lat: 29.8833,
    lng: -97.9414,
    story:
      "Detmer grew up in San Marcos and set 59 NCAA records at BYU, including 15,031 career passing yards — a mark that stood for 12 years.",
    src: 'https://en.wikipedia.org/wiki/Ty_Detmer',
    srcLabel: 'Ty Detmer'
  },

  // ──────────────────── 2026 expansion: bowls, brackets, birthplaces ────────────────────
  {
    id: 'q-liberty-01',
    kind: 'sports',
    cat: 'Football',
    prompt: "BYU closed a 12\u20132 season with a 28\u201310 loss to Louisville on New Year's Eve 2001 in this city on the Mississippi.",
    place: 'Memphis, Tennessee',
    lat: 35.1495,
    lng: -90.049,
    story: "BYU was 12\u20130 and in the BCS conversation before dropping its last two games. Louisville pulled away after halftime at the Liberty Bowl on New Year's Eve.",
    src: 'https://en.wikipedia.org/wiki/2001_Liberty_Bowl',
    srcLabel: '2001 Liberty Bowl'
  },
  {
    id: 'q-hawaii-bowl-19',
    kind: 'sports',
    cat: 'Football',
    prompt: 'Hawaii beat BYU 38\u201334 on Christmas Eve 2019 in this Pacific city.',
    place: 'Honolulu, Hawaii',
    lat: 21.3069,
    lng: -157.8583,
    story: "Cole McDonald's 24-yard touchdown pass to Nick Mardner with 1:17 left decided it at Aloha Stadium on Christmas Eve.",
    src: 'https://en.wikipedia.org/wiki/2019_Hawaii_Bowl',
    srcLabel: '2019 Hawaii Bowl'
  },
  {
    id: 'q-smu-24',
    kind: 'sports',
    cat: 'Football',
    prompt: 'In September 2024, BYU went on the road and beat SMU 18\u201315 in this city.',
    place: 'Dallas, Texas',
    lat: 32.7767,
    lng: -96.797,
    story: 'Will Ferrin kicked a 26-yard field goal with 1:58 left and the defense stopped SMU twice on fourth down late. It was the second win of an 11\u20132 season.',
    src: 'https://en.wikipedia.org/wiki/2024_BYU_Cougars_football_team',
    srcLabel: '2024 BYU football'
  },
  {
    id: 'q-independence-21',
    kind: 'sports',
    cat: 'Football',
    prompt: 'No. 13 BYU finished a 10\u20133 season with a 31\u201328 bowl loss to UAB in this city on the Red River.',
    place: 'Shreveport, Louisiana',
    lat: 32.5252,
    lng: -93.7502,
    story: 'UAB scored 17 unanswered points in the fourth quarter to beat the 13th-ranked Cougars in the Independence Bowl.',
    src: 'https://en.wikipedia.org/wiki/2021_Independence_Bowl',
    srcLabel: '2021 Independence Bowl'
  },
  {
    id: 'q-nm-bowl-10',
    kind: 'sports',
    cat: 'Football',
    prompt: 'BYU closed a 7\u20136 season with a 52\u201324 rout of UTEP in a December 2010 bowl game in this city on the Rio Grande.',
    place: 'Albuquerque, New Mexico',
    lat: 35.0844,
    lng: -106.6504,
    story: "BYU scored on four of its first five possessions and rolled to 52 points in Bronco Mendenhall's sixth season.",
    src: 'https://en.wikipedia.org/wiki/2010_New_Mexico_Bowl',
    srcLabel: '2010 New Mexico Bowl'
  },
  {
    id: 'q-poinsettia-16',
    kind: 'sports',
    cat: 'Football',
    prompt: 'BYU held off Wyoming 24\u201321 in a rain-soaked December 2016 bowl game in this city.',
    place: 'San Diego, California',
    lat: 32.7157,
    lng: -117.1611,
    story: "It was Kalani Sitake's first bowl win as head coach, played in steady rain at what was then Qualcomm Stadium.",
    src: 'https://en.wikipedia.org/wiki/2016_Poinsettia_Bowl',
    srcLabel: '2016 Poinsettia Bowl'
  },
  {
    id: 'q-vegas-07',
    kind: 'sports',
    cat: 'Football',
    prompt: 'BYU beat UCLA 17\u201316 in December 2007 when a Bruin field-goal attempt came up inches short.',
    place: 'Las Vegas, Nevada',
    lat: 36.1699,
    lng: -115.1398,
    story: "The Bruins drove inside the BYU 15 in the final minute, but the tying kick missed, giving the Cougars a second straight Las Vegas Bowl win.",
    src: 'https://en.wikipedia.org/wiki/2007_Las_Vegas_Bowl',
    srcLabel: '2007 Las Vegas Bowl'
  },
  {
    id: 'q-providence-81',
    kind: 'sports',
    cat: 'Basketball',
    prompt: 'In the 1981 NCAA first round, Danny Ainge outscored UCLA by himself in the first half. Which New England city was that game played in?',
    place: 'Providence, Rhode Island',
    lat: 41.824,
    lng: -71.4128,
    story: "Ainge, the national player of the year, lit up the Bruins before halftime \u2014 the opening act of BYU's only Elite Eight run.",
    src: 'https://www.deseret.com/2006/12/31/19993747/photographer-was-on-the-scene-for-ainge-s-famed-drive/',
    srcLabel: 'Deseret News'
  },
  {
    id: 'q-denver-11',
    kind: 'sports',
    cat: 'Basketball',
    prompt: "Jimmer Fredette's last NCAA tournament began with wins over Wofford and Gonzaga in this city at the foot of the Front Range.",
    place: 'Denver, Colorado',
    lat: 39.7392,
    lng: -104.9903,
    story: 'BYU won twice at the Pepsi Center to reach the Sweet 16 for the first time since 1981.',
    src: 'https://byucougars.com/news/2011/03/17/cougars-down-terriers-to-advance',
    srcLabel: 'BYU Athletics'
  },
  {
    id: 'q-omaha-24',
    kind: 'sports',
    cat: 'Basketball',
    prompt: "BYU's 2024 NCAA tournament ended with a 71\u201367 loss to 11-seed Duquesne in this city on the Missouri River.",
    place: 'Omaha, Nebraska',
    lat: 41.2565,
    lng: -95.9345,
    story: "Duquesne led almost wire to wire and ended Mark Pope's final season in Provo in the first round.",
    src: 'https://en.wikipedia.org/wiki/2024_NCAA_Division_I_men%27s_basketball_tournament',
    srcLabel: '2024 NCAA tournament'
  },
  {
    id: 'q-denver-25',
    kind: 'sports',
    cat: 'Basketball',
    prompt: 'In March 2025, BYU won its first NCAA tournament games since 2011, beating VCU and Wisconsin in this city.',
    place: 'Denver, Colorado',
    lat: 39.7392,
    lng: -104.9903,
    story: "The Cougars beat VCU 80\u201371, then Wisconsin 91\u201389, to reach the Sweet 16 in Kevin Young's first season.",
    src: 'https://en.wikipedia.org/wiki/2025_NCAA_Division_I_men%27s_basketball_tournament',
    srcLabel: '2025 NCAA tournament'
  },
  {
    id: 'q-okc-10',
    kind: 'sports',
    cat: 'Basketball',
    prompt: 'Jimmer Fredette and Michael Loyd combined for 63 points as BYU beat Florida in double overtime in the 2010 NCAA tournament. Which city?',
    place: 'Oklahoma City, Oklahoma',
    lat: 35.4676,
    lng: -97.5164,
    story: 'BYU won 99\u201392 in double overtime \u2014 its first NCAA tournament victory in 17 years.',
    src: 'https://en.wikipedia.org/wiki/2010_NCAA_Division_I_men%27s_basketball_tournament',
    srcLabel: '2010 NCAA tournament'
  },
  {
    id: 'q-volleyball-99',
    kind: 'sports',
    cat: 'Other sports',
    prompt: "BYU won its first NCAA men's volleyball title in 1999 at a campus gym in this city.",
    place: 'Los Angeles, California',
    lat: 34.0522,
    lng: -118.2437,
    story: "The Cougars beat Long Beach State to give coach Carl McGown the first of the program's three national titles.",
    src: 'https://en.wikipedia.org/wiki/1999_NCAA_men%27s_volleyball_tournament',
    srcLabel: '1999 NCAA volleyball'
  },
  {
    id: 'q-xc-19',
    kind: 'sports',
    cat: 'Other sports',
    prompt: "BYU's men won their first NCAA cross country championship in 2019 at this city's LaVern Gibson course.",
    place: 'Terre Haute, Indiana',
    lat: 39.4667,
    lng: -87.4139,
    story: "Conner Mantz finished third and the Cougars took their first men's team title; the women finished second the same afternoon.",
    src: 'https://en.wikipedia.org/wiki/2019_NCAA_Division_I_Cross_Country_Championships',
    srcLabel: '2019 NCAA cross country'
  },
  {
    id: 'q-mcmahon-born',
    kind: 'sports',
    cat: 'Football',
    prompt: 'Jim McMahon, the quarterback behind the Miracle Bowl Hail Mary, was born in this city across the Hudson from Manhattan.',
    place: 'Jersey City, New Jersey',
    lat: 40.7178,
    lng: -74.0431,
    story: 'McMahon grew up in California but was born in New Jersey in 1959, and went on to throw for 4,571 yards at BYU and win a Super Bowl with the Bears.',
    src: 'https://en.wikipedia.org/wiki/Jim_McMahon',
    srcLabel: 'Jim McMahon'
  },
  {
    id: 'q-reid-born',
    kind: 'sports',
    cat: 'Football',
    prompt: 'Andy Reid, who played at BYU and later won Super Bowls as a head coach, was born in this city.',
    place: 'Los Angeles, California',
    lat: 34.0522,
    lng: -118.2437,
    story: "Reid played on the offensive line in Provo in the late 1970s, then won three Super Bowls as Kansas City's head coach.",
    src: 'https://en.wikipedia.org/wiki/Andy_Reid',
    srcLabel: 'Andy Reid'
  },
  {
    id: 'q-ansah-born',
    kind: 'sports',
    cat: 'Football',
    prompt: "Ezekiel 'Ziggy' Ansah, who walked on at BYU and became a top-five NFL draft pick, was born in this West African capital.",
    place: 'Accra, Ghana',
    lat: 5.6037,
    lng: -0.187,
    story: 'Ansah came to Provo from Ghana to run track, tried out for football as a junior, and went fifth overall to Detroit in 2013.',
    src: 'https://en.wikipedia.org/wiki/Ezekiel_Ansah',
    srcLabel: 'Ezekiel Ansah'
  },
  {
    id: 'q-bradley-born',
    kind: 'sports',
    cat: 'Basketball',
    prompt: "Shawn Bradley, BYU's 7-foot-6 center, was born at a US Army hospital in this town near Ramstein Air Base.",
    place: 'Landstuhl, Germany',
    lat: 49.4167,
    lng: 7.5667,
    story: 'Bradley averaged 5.2 blocks a game in his only season at BYU, then went second overall in the 1993 NBA draft.',
    src: 'https://en.wikipedia.org/wiki/Shawn_Bradley',
    srcLabel: 'Shawn Bradley'
  },
  {
    id: 'q-cosic-born',
    kind: 'sports',
    cat: 'Basketball',
    prompt: 'Kre\u0161imir \u0106osi\u0107, the 6-foot-11 center who became a Hall of Famer on both sides of the Atlantic, was born in this city on the Sava.',
    place: 'Zagreb, Croatia',
    lat: 45.815,
    lng: 15.9819,
    story: 'Cosic led BYU to three WAC titles, won Olympic gold with Yugoslavia, and was inducted into the Naismith Hall of Fame in 1996.',
    src: 'https://en.wikipedia.org/wiki/Kre%C5%A1imir_%C4%86osi%C4%87',
    srcLabel: 'Kresimir Cosic'
  },
  {
    id: 'q-sikahema-born',
    kind: 'sports',
    cat: 'Football',
    prompt: "Vai Sikahema, BYU's punt-return star and later an NFL returner, was born in this Pacific kingdom's capital.",
    place: "Nuku'alofa, Tonga",
    lat: -21.1394,
    lng: -175.2048,
    story: 'Sikahema led the nation in punt returns at BYU, played eight NFL seasons, and later became a Philadelphia news anchor.',
    src: 'https://en.wikipedia.org/wiki/Vai_Sikahema',
    srcLabel: 'Vai Sikahema'
  },
  {
    id: 'q-hawaii-01',
    kind: 'sports',
    cat: 'Football',
    prompt: "BYU's 12\u20130 start in 2001 ended with a 72\u201345 loss at Hawaii in this city.",
    place: 'Honolulu, Hawaii',
    lat: 21.3069,
    lng: -157.8583,
    story: 'BYU was 12\u20130 and chasing a BCS berth when Hawaii ran the Cougars out of Aloha Stadium in the regular-season finale.',
    src: 'https://en.wikipedia.org/wiki/2001_BYU_Cougars_football_team',
    srcLabel: '2001 BYU football'
  },

  // ──────────────────── 2026 expansion II: road wins, brackets, culture ────────────────────
  {
    id: 'q-potato-18',
    kind: 'sports',
    cat: 'Football',
    prompt: 'BYU closed its 2018 season with a 49\u201318 rout of Western Michigan in a December bowl game in this city.',
    place: 'Boise, Idaho',
    lat: 43.615,
    lng: -116.2023,
    story: "BYU finished Kalani Sitake's third season 7\u20136 with its most lopsided bowl win in years, on the blue turf at Albertsons Stadium.",
    src: 'https://en.wikipedia.org/wiki/2018_Famous_Idaho_Potato_Bowl',
    srcLabel: '2018 Famous Idaho Potato Bowl'
  },
  {
    id: 'q-nebraska-15',
    kind: 'sports',
    cat: 'Football',
    prompt: 'In 2015 BYU opened the season with a Hail Mary as time expired to beat Nebraska 33\u201328 on the road. Which city?',
    place: 'Lincoln, Nebraska',
    lat: 40.8136,
    lng: -96.7026,
    story: "True freshman Tanner Mangum, replacing the injured Taysom Hill, found Mitch Mathews in the end zone on the final play in Mike Riley's Nebraska debut.",
    src: 'https://byucougars.com/news/2015/09/05/mangum-to-mathews-hail-mary-stuns-nebraska',
    srcLabel: 'BYU Athletics'
  },
  {
    id: 'q-tennessee-19',
    kind: 'sports',
    cat: 'Football',
    prompt: 'In 2019 BYU won 29\u201326 in double overtime at Tennessee. Which city?',
    place: 'Knoxville, Tennessee',
    lat: 35.9606,
    lng: -83.9207,
    story: 'The Cougars erased a 10-point fourth-quarter deficit and won it in the second overtime in front of 92,000 people at Neyland Stadium.',
    src: 'https://en.wikipedia.org/wiki/2019_BYU_Cougars_football_team',
    srcLabel: '2019 BYU football'
  },
  {
    id: 'q-notre-dame-94',
    kind: 'sports',
    cat: 'Football',
    prompt: 'In 1994 BYU went to Notre Dame and won 21\u201314. Which city?',
    place: 'South Bend, Indiana',
    lat: 41.6764,
    lng: -86.252,
    story: 'One of the biggest road wins in program history: the Cougars beat the Irish at Notre Dame Stadium a year after losing to them in Provo.',
    src: 'https://en.wikipedia.org/wiki/BYU_Cougars_football',
    srcLabel: 'BYU football'
  },
  {
    id: 'q-baylor-22',
    kind: 'sports',
    cat: 'Football',
    prompt: 'In 2022 BYU beat No. 9 Baylor 26\u201320 in double overtime. Which city?',
    place: 'Waco, Texas',
    lat: 31.5493,
    lng: -97.1467,
    story: "Lopini Katoa's touchdown in the second overtime lifted the Cougars past the ninth-ranked Bears at McLane Stadium.",
    src: 'https://en.wikipedia.org/wiki/2022_BYU_Cougars_football_team',
    srcLabel: '2022 BYU football'
  },
  {
    id: 'q-arkansas-23',
    kind: 'sports',
    cat: 'Football',
    prompt: 'In 2023 BYU rallied twice to beat Arkansas 38\u201331 on the road. Which city?',
    place: 'Fayetteville, Arkansas',
    lat: 36.0626,
    lng: -94.1574,
    story: "The win moved the Cougars to 3\u20130 in their first Big 12 season, with Kedon Slovis throwing for 315 yards.",
    src: 'https://en.wikipedia.org/wiki/2023_BYU_Cougars_football_team',
    srcLabel: '2023 BYU football'
  },
  {
    id: 'q-ncaa-08',
    kind: 'sports',
    cat: 'Basketball',
    prompt: "BYU's 2008 NCAA tournament ended with a first-round loss to Texas A&M in this city that is home to Angel Stadium.",
    place: 'Anaheim, California',
    lat: 33.8366,
    lng: -117.9143,
    story: "The Cougars lost in the opening round for the second straight year, this time to the Aggies in the Honda Center.",
    src: 'https://byucougars.com/news/2008/03/21/stellar-season-ends-in-anaheim',
    srcLabel: 'BYU Athletics'
  },
  {
    id: 'q-ncaa-21',
    kind: 'sports',
    cat: 'Basketball',
    prompt: "BYU's 2021 NCAA tournament ended with a 73\u201362 loss to UCLA in this city.",
    place: 'Indianapolis, Indiana',
    lat: 39.7684,
    lng: -86.1581,
    story: 'The entire 2021 tournament was played in and around Indianapolis because of COVID-19, and the Bruins knocked out the Cougars in the first round.',
    src: 'https://en.wikipedia.org/wiki/2021_NCAA_Division_I_men%27s_basketball_tournament',
    srcLabel: '2021 NCAA tournament'
  },
  {
    id: 'q-golf-81',
    kind: 'sports',
    cat: 'Other sports',
    prompt: "BYU's first national championship in any sport came in 1981, when the golf team won the NCAA title on this university's course.",
    place: 'Stanford, California',
    lat: 37.4241,
    lng: -122.1661,
    story: 'The 1981 golf team was the first Cougar squad in any sport to win an NCAA championship, beating the field at the Stanford Golf Course.',
    src: 'https://byucougars.com/national-championships',
    srcLabel: 'BYU Athletics'
  },
  {
    id: 'q-capital-semester',
    kind: 'culture',
    cat: 'Campus',
    prompt: 'BYU students in its semester-in-the-capital program live and intern a few blocks from the Capitol. Which city?',
    place: 'Washington, District of Columbia',
    lat: 38.9072,
    lng: -77.0369,
    story: 'The Washington Seminar runs several cohorts a year, placing students in congressional offices, agencies and think tanks for a semester.',
    src: 'https://washington.byu.edu/',
    srcLabel: 'BYU Washington Seminar'
  },
  {
    id: 'q-christensen-born',
    kind: 'culture',
    cat: 'Culture',
    prompt: "Clayton Christensen, the BYU alum whose 'disruptive innovation' theory reshaped business schools, was born in this city.",
    place: 'Salt Lake City, Utah',
    lat: 40.7608,
    lng: -111.891,
    story: "Christensen, a Harvard Business School professor, wrote The Innovator's Dilemma and returned often to speak at BYU.",
    src: 'https://en.wikipedia.org/wiki/Clayton_Christensen',
    srcLabel: 'Clayton Christensen'
  },
  {
    id: 'q-holland-born',
    kind: 'culture',
    cat: 'Culture',
    prompt: "Jeffrey R. Holland, BYU's president from 1980 to 1989, was born in this city near the Arizona border, where the Virgin River cuts through the desert.",
    place: 'St. George, Utah',
    lat: 37.0965,
    lng: -113.5684,
    story: 'Holland led BYU through the 1980s before joining the Quorum of the Twelve Apostles in 1994.',
    src: 'https://en.wikipedia.org/wiki/Jeffrey_R._Holland',
    srcLabel: 'Jeffrey R. Holland'
  },
  {
    id: 'q-aloha-92',
    kind: 'sports',
    cat: 'Football',
    prompt: 'Hema Heimuli returned the opening kickoff 94 yards, but Kansas still won 23\u201320 in a 1992 bowl game in this city.',
    place: 'Honolulu, Hawaii',
    lat: 21.3069,
    lng: -157.8583,
    story: 'The Aloha Bowl was played on Christmas Day at Aloha Stadium, and the Jayhawks scored 17 straight points after Heimuli\u2019s return.',
    src: 'https://en.wikipedia.org/wiki/1992_Aloha_Bowl',
    srcLabel: '1992 Aloha Bowl'
  }

];


module.exports = { QUESTIONS };
