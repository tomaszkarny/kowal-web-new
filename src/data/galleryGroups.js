/**
 * How the gallery of gates, railings and fences is divided.
 *
 * Each list in `rows` is one row of photos on a computer. Three wide photos
 * fill it well, two make it taller. Those named bramy*, balu*, ogrodz* and elo*
 * are only 450 px wide, so they need at least three in a row.
 *
 * Every photo in gallery/gates, balustrades and fences has to be in some group
 * and have a caption in locales/{pl,en}/gallery.json, otherwise the build
 * stops. Photos that are not to be shown lie in assets/images/not-shown.
 */
const GALLERY_GROUPS = {
  gates: [
    {
      id: 'double-leaf',
      rows: [
        ['gate_2', 'gate_9'],
        ['bramy14', 'bramy3', 'bramy4'],
        ['bramy12', 'bramy17', 'bramy5'],
      ],
      pl: {
        name: 'Dwuskrzydłowe',
        title: 'Bramy kute dwuskrzydłowe',
        text: 'Otwierają się w głąb posesji, więc podjazd za bramą musi być wolny. Wykonujemy je w szerokości od 3 do 6 m, na życzenie z napędem.',
        link: {
          to: '/services/custom-gates/#motor',
          label: 'Jaki napęd do bramy dwuskrzydłowej',
        },
      },
      en: {
        name: 'Double-leaf',
        title: 'Double-leaf wrought iron gates',
        text: 'They open into the property, so the driveway behind the gate has to be clear. We make them from 3 to 6 m wide, with a motor on request.',
        link: {
          to: '/services/custom-gates/#motor',
          label: 'Which motor for a double-leaf gate',
        },
      },
    },
    {
      id: 'sliding',
      rows: [
        ['gate_8', 'bramy8', 'bramy18'],
        ['bramy6', 'bramy7', 'bramy1'],
      ],
      pl: {
        name: 'Przesuwne',
        title: 'Bramy kute przesuwne',
        text: 'Skrzydło odjeżdża w bok, wzdłuż ogrodzenia. To dobry wybór, gdy podjazd jest krótki albo idzie pod górę. Takie bramy wykonujemy w szerokości do 8 m.',
        link: {
          to: '/services/custom-gates/#space',
          label: 'Ile miejsca potrzebuje brama przesuwna',
        },
      },
      en: {
        name: 'Sliding',
        title: 'Sliding wrought iron gates',
        text: 'The leaf moves sideways along the fence. A good choice when the driveway is short or goes uphill. We make these gates up to 8 m wide.',
        link: {
          to: '/services/custom-gates/#space',
          label: 'How much space a sliding gate needs',
        },
      },
    },
    {
      id: 'modern',
      rows: [['gate_5', 'gate_6', 'fences_6']],
      pl: {
        name: 'Nowoczesne',
        title: 'Nowoczesne bramy kute',
        text: 'Proste pręty, szerokie ramy i widoczne nity zamiast ozdób. Na zdjęciach brama, furtka i ogrodzenie w jednym wzorze.',
      },
      en: {
        name: 'Modern',
        title: 'Modern wrought iron gates',
        text: 'Straight bars, wide frames and visible rivets in place of ornament. The photos show a gate, a wicket and a fence in one pattern.',
      },
    },
    {
      id: 'floral',
      rows: [
        ['gate_1', 'gate_3', 'gate_4'],
        ['bramy2', 'bramy9', 'bramy13'],
      ],
      pl: {
        name: 'Z motywem roślinnym',
        title: 'Bramy z motywem roślinnym',
        text: 'Trzciny, drzewo, pnącze biegnące wzdłuż ramy. Każde źdźbło i każdy liść kujemy ręcznie, więc wzór można dopasować do ogrodu i domu.',
      },
      en: {
        name: 'Plant motifs',
        title: 'Gates with plant motifs',
        text: 'Reeds, a tree, a vine running along the frame. We forge every blade and every leaf by hand, so the pattern can follow your garden and house.',
      },
    },
    {
      id: 'wickets',
      rows: [
        ['gate_7', 'ogrodz13', 'ogrodz14'],
        ['ogrodz4', 'ogrodz3', 'bramy16'],
      ],
      pl: {
        name: 'Furtki',
        title: 'Furtki kute',
        text: 'Furtkę wykonujemy w tym samym wzorze co brama albo jako osobny akcent przy wejściu. Przejście musi mieć co najmniej 1 m szerokości.',
        link: {
          to: '/services/custom-gates/#dimensions',
          label: 'Wymiary bramy i furtki',
        },
      },
      en: {
        name: 'Wickets',
        title: 'Wrought iron wickets',
        text: 'We make a wicket in the same pattern as the gate or as an accent of its own at the entrance. In Poland the passage must be at least 1 m wide.',
        link: {
          to: '/services/custom-gates/#dimensions',
          label: 'Gate and wicket dimensions',
        },
      },
    },
  ],

  balustrades: [
    {
      id: 'stairs',
      rows: [
        ['interior_balustrades_6', 'interior_balustrades_3'],
        [
          'interior_balustrades_11',
          'interior_balustrades_13',
          'interior_balustrades_12',
        ],
        [
          'interior_balustrades_9',
          'interior_balustrades_2',
          'interior_balustrades_5',
        ],
        ['interior_balustrades_8', 'interior_balustrades_10'],
        ['balu20', 'balu26', 'balu1'],
        ['balu24', 'balu6', 'balu19'],
        ['balu27', 'balu11', 'balu25'],
        ['interior_balustrades_4', 'balu8', 'balu9'],
      ],
      pl: {
        name: 'Schodowe',
        title: 'Balustrady schodowe wewnętrzne',
        text: 'Na schody proste i kręcone, z poręczą ze stali albo z drewna. Wzór może biec przez całą klatkę schodową, aż po galerię na piętrze.',
        link: {
          to: '/services/custom-railings/#measurement',
          label: 'Kiedy mierzyć schody',
        },
      },
      en: {
        name: 'Stairs',
        title: 'Interior stair railings',
        text: 'For straight and winding stairs, with a handrail of steel or wood. The pattern can run through the whole staircase, up to the gallery above.',
        link: {
          to: '/services/custom-railings/#measurement',
          label: 'When to measure the stairs',
        },
      },
    },
    {
      id: 'mezzanines',
      rows: [
        ['interior_balustrades_7', 'interior_balustrades_1'],
        ['balu14', 'balu2', 'balu10'],
      ],
      pl: {
        name: 'Antresole i galerie',
        title: 'Balustrady antresol i galerii',
        text: 'Zabezpieczają krawędź piętra otwartego na salon i widać je z obu stron, z dołu i z góry. Można je przykręcić do podłogi albo do boku belki.',
      },
      en: {
        name: 'Mezzanines',
        title: 'Mezzanine and gallery railings',
        text: 'They secure the edge of a floor open to the living room and are seen from both sides, from below and above. They can be bolted to the floor or to the side of a beam.',
      },
    },
    {
      id: 'balconies',
      rows: [
        ['Balustrades_26', 'Balustrades_15'],
        ['Balustrades_7', 'Balustrades_8', 'Balustrades_11'],
        ['Balustrades_20', 'Balustrades_25'],
        ['Balustrades_31', 'Balustrades_30', 'Balustrades_6'],
        ['Balustrades_23', 'Balustrades_24'],
        ['Balustrades_3', 'Balustrades_5', 'Balustrades_12'],
        ['Balustrades_18', 'Balustrades_27', 'Balustrades_14'],
        ['balu16', 'balu22', 'balu23'],
        ['balu21', 'balu15', 'balu17'],
        ['balu3', 'balu5', 'balu12'],
      ],
      pl: {
        name: 'Balkonowe',
        title: 'Balustrady balkonowe',
        text: 'Proste, zaokrąglone i wybrzuszone, z samych prętów albo z bogatym ornamentem. W domu jednorodzinnym muszą mieć co najmniej 90 cm wysokości, a w bloku 110 cm.',
        link: {
          to: '/services/custom-railings/#fixing',
          label: 'Jak mocuje się balustradę balkonową',
        },
      },
      en: {
        name: 'Balconies',
        title: 'Balcony railings',
        text: 'Straight, curved and bowed, made of plain bars or with rich ornament. In Poland they must be at least 90 cm high in a single-family house and 110 cm in a block of flats.',
        link: {
          to: '/services/custom-railings/#fixing',
          label: 'How a balcony railing is fixed',
        },
      },
    },
    {
      id: 'outdoor',
      rows: [
        ['Balustrades_19', 'Balustrades_10', 'Balustrades_4'],
        ['Balustrades_13', 'Balustrades_21'],
        ['Balustrades_9', 'balu7', 'balu4'],
      ],
      pl: {
        name: 'Zewnętrzne',
        title: 'Balustrady zewnętrzne na schody i tarasy',
        text: 'Przy wejściu do domu, na tarasie i w ogrodzie. Malujemy je proszkowo, a na życzenie najpierw cynkujemy ogniowo, żeby jeszcze lepiej znosiły deszcz i mróz.',
      },
      en: {
        name: 'Outdoor',
        title: 'Outdoor railings for stairs and terraces',
        text: 'At the entrance, on the terrace and in the garden. We powder coat them and, on request, hot-dip galvanise them first, so that they cope even better with rain and frost.',
      },
    },
    {
      id: 'garden',
      rows: [
        ['Balustrades_1', 'Balustrades_22', 'Balustrades_2'],
        ['elo11', 'Balustrades_28'],
      ],
      pl: {
        name: 'W ogrodzie',
        title: 'Altany i mostki ogrodowe',
        text: 'Ten sam motyw może przejść z balustrady na altanę, pergolę albo mostek nad wodą.',
      },
      en: {
        name: 'In the garden',
        title: 'Garden gazebos and bridges',
        text: 'The same motif can pass from a railing to a gazebo, a pergola or a bridge over water.',
      },
    },
  ],

  fences: [
    {
      id: 'classic',
      rows: [
        ['fences_9', 'fences_1'],
        ['fences_4', 'fences_7', 'ogrodz10'],
        ['ogrodz12', 'ogrodz6', 'elo5'],
      ],
      pl: {
        name: 'Klasyczne',
        title: 'Klasyczne ogrodzenia kute z grotami i łukami',
        text: 'Łukowa góra, groty i zwoje między murowanymi lub stalowymi słupkami. Od 1 grudnia 2026 r. ostre groty wolno umieszczać dopiero od wysokości 2,2 m. Na niższym ogrodzeniu ten sam wzór zakończymy kulami, zwojami lub liśćmi.',
        link: {
          to: '/services/custom-fences/#regulations',
          label: 'Wysokość ogrodzenia i przepisy',
        },
      },
      en: {
        name: 'Classic',
        title: 'Classic wrought iron fences with spearheads and arches',
        text: 'An arched top, spearheads and scrolls between masonry or steel posts. In Poland, sharp spearheads have been allowed only from a height of 2.2 m since 1 December 2026. On a lower fence we finish the same pattern with balls, scrolls or leaves.',
        link: {
          to: '/services/custom-fences/#regulations',
          label: 'Fence height and Polish regulations',
        },
      },
    },
    {
      id: 'decorative',
      rows: [
        ['fences_2', 'fences_5'],
        ['ogrodz7', 'ogrodz2', 'ogrodz11'],
      ],
      pl: {
        name: 'Ozdobne',
        title: 'Ogrodzenia z motywem roślinnym i zwojami',
        text: 'Kute pnącza, liście i zwoje powtarzają się w każdym przęśle i prowadzą wzrok do wejścia.',
      },
      en: {
        name: 'Decorative',
        title: 'Fences with plant motifs and scrolls',
        text: 'Forged vines, leaves and scrolls repeat in every panel and lead the eye to the entrance.',
      },
    },
    {
      id: 'modern',
      rows: [['fences_6', 'ogrodz5', 'gate_6']],
      pl: {
        name: 'Nowoczesne',
        title: 'Nowoczesne ogrodzenia kute',
        text: 'Proste pręty i szerokie, nitowane pasy ze śladami młotka. Pasują do domów o prostej bryle.',
      },
      en: {
        name: 'Modern',
        title: 'Modern wrought iron fences',
        text: 'Straight bars and wide riveted bands with hammer marks. They suit houses with simple lines.',
      },
    },
    {
      id: 'sets',
      rows: [
        ['fences_8', 'gate_7', 'bramy6'],
        ['Balustrades_17', 'ogrodz9', 'bramy3'],
      ],
      pl: {
        name: 'Komplety z bramą',
        title: 'Ogrodzenie, furtka i brama w jednym wzorze',
        text: 'Dwa komplety, po jednym w każdym rzędzie. Ten sam motyw powtarza się na przęśle, furtce i bramie.',
        link: {
          to: '/gallery/wrought-iron-gates/',
          label: 'Galeria bram kutych',
        },
      },
      en: {
        name: 'Sets with a gate',
        title: 'A fence, wicket and gate in one pattern',
        text: 'Two sets, one in each row. The same motif returns on the panel, the wicket and the gate.',
        link: {
          to: '/gallery/wrought-iron-gates/',
          label: 'Wrought iron gates gallery',
        },
      },
    },
  ],
}

module.exports = { GALLERY_GROUPS }
