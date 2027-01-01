const REGULATION = 'https://dziennikustaw.gov.pl/DU/2026/1579'

module.exports = {
  pl: {
    title: 'Co ustalić, zanim zamówisz bramę',
    chapters: [
      {
        id: 'dimensions',
        title: 'Wymiary bramy i furtki',
        blocks: [
          'Od 1 grudnia 2026 r. obowiązują nowe warunki techniczne. Dla bramy w ogrodzeniu oznaczają one:',
          {
            facts: [
              {
                title: 'Brama',
                text: 'przejazd szeroki na co najmniej 2,6 m (wcześniej 2,4 m)',
              },
              {
                title: 'Furtka',
                text: 'przejście szerokie na co najmniej 1 m (wcześniej 0,9 m)',
              },
              {
                title: 'Otwieranie',
                text: 'tylko w głąb posesji, nigdy na chodnik',
              },
              {
                title: 'Groty',
                text: 'dopiero od wysokości 2,2 m (wcześniej 1,8 m)',
              },
            ],
          },
          'To wartości minimalne. Jeśli skręcasz na posesję z wąskiej ulicy albo miewasz przyczepę, zaplanuj 3,5–4 m. Na niższej bramie zamiast grotów dobrze wyglądają zwoje, liście lub kule.',
          'Do marca 2028 r. trwa okres przejściowy i przy ogrodzeniu do 2,2 m wysokości można jeszcze stosować dawne wymiary. Przy nowym wjeździe radzimy od razu przyjąć nowe.',
          {
            links: [
              {
                href: REGULATION,
                label: 'Warunki techniczne w Dzienniku Ustaw',
              },
              {
                to: '/services/custom-fences/#regulations',
                label: 'Kiedy ogrodzenie trzeba zgłosić',
              },
            ],
          },
        ],
      },
      {
        id: 'space',
        title: 'Miejsce na bramę przesuwną i dwuskrzydłową',
        blocks: [
          'Skrzydło bramy przesuwnej jest dłuższe niż wjazd. Jego ukryty koniec, czyli przeciwwaga, równoważy ciężar nad przejazdem i ma zwykle 30–40% szerokości wjazdu. Przy wjeździe na 4 m skrzydło mierzy więc około 5,5 m i tyle wolnego miejsca potrzeba obok, wzdłuż ogrodzenia.',
          {
            figures: [
              {
                image: 'gallery/fences/fences_1.JPG',
                alt: 'Koniec bramy przesuwnej z ukośnym wzmocnieniem, widoczny za kutym przęsłem ogrodzenia',
                caption:
                  'Przeciwwaga zamkniętej bramy przesuwnej chowa się za przęsłem ogrodzenia.',
              },
            ],
          },
          'Na podjeździe nie ma szyny, więc bramie nie przeszkadza śnieg ani piasek.',
          'Brama dwuskrzydłowa nie potrzebuje miejsca z boku. Wolny musi być za to podjazd za nią, na długość jednego skrzydła, czyli na połowę szerokości wjazdu. Jeśli podjazd idzie pod górę, skrzydła zaczepią o nawierzchnię i lepsza będzie brama przesuwna.',
        ],
      },
      {
        id: 'driveway',
        title: 'Montaż bramy: jak przygotować wjazd',
        blocks: [
          'O tych czterech rzeczach pomyśl przed ułożeniem kostki. Później trzeba ją rozbierać.',
          {
            facts: [
              {
                title: 'Fundament',
                text: 'Musi sięgać poniżej głębokości przemarzania gruntu: od 0,8 m na zachodzie Polski do 1,4 m na Suwalszczyźnie. Płytszy może podnieść mróz i brama przestanie się domykać.',
              },
              {
                title: 'Słupki',
                text: 'Słupek z cegły musi mieć w środku zbrojony rdzeń. Sam mur nie utrzyma ciężkiego skrzydła.',
              },
              {
                title: 'Kable',
                text: 'Zasilanie 230 V oraz przewody do fotokomórek i domofonu układa się w rurach osłonowych, także pod podjazdem, do drugiego słupka.',
              },
              {
                title: 'Poziom kostki',
                text: 'Podaj nam ostateczny. Między nawierzchnią a skrzydłem zostaje zwykle 5–10 cm prześwitu.',
              },
            ],
          },
        ],
      },
      {
        id: 'motor',
        title: 'Napęd do bramy i bezpieczeństwo',
        blocks: [
          'Do bramy dwuskrzydłowej pasują dwa rodzaje siłowników. Ramionowy mocuje się do słupka od strony posesji, a jego ramię popycha skrzydło. Podziemny chowa się w puszce pod zawiasem i nie zasłania wzoru, ale puszka musi mieć odpływ wody.',
          'Bramę przesuwną porusza silnik ustawiony obok wjazdu, na fundamencie. Jego koło zębate przesuwa listwę przykręconą do skrzydła.',
          'Fotokomórki zatrzymują bramę, gdy ktoś stanie na jej drodze. Każdy napęd można też odblokować i otworzyć bramę ręcznie, gdy zabraknie prądu.',
        ],
      },
      {
        id: 'finish',
        title: 'Malowanie i cynkowanie bramy',
        blocks: [
          'Gotową bramę malujemy proszkowo, a na życzenie najpierw cynkujemy ogniowo. Cynk pokrywa stal także wewnątrz profili i chroni ją nawet tam, gdzie farba się zarysuje.',
          'Cynkowanie najbardziej przydaje się przy ulicy, którą zimą posypuje się solą. Zdecyduj o nim przed kuciem, bo w zamkniętych profilach trzeba wtedy zrobić otwory, przez które wpłynie cynk.',
          'Po malowaniu nie powinno się już spawać ani wiercić, bo w tych miejscach zacznie się rdza. Dlatego napęd, zamek, domofon i skrzynkę na listy ustal z nami przed kuciem.',
          'Kolor najlepiej dobrać do dachu, rynien albo okien. Na życzenie podkreślimy liście i zwoje patyną lub złoceniem.',
        ],
      },
      {
        id: 'care',
        title: 'Konserwacja bramy kutej',
        blocks: [
          'Raz w roku, najlepiej wiosną, umyj bramę wodą z łagodnym środkiem, bo zimą osiada na niej sól z ulicy. Nie używaj szczotek drucianych ani proszków do szorowania, które rysują farbę.',
          'Przy okazji nasmaruj zawiasy, przetrzyj fotokomórki i usuń piasek z profilu, w którym poruszają się rolki bramy przesuwnej. Głębsze rysy zamaluj farbą w tym samym kolorze.',
          'Całą powłokę lakierniczą warto odświeżyć co 5–7 lat.',
        ],
      },
    ],
  },
  en: {
    title: 'What to settle before you order a gate',
    chapters: [
      {
        id: 'dimensions',
        title: 'Gate and wicket dimensions',
        blocks: [
          'New Polish technical conditions have applied since 1 December 2026. For a gate in a fence they mean:',
          {
            facts: [
              {
                title: 'Gate',
                text: 'a clear passage of at least 2.6 m (previously 2.4 m)',
              },
              {
                title: 'Wicket',
                text: 'a clear passage of at least 1 m (previously 0.9 m)',
              },
              {
                title: 'Opening',
                text: 'only into the property, never onto the pavement',
              },
              {
                title: 'Spearheads',
                text: 'only from a height of 2.2 m (previously 1.8 m)',
              },
            ],
          },
          'These are minimums. If you turn in from a narrow street or sometimes tow a trailer, plan for 3.5–4 m. On a lower gate, scrolls, leaves or balls look good in place of spearheads.',
          'Until March 2028 there is a transition period, and for fences up to 2.2 m high the previous dimensions may still be used. For a new entrance we advise going straight to the new ones.',
          'If you are ordering from abroad, send us the local requirements together with the dimensions.',
          {
            links: [
              {
                href: REGULATION,
                label: 'The regulation in the Journal of Laws (in Polish)',
              },
              {
                to: '/services/custom-fences/#regulations',
                label: 'When a fence has to be notified',
              },
            ],
          },
        ],
      },
      {
        id: 'space',
        title: 'Space for a sliding or double-leaf gate',
        blocks: [
          'The leaf of a sliding gate is longer than the entrance. Its hidden end, the counterweight, balances the weight above the driveway and is usually 30–40% of the entrance width. For a 4 m entrance the leaf is therefore about 5.5 m long, and you need that much free space beside it, along the fence.',
          {
            figures: [
              {
                image: 'gallery/fences/fences_1.JPG',
                alt: 'End of a sliding gate with a diagonal brace, seen behind a forged fence panel',
                caption:
                  'The counterweight of a closed sliding gate is hidden behind a fence panel.',
              },
            ],
          },
          'No rail runs across the driveway, so snow and sand do not get in the way.',
          'A double-leaf gate needs no room at the side. Instead, the driveway behind it has to be clear for the length of one leaf, which is half the width of the entrance. If the driveway rises, the leaves catch on the surface and a sliding gate is the better choice.',
        ],
      },
      {
        id: 'driveway',
        title: 'Gate installation: preparing the driveway',
        blocks: [
          'Think about these four things before the paving is laid. Later it has to come up again.',
          {
            facts: [
              {
                title: 'Foundation',
                text: 'It must reach below the frost line: from 0.8 m in western Poland to 1.4 m in the Suwałki region. Frost can lift a shallower one, and then the gate no longer closes properly.',
              },
              {
                title: 'Posts',
                text: 'A brick post needs a reinforced core. Masonry alone will not hold a heavy leaf.',
              },
              {
                title: 'Cables',
                text: 'The 230 V supply and the wiring for photocells and the intercom run in conduits, also under the driveway to the other post.',
              },
              {
                title: 'Paving level',
                text: 'Tell us the final one. The gap between the surface and the leaf is usually 5–10 cm.',
              },
            ],
          },
        ],
      },
      {
        id: 'motor',
        title: 'Gate motor and safety',
        blocks: [
          'Two kinds of operator suit a double-leaf gate. An arm operator is fixed to the post on the inside, and its arm pushes the leaf. An underground one sits in a box below the hinge and leaves the pattern uncovered, but the box needs a drain.',
          'A sliding gate is moved by a motor that stands beside the entrance on a foundation. Its gear wheel drives a toothed rack fixed to the leaf.',
          'Photocells stop the gate when someone stands in its way. Every motor can also be released, so you can open the gate by hand during a power cut.',
        ],
      },
      {
        id: 'finish',
        title: 'Painting and galvanising the gate',
        blocks: [
          'We powder coat the finished gate and, on request, hot-dip galvanise it first. Zinc also covers the steel inside hollow sections and protects it even where the paint gets scratched.',
          'Galvanising is most useful next to a street that is salted in winter. Decide on it before forging begins, because closed sections then need holes for the zinc to flow through.',
          'There should be no welding or drilling after painting, because rust would start in those places. So settle the motor, lock, intercom and letterbox with us before forging begins.',
          'It is best to match the colour to the roof, gutters or windows. On request we pick out leaves and scrolls with patina or gilding.',
        ],
      },
      {
        id: 'care',
        title: 'Looking after a wrought iron gate',
        blocks: [
          'Once a year, ideally in spring, wash the gate with water and a mild cleaner, because road salt settles on it in winter. Avoid wire brushes and scouring powders, which scratch the paint.',
          'While you are at it, grease the hinges, wipe the photocells and clear sand from the profile in which the rollers of a sliding gate run. Touch up deeper scratches with paint of the same colour.',
          'The whole coat of paint is worth refreshing every 5–7 years.',
        ],
      },
    ],
  },
}
