const REGULATION = 'https://dziennikustaw.gov.pl/DU/2026/1579'
const BUILDING_LAW = 'https://eli.gov.pl/eli/DU/1994/414/ogl'

module.exports = {
  pl: {
    title: 'Co ustalić, zanim zamówisz ogrodzenie',
    chapters: [
      {
        id: 'regulations',
        title: 'Wysokość ogrodzenia i przepisy',
        blocks: [
          {
            facts: [
              {
                title: 'Do 2,2 m',
                text: 'nie potrzebujesz pozwolenia ani zgłoszenia',
              },
              {
                title: 'Powyżej 2,2 m',
                text: 'budowę trzeba zgłosić przed rozpoczęciem prac',
              },
              {
                title: 'Groty',
                text: 'wolno je umieszczać dopiero od wysokości 2,2 m, a do końca listopada 2026 r. było to 1,8 m',
              },
              {
                title: 'Zabytek',
                text: 'przy budynku z rejestru zabytków potrzebne jest pozwolenie na budowę, a na terenie z rejestru zgłoszenie, do tego zawsze zgoda konserwatora zabytków',
              },
            ],
          },
          'Ogrodzenie domu ma zwykle 1,5–1,8 m, czyli za mało na ostre groty. Ten sam wzór możemy zakończyć kulami, zwojami lub liśćmi albo zamknąć od góry poprzeczką.',
          'Do marca 2028 r. trwa okres przejściowy i przy ogrodzeniach do 2,2 m można jeszcze stosować poprzednie warunki techniczne.',
          'Sprawdź też w urzędzie gminy plan miejscowy i uchwałę krajobrazową. Mogą określać wysokość, kolor lub materiał ogrodzenia.',
          {
            links: [
              {
                href: REGULATION,
                label: 'Warunki techniczne w Dzienniku Ustaw',
              },
              { href: BUILDING_LAW, label: 'Prawo budowlane' },
            ],
          },
        ],
      },
      {
        id: 'posts',
        title: 'Słupki i podmurówka',
        blocks: [
          'Przęsła mocuje się do słupków stalowych albo murowanych. Stalowe są smukłe i zajmują mało miejsca. Murowane pasują do domu z cegły lub klinkieru, ale te, na których wisi brama, muszą mieć w środku zbrojony rdzeń.',
          {
            figures: [
              {
                image: 'gallery/fences/fences_4.JPG',
                alt: 'Łukowe przęsło ogrodzenia między stalowymi słupkami na niskiej, jasnej podmurówce',
                caption: 'Słupki stalowe na podmurówce.',
              },
              {
                image: 'gallery/fences/fences_7.JPG',
                alt: 'Przęsła z grotami między murowanymi słupkami z brązowej cegły, przed żółtym domem',
                caption: 'Słupki murowane, a między nimi stalowy.',
              },
            ],
          },
          'Podmurówka nie jest konieczna. Chroni jednak dół przęseł przed wilgocią i błotem, a na nierównym gruncie daje prostą linię.',
          'Fundament musi sięgać poniżej głębokości przemarzania gruntu: od 0,8 m na zachodzie Polski do 1,4 m na Suwalszczyźnie. Płytszy może podnieść mróz i słupki się przechylą.',
          'Rozstaw słupków ustal razem z wzorem. Przy 2–2,5 m motyw zwykle mieści się w całości i równo powtarza w każdym przęśle.',
        ],
      },
      {
        id: 'slope',
        title: 'Ogrodzenie na spadku terenu',
        blocks: [
          'Na pochyłej działce przęsła mogą schodzić schodkami albo biec równolegle do gruntu.',
          {
            figures: [
              {
                drawing: 'stepped',
                alt: 'Rysunek: trzy prostokątne przęsła na zboczu, każde wyżej od poprzedniego',
                caption: 'Schodkami: przęsła są prostokątne.',
              },
              {
                drawing: 'parallel',
                alt: 'Rysunek: trzy przęsła na zboczu z poprzeczkami równoległymi do gruntu',
                caption: 'Równolegle do gruntu: pręty stoją w pionie.',
              },
            ],
          },
          'Schodki pasują do wzorów z łukiem lub medalionem, bo nie zniekształcają motywu. Układ równoległy nie zostawia szczelin przy ziemi i najlepiej wygląda przy prostych prętach.',
          'Do wyceny przyda się różnica poziomów między początkiem i końcem ogrodzenia. Wystarczy też zdjęcie działki zrobione z boku.',
        ],
      },
      {
        id: 'set',
        title: 'Brama i furtka w tym samym wzorze',
        blocks: [
          'Najlepiej zamówić wszystko razem. Ten sam rytm prętów przechodzi wtedy przez przęsła, furtkę i bramę, a kolor jest wszędzie taki sam.',
          'Przejazd przez bramę musi mieć co najmniej 2,6 m szerokości, a przejście przez furtkę 1 m. Zaplanuj też miejsce na skrzynkę na listy, domofon i numer domu.',
          {
            links: [
              {
                to: '/services/custom-gates/',
                label: 'Bramy kute na zamówienie',
              },
              {
                to: '/gallery/wrought-iron-fences/#sets',
                label: 'Zdjęcia kompletów w jednym wzorze',
              },
            ],
          },
        ],
      },
      {
        id: 'finish',
        title: 'Malowanie i cynkowanie ogrodzenia',
        blocks: [
          'Gotowe przęsła malujemy proszkowo, a na życzenie najpierw cynkujemy ogniowo. W kąpieli cynk dociera do wnętrza profili i w szczeliny między ozdobami, gdzie trudno dostać się z farbą.',
          'Po malowaniu nie powinno się już spawać ani wiercić. Otwory na skrzynkę, domofon czy tabliczkę z numerem trzeba więc przewidzieć w projekcie.',
          'Kolor najlepiej dobrać do dachu, rynien albo okien.',
        ],
      },
      {
        id: 'care',
        title: 'Konserwacja ogrodzenia',
        blocks: [
          'Wiosną spłucz przęsła wodą, zwłaszcza od strony ulicy, bo zimą osiada na nich sól. Usuń też liście z podmurówki, które trzymają wilgoć przy dolnej poprzeczce.',
          'Pnącza lepiej prowadzić po osobnej kratce. Pędy owijają się wokół prętów i trudno je potem usunąć bez zarysowania farby.',
          'Głębsze rysy zamaluj farbą w tym samym kolorze.',
        ],
      },
    ],
  },
  en: {
    title: 'What to settle before you order a fence',
    chapters: [
      {
        id: 'regulations',
        title: 'Fence height and Polish regulations',
        blocks: [
          {
            facts: [
              {
                title: 'Up to 2.2 m',
                text: 'no permit and no notification needed',
              },
              {
                title: 'Above 2.2 m',
                text: 'the authorities must be notified before work starts',
              },
              {
                title: 'Spearheads',
                text: 'allowed only from a height of 2.2 m; until the end of November 2026 it was 1.8 m',
              },
              {
                title: 'Listed sites',
                text: 'next to a listed building you need a building permit, and in a listed area a notification, always with the consent of the heritage conservator',
              },
            ],
          },
          'The fence of a house is usually 1.5–1.8 m high, which is too low for sharp spearheads. We can finish the same pattern with balls, scrolls or leaves, or close it with a top rail.',
          'Until March 2028 there is a transition period, and for fences up to 2.2 m the previous technical conditions may still be used.',
          'Also ask the local council about the zoning plan and the landscape resolution. They may set the height, colour or material of a fence.',
          {
            links: [
              {
                href: REGULATION,
                label: 'The regulation in the Journal of Laws (in Polish)',
              },
              { href: BUILDING_LAW, label: 'Building Law (in Polish)' },
            ],
          },
        ],
      },
      {
        id: 'posts',
        title: 'Posts and the base wall',
        blocks: [
          'Fence panels are fixed to steel or masonry posts. Steel ones are slim and take up little space. Masonry suits a brick or clinker house, but posts that carry a gate need a reinforced core.',
          {
            figures: [
              {
                image: 'gallery/fences/fences_4.JPG',
                alt: 'Arched fence panel between steel posts on a low, light base wall',
                caption: 'Steel posts on a base wall.',
              },
              {
                image: 'gallery/fences/fences_7.JPG',
                alt: 'Panels with spearheads between brown brick posts in front of a yellow house',
                caption: 'Masonry posts with a steel one in between.',
              },
            ],
          },
          'A base wall is not essential. It does protect the bottom of the panels from damp and mud, and gives a straight line on uneven ground.',
          'The foundation must reach below the frost line: from 0.8 m in western Poland to 1.4 m in the Suwałki region. Frost can lift a shallower one, and then the posts start to lean.',
          'Decide on the post spacing together with the pattern. At 2–2.5 m the motif usually fits in one piece and repeats evenly in every panel.',
        ],
      },
      {
        id: 'slope',
        title: 'A fence on a slope',
        blocks: [
          'On sloping ground the panels can go down in steps or run parallel to the ground.',
          {
            figures: [
              {
                drawing: 'stepped',
                alt: 'Drawing: three rectangular panels on a slope, each higher than the one before',
                caption: 'In steps: the panels stay rectangular.',
              },
              {
                drawing: 'parallel',
                alt: 'Drawing: three panels on a slope with rails parallel to the ground',
                caption: 'Parallel to the ground: the bars stay vertical.',
              },
            ],
          },
          'Steps suit patterns with an arch or a medallion, because they do not distort the motif. Parallel panels leave no gaps at the ground and look best with plain bars.',
          'For a quote it helps to know the difference in level between the start and the end of the fence. A photo of the plot taken from the side is also enough.',
        ],
      },
      {
        id: 'set',
        title: 'A gate and wicket in the same pattern',
        blocks: [
          'It is best to order everything together. The same rhythm of bars then runs through the panels, the wicket and the gate, and the colour is the same everywhere.',
          'In Poland the passage through the gate must be at least 2.6 m wide, and through the wicket 1 m. Also plan room for a letterbox, an intercom and the house number.',
          {
            links: [
              {
                to: '/services/custom-gates/',
                label: 'Custom wrought iron gates',
              },
              {
                to: '/gallery/wrought-iron-fences/#sets',
                label: 'Photos of matching sets',
              },
            ],
          },
        ],
      },
      {
        id: 'finish',
        title: 'Painting and galvanising the fence',
        blocks: [
          'We powder coat the finished panels and, on request, hot-dip galvanise them first. In the bath, zinc reaches the inside of hollow sections and the gaps between ornaments, where paint is hard to apply.',
          'There should be no welding or drilling after painting. Holes for a letterbox, intercom or number plate therefore have to be part of the design.',
          'It is best to match the colour to the roof, gutters or windows.',
        ],
      },
      {
        id: 'care',
        title: 'Looking after the fence',
        blocks: [
          'In spring, rinse the panels with water, especially on the street side, because salt settles on them in winter. Clear leaves from the base wall too, as they keep the bottom rail damp.',
          'Climbing plants are better off on a separate trellis. Their shoots wind around the bars and are hard to remove later without scratching the paint.',
          'Touch up deeper scratches with paint of the same colour.',
        ],
      },
    ],
  },
}
