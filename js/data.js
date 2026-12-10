/**
 * Contenido del portfolio (carreras, viajes y pruebas).
 * Separado de la lógica para poder añadir entradas sin tocar main.js.
 *
 * - Los textos traducibles son objetos { en, es }.
 * - "slug" es el identificador de la URL de detalle: #/race/<slug>, #/launch/<slug>, #/test/<slug>
 * - "text" es el resumen de la tarjeta; "story" son los párrafos de la vista de detalle.
 * - "video" es el ID de YouTube (lo que va después de youtu.be/).
 * - "image" es una foto propia (se usa como portada del detalle); "credit" es el fotógrafo.
 * - "imagePos" (opcional) ajusta qué parte de la foto se ve en la cabecera.
 * - "cover" es la portada de la revista BIKE donde salió ese trabajo.
 */
const DATA = {
  races: [
    {
      slug: "navalosa-2025",
      image: "img/race-navalosa.jpg", credit: "kasiab.studio",
      title: { en: "Navalosa", es: "Navalosa" },
      date: "2025-04-05",
      name: "Endurama Navalosa",
      place: { en: "Navalosa, Ávila", es: "Navalosa, Ávila" },
      first: true,
      results: ["P2 U23", "P10 Scratch"],
      text: {
        en: "My first ever enduro race. Rocky, technical terrain where my moto-trial background paid off. A crash in the second-to-last stage cost me time, but I still made the U23 podium, racing alongside riders like Iago Garay and Ella Conolly.",
        es: "Mi primera carrera de Enduro. Terreno rocoso y técnico donde mi experiencia en trial marcó la diferencia. Una caída en la penúltima especial me hizo perder tiempo, pero subí al podio Sub23 compartiendo carrera con pilotos como Iago Garay y Ella Conolly."
      },
      story: {
        en: [
          "I arrived at Navalosa full of motivation but with no expectations: the goal was simply to enjoy it and see how far I could go.",
          "The terrain was very rocky and technical, which suited me perfectly. Years of moto trial had given me good technique on rocks, and in Saturday's practice I felt comfortable on every stage.",
          "On race day everything flowed. I shared the weekend with top riders like Iago Garay and Ella Conolly. A crash on the second-to-last stage cost me some time, but my runs went really well all day.",
          "Result: P2 in U23 and P10 overall (Scratch). An amazing start for my first enduro race, and the moment I knew I wanted to keep racing."
        ],
        es: [
          "Llegaba a Navalosa con muchísimas ganas pero sin ninguna expectativa: el objetivo era disfrutar y ver hasta dónde podía llegar.",
          "El terreno era muy rocoso y técnico, algo que me motivaba especialmente. El trial en moto me había dado una buena técnica sobre las piedras, y en los entrenamientos del sábado me encontré muy cómodo en las especiales.",
          "El domingo hice una carrera increíble y compartí momentos con riders de muchísimo nivel, como Iago Garay y Ella Conolly. Una caída en la penúltima especial me hizo perder algo de tiempo, pero las bajadas salieron muy bien durante toda la jornada.",
          "Resultado: P2 en Sub23 y P10 en la Scratch. Un resultado increíble para mi primera carrera de Enduro, que me dejó con muchísimas ganas de seguir compitiendo."
        ]
      }
    },
    {
      slug: "cuenca-2025",
      image: "img/race-cuenca.jpg",
      title: { en: "Cuenca", es: "Cuenca" },
      date: "2025-04-27",
      name: "Copa de España de Enduro",
      place: { en: "Cuenca", es: "Cuenca" },
      results: [{ en: "Lesson learned", es: "Lección aprendida" }],
      text: {
        en: "My first Spanish Cup round. Poor planning, heat and not eating enough left me drained on race day. Not the result I wanted, but it taught me how to prepare a full race weekend, physically and mentally.",
        es: "Mi primera Copa de España. Mala planificación, calor y poca alimentación me pasaron factura el día de carrera. No fue el resultado que buscaba, pero aprendí a preparar bien todo el fin de semana, física y mentalmente."
      },
      story: {
        en: [
          "My second enduro race and my first Spanish Cup round. After Navalosa, my expectations were high.",
          "But the weekend didn't go to plan. We arrived on Saturday and only started practising the stages at noon. Between the heat, the hours on the bike and not eating enough, I ended the day feeling really unwell.",
          "On Sunday I carried that fatigue into the race. I lacked confidence, I was afraid to go fast and I couldn't ride with my usual flow.",
          "Not the result I was looking for, but racing is also this. It taught me to plan the whole weekend, take care of nutrition and, above all, arrive mentally ready to compete. An important lesson for everything that came next."
        ],
        es: [
          "Mi segunda carrera de Enduro y mi primera participación en la Copa de España. Llegaba con las expectativas altas después de Navalosa.",
          "Pero no fue el fin de semana que esperaba. Llegamos a Cuenca el sábado y empezamos a reconocer las especiales a las 12 del mediodía. Entre el calor, las horas sobre la bici y no haber comido lo suficiente, terminé encontrándome bastante mal.",
          "El domingo arrastré el cansancio del día anterior. Me faltaba confianza, tenía miedo de ir rápido y no conseguía pilotar con la soltura que me caracteriza.",
          "No fue el resultado que buscaba, pero esto también es la competición. Aprendí a preparar bien todo el fin de semana, cuidar la alimentación y, sobre todo, llegar con la cabeza preparada para competir. Una lección importante para todo lo que vendría después."
        ]
      }
    },
    {
      // OJO: en el dossier pone 17/10/2026; confirmar la fecha con Diego
      slug: "ojen",
      image: "img/race-ojen.jpg",
      title: { en: "Ojén", es: "Ojén" },
      date: "2026-10-17",
      name: "Copa de España de Enduro",
      place: { en: "Ojén, Málaga", es: "Ojén, Málaga" },
      results: ["P2 U23"],
      text: {
        en: "An overnight storm left mud and slippery rock. Fighting for the U23 lead, I crashed in stage 4, then snapped my chain at the start of stage 5, the 6-minute El Juanar descent. I rode it with no pedalling and lost only ~30 s to the U23 winner, fixed the chain and finished P2.",
        es: "Una tormenta nocturna dejó barro y piedra resbaladiza. Luchando por la cabeza de Sub23 me caí en la TC4 y en la TC5 (la bajada de El Juanar, de unos seis minutos) se me partió la cadena. La completé sin pedalear perdiendo solo unos 30 s con el ganador, reparé y terminé P2."
      },
      story: {
        en: [
          "My third enduro race and another Spanish Cup round. This time we travelled to Ojén (Málaga) on Thursday, which gave us Friday and Saturday to practise every stage calmly.",
          "I felt comfortable from day one. The stages were very different from each other: rocky sections, pine forest and a mix of beach sand and rock. I arrived at Sunday eager to race.",
          "But the weather had other plans. A real storm hit overnight and the race was almost cancelled. At 9 a.m. the rain stopped and we started on muddy, slippery ground. The first stages went really well and I was fighting for the top U23 spots. In stage 4 I had a small crash, but I kept going.",
          "Then came stage 5, the famous six-minute El Juanar descent. Right at the start, on a rock drop, my chain snapped. I had to ride almost the whole descent without pedalling, and even so I lost only about 30 seconds to the U23 winner.",
          "I fixed the chain, gave everything in stages 6 and 7 and finished P2 in U23. Super happy with the result after so many setbacks, and with a weekend I truly enjoyed."
        ],
        es: [
          "Mi tercera carrera de Enduro y una nueva prueba de la Copa de España. Esta vez viajamos hasta Ojén (Málaga) el jueves, lo que nos permitió entrenar y reconocer todas las especiales con tranquilidad.",
          "Desde el primer día me encontré muy cómodo. Las especiales eran muy diferentes entre sí: piedras, pinares y una mezcla de arena de playa y roca. Llegaba al domingo con muchas ganas de competir.",
          "Pero la meteorología tenía otros planes. Durante la noche cayó una auténtica tormenta y llegamos a pensar que se cancelaba la carrera. A las 9 dejó de llover y salimos con barro y piedras que resbalaban muchísimo. Las primeras especiales salieron muy bien y estaba luchando por las primeras posiciones de Sub23. En la TC4 sufrí una pequeña caída, pero seguí.",
          "Llegó la TC5, la famosa bajada de El Juanar, de unos seis minutos. Nada más empezar, en un cortado de piedra, ¡se me partió la cadena! Tuve que hacer prácticamente toda la bajada sin pedalear, y aun así perdí solo unos 30 segundos con el ganador de Sub23.",
          "Reparé la cadena, lo di todo en la TC6 y la TC7 y terminé con una P2 en Sub23. Súper contento después de tantos contratiempos y con un fin de semana que disfruté muchísimo."
        ]
      }
    }
  ],

  launches: [
    {
      slug: "scott-patron-st",
      cover: "img/cover-patron.jpg", image: "img/launch-ardeche.jpg",
      brand: "SCOTT",
      product: "Patron ST",
      country: "FR",
      place: { en: "Ardèche, France", es: "Ardèche, Francia" },
      video: "w3N08ienrvI",
      text: {
        en: "My first international launch: testing the new SCOTT Patron ST and Bosch eMTB ABS, riding with enduro legend Jérôme Clementz.",
        es: "Mi primer viaje internacional: la nueva SCOTT Patron ST y el ABS de Bosch, rodando con la leyenda del Enduro Jérôme Clementz."
      },
      story: {
        en: [
          "My first international test trip took me to Ardèche, France, to discover and ride the new SCOTT Patron ST.",
          "An incredible experience surrounded by industry professionals, enjoying the local trails and discovering new technologies such as Bosch's eMTB ABS.",
          "We also shared rides with Jérôme Clementz, a true enduro legend. This was the trip that opened the door to everything that came after."
        ],
        es: [
          "Mi primer viaje internacional de pruebas me llevó hasta Ardèche, Francia, para conocer y probar la nueva SCOTT Patron ST.",
          "Una experiencia increíble rodeado de grandes profesionales del sector, disfrutando de los senderos de la zona y descubriendo nuevas tecnologías como el ABS de Bosch.",
          "También compartimos rutas con Jérôme Clementz, una auténtica leyenda del Enduro. Un viaje que supuso el comienzo de nuevas experiencias en el mundo del ciclismo."
        ]
      },
      articles: ["https://www.sportlife.es/mountainbike/consejos-de-compra/novedad-scott-patron-900-st-2025_303329_102.html"]
    },
    {
      slug: "focus-sam2",
      cover: "img/cover-sam2.jpg", image: "img/launch-finale.jpg",
      brand: "FOCUS",
      product: "SAM²",
      country: "IT",
      place: { en: "Finale Ligure, Italy", es: "Finale Ligure, Italia" },
      video: "LfbBe4XsL50",
      text: {
        en: "Testing the new FOCUS SAM² on the legendary trails of Finale Ligure, fine-tuning setup like a pro rider until each bike felt right.",
        es: "Probando la nueva FOCUS SAM² en los míticos senderos de Finale, ajustando la puesta a punto como pilotos profesionales."
      },
      story: {
        en: [
          "My second test trip took us to Finale Ligure, Italy, one of Europe's most iconic enduro destinations, to put the new FOCUS SAM² through its paces.",
          "We worked on bike setup like real pro riders, adjusting components and settings until each of us found the ideal behaviour.",
          "Days full of riding on Finale's most legendary trails, on a bike designed to descend fast and tackle the most demanding terrain."
        ],
        es: [
          "Mi segundo viaje de pruebas nos llevó a Finale Ligure (Italia), uno de los destinos más emblemáticos del Enduro europeo, para poner a prueba la nueva FOCUS SAM².",
          "Trabajamos la puesta a punto como auténticos pilotos profesionales, ajustando componentes y configuraciones hasta encontrar el comportamiento ideal para cada uno.",
          "Jornadas de mucho riding por los senderos más míticos de Finale, con una bicicleta diseñada para bajar fuerte y afrontar los terrenos más exigentes."
        ]
      },
      articles: ["https://www.sportlife.es/mountainbike/ebike/focus-renueva-sam2-emtb-versatil-manejable_308265_102.html"]
    },
    {
      slug: "scott-gambler",
      cover: "img/cover-gambler.jpg", image: "img/launch-chatel.jpg", imagePos: "center 30%",
      brand: "SCOTT",
      product: "Gambler",
      country: "FR",
      place: { en: "Châtel, France", es: "Châtel, Francia" },
      video: "gCJHGWIbXhA",
      text: {
        en: "Inside a World Cup team: the new SCOTT Gambler DH bike, with factory mechanics adjusting setup after every run. Riding with the SCOTT DH Factory team and Benoît Coulanges.",
        es: "Dentro de un equipo de Copa del Mundo: la nueva SCOTT Gambler de DH, con mecánicos ajustando la bici tras cada bajada. Rodando con el SCOTT DH Factory y Benoît Coulanges."
      },
      story: {
        en: [
          "Our third trip took us to Châtel, France, to test a very special bike: the new SCOTT Gambler, a true downhill machine.",
          "We saw from the inside how a World Cup factory team works. Mechanics adjusted our bikes after every run, so we could try different setups like professional riders.",
          "We shared those days with the SCOTT DH Factory team and rode alongside Benoît Coulanges, one of the great names in international downhill. Unforgettable days discovering everything behind a race bike."
        ],
        es: [
          "Nuestro tercer viaje nos llevó a Châtel (Francia) para probar una bicicleta muy especial: la nueva SCOTT Gambler, una auténtica máquina de Descenso.",
          "Vivimos desde dentro cómo trabaja un equipo oficial de Copa del Mundo. Los mecánicos ajustaban nuestras bicis después de cada bajada para probar distintas configuraciones como pilotos profesionales.",
          "Compartimos esas jornadas con el SCOTT DH Factory y rodamos junto a Benoît Coulanges, uno de los grandes referentes del Descenso. Unos días inolvidables descubriendo todo lo que hay detrás de una bici de competición."
        ]
      },
      articles: ["https://www.sportlife.es/mountainbike/noticias/nueva-scott-gambler-2026_314905_102.html"]
    },
    {
      slug: "rockshox-new-zealand",
      cover: "img/cover-rockshox.jpg", image: "img/launch-new-zealand.jpg", heroAlign: "center",
      brand: "SRAM · RockShox",
      product: "Maven B1 · ZEB · Vivid",
      country: "NZ",
      place: { en: "Queenstown, New Zealand", es: "Queenstown, Nueva Zelanda" },
      video: "hpoDTtYTmRw",
      text: {
        en: "International SRAM & RockShox launch: several days testing the Maven B1 brakes, the OChain system, the new ZEB fork and the Vivid shock.",
        es: "Presentación internacional de SRAM y RockShox: varios días probando los frenos Maven B1, el sistema OChain, la nueva ZEB y el amortiguador Vivid."
      },
      story: {
        en: [
          "Our fourth trip took us all the way to New Zealand for a very special international SRAM and RockShox launch.",
          "Over several days we tested the new SRAM Maven B1 brakes, the OChain system, the new RockShox ZEB fork and the Vivid shock.",
          "A unique mix of testing, technical learning and many hours riding New Zealand's spectacular trails. It deepened my understanding of how some of the most important MTB components are developed and how they work."
        ],
        es: [
          "Nuestro cuarto viaje nos llevó hasta Nueva Zelanda para vivir una presentación internacional muy especial de SRAM y RockShox.",
          "Durante varios días probamos los nuevos frenos SRAM Maven B1, el sistema OChain, la nueva horquilla RockShox ZEB y el amortiguador Vivid.",
          "Una experiencia única que combinó pruebas, aprendizaje técnico y muchas horas de riding por los espectaculares senderos neozelandeses, y que me permitió conocer más a fondo el desarrollo y funcionamiento de algunos de los productos más destacados del MTB."
        ]
      },
      articles: [
        "https://www.sportlife.es/mountainbike/noticias/novedades-rockshox-2027_325314_102.html",
        "https://www.sportlife.es/mountainbike/noticias/nuevos-frenos-sram-maven-b1-potencia-control_323451_102.html",
        "https://www.sportlife.es/mountainbike/noticias/prueba-sram-ochain_330670_102.html"
      ]
    }
  ],

  // Orden: primero las de montaña (más relevantes), al final las urbanas, como pide el dossier.
  tests: [
    {
      slug: "amflow-pr-carbon-pro", cover: "img/cover-amflow.jpg", name: "Amflow PR Carbon Pro", cat: "emtb", chinese: true, video: "c5GM-TDvGW4",
      article: "https://www.sportlife.es/mountainbike/ebike/amflow-pr-carbon-pro-emtb-momento_331928_102.html",
      text: {
        en: "Avinox M2S motor and an 800 Wh removable battery: next-gen eMTB power and tech.",
        es: "Motor Avinox M2S y batería extraíble de 800 Wh: potencia y tecnología de nueva generación."
      }
    },
    {
      slug: "giant-reign-advanced-e", name: "Giant Reign Advanced E+", cat: "emtb", video: "_ylnj11RkDo",
      text: {
        en: "Super-enduro eMTB: full carbon, 180/170 mm travel and SyncDrive Pro 3 (90 Nm).",
        es: "Super Enduro eléctrica: carbono, 180/170 mm de recorrido y motor SyncDrive Pro 3 de 90 Nm."
      }
    },
    {
      slug: "specialized-stumpjumper-15", name: "Specialized S-Works Stumpjumper 15", cat: "mtb", video: "2JBLVmk_X9o",
      article: "https://www.sportlife.es/mountainbike/noticias/test-specialized-s-works-stumpjumper-15_327913_102.html",
      text: {
        en: "Climbs like an XC bike, descends almost like an enduro: GENIE shock, carbon frame, lots of adjustability.",
        es: "Sube como una XC y baja casi como una Enduro: amortiguador GENIE, carbono y mucho ajuste."
      }
    },
    {
      slug: "orbea-rise-lt", name: "Orbea Rise LT", cat: "emtb", video: "Tdm8bNua8Ow",
      article: "https://www.sportlife.es/mountainbike/noticias/test-orbea-rise-lt-2025_307306_102.html",
      text: {
        en: "Light eMTB with more travel and range, keeping a natural, analog-bike ride feel.",
        es: "eMTB Light con más recorrido y autonomía, sin perder la sensación de MTB convencional."
      }
    },
    {
      slug: "marin-rift-zone", name: "Marin Rift Zone EL XR", cat: "emtb", video: "QtMZxNDNkJ4",
      article: "https://www.sportlife.es/mountainbike/ebike/prueba-marin-rift-zone-xr_320142_102.html",
      text: {
        en: "Playful light eMTB with Bosch Performance Line SX (60 Nm).",
        es: "eMTB Light juguetona con Bosch Performance Line SX de 60 Nm."
      }
    },
    {
      slug: "focus-jam2", name: "Focus JAM²", cat: "emtb", video: "-oZxA6IAfng",
      text: {
        en: "Do-it-all eMTB: 160/150 mm travel and Bosch Performance CX.",
        es: "eMTB para todo: 160/150 mm de recorrido y Bosch Performance CX."
      }
    },
    {
      slug: "fiido-nomads", name: "Fiido Nomads", cat: "urban", chinese: true, video: "ePQ1sZiH370",
      article: "https://www.sportlife.es/mountainbike/ebike/fiido-nomads-ebike-urbana-1399-euros_336164_102.html",
      text: {
        en: "€1,399 urban e-bike, tested for everyday city riding.",
        es: "eBike urbana de 1.399 €, probada en el día a día por ciudad."
      }
    },
    {
      slug: "focus-jarifa2", name: "Focus Jarifa²", cat: "urban", video: "qmKqcmM7tKw",
      text: {
        en: "Versatile, comfortable e-bike built for range and exploring new routes.",
        es: "eBike polivalente y cómoda, pensada para la autonomía y descubrir nuevos caminos."
      }
    },
    {
      slug: "dahon-e-hemingway", name: "Dahon E-Hemingway", cat: "urban", video: "FcD7J8OgtyE",
      text: {
        en: "Compact e-bike for daily commutes and getaways.",
        es: "eBike compacta para el día a día y las escapadas."
      }
    }
  ]
};
