import type { AppLanguage, FeaturedSpeciesItem } from "../types/species";

export const HERO_RAINFOREST_IMAGE = "/src/assets/images/hero_philippine_rainforest_1796560785229.jpg";

export const FEATURED_SPECIES_BY_LANG: Record<AppLanguage, FeaturedSpeciesItem[]> = {
  en: [
    {
      id: "philippine-eagle",
      imageUrl: "/src/assets/images/sample_philippine_eagle_1796560789161.jpg",
      imageAlt: "Philippine Eagle perched on a mossy rainforest branch",
      summary: "The national bird of the Philippines, recognized by its shaggy crown of feathers.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Philippine Eagle",
        localNames: ["Haribon", "Agila ng Pilipinas", "Banog"],
        scientificName: "Pithecophaga jefferyi",
        category: "Bird",
        matchClarity: "Clear match",
        philippinePresence: "Endemic to the Philippines",
        philippinePresenceNote:
          "Lives naturally only in the forests of the Philippines and nowhere else on Earth.",
        conservationStatus: "Critically Endangered",
        conservationPlainNote:
          "Very few remain in the wild, mainly because old-growth forests have grown smaller over time.",
        whereInPhilippines: [
          "Mindanao mountain rainforests (including Mount Apo and Bukidnon)",
          "Eastern Luzon (Sierra Madre mountain range)",
          "Samar and Leyte forest interiors",
        ],
        howToRecognize: [
          "A distinctive crest of long, shaggy cream-and-brown feathers around its head",
          "Pale blue-gray eyes and a tall, narrow dark gray curved beak",
          "Bright white chest and underparts paired with rich dark brown wings",
          "Very large size, standing nearly a meter tall when perched",
        ],
        shortStory:
          "Known locally as Haribon—short for 'Haring Ibon' or King of Birds—the Philippine Eagle is one of the largest and rarest forest eagles in the world. Pairs stay together for life and raise just one chick every two years high in giant rainforest trees. Protecting their home also safeguards clean watersheds for millions of Filipinos.",
        stewardshipTips: [
          "Support community forest conservation and tree-planting efforts in Mindanao, Luzon, Samar, and Leyte.",
          "If visiting sanctuaries such as the Philippine Eagle Center in Davao, speak softly and avoid flash photography.",
          "Learn and share stories about native forest wildlife with friends and younger learners.",
        ],
        didYouKnow:
          "The Philippine Eagle's wingspan can stretch over 2 meters (nearly 7 feet) wide, yet its wings are rounded so it can weave smoothly between thick rainforest branches.",
      },
    },
    {
      id: "waling-waling",
      imageUrl: "/src/assets/images/sample_waling_waling_1796560785940.jpg",
      imageAlt: "Waling-waling orchid with rose-pink and maroon-spotted petals",
      summary: "Prized as the Queen of Philippine Flowers, native to humid Mindanao treetops.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Waling-waling Orchid",
        localNames: ["Waling-waling", "Sander's Vanda"],
        scientificName: "Vanda sanderiana",
        category: "Orchid",
        matchClarity: "Clear match",
        philippinePresence: "Endemic to the Philippines",
        philippinePresenceNote:
          "Originates exclusively from the warm, misty forests of Mindanao in the southern Philippines.",
        conservationStatus: "Endangered",
        conservationPlainNote:
          "Rare in the wild today due to forest loss and over-collection, though responsibly grown in nurseries.",
        whereInPhilippines: [
          "Davao, Cotabato, and Zamboanga rainforests in Mindanao",
          "Slopes around Mount Apo on tall tree trunks",
          "Botanical gardens and licensed orchid nurseries across the country",
        ],
        howToRecognize: [
          "Large flat blooms with soft rose-pink upper petals",
          "Lower petals richly patterned with golden-brown and maroon spots",
          "Thick, curved strap-shaped green leaves arranged neatly in two rows",
          "Grows perched on tree bark rather than in garden soil",
        ],
        shortStory:
          "Celebrated as the Queen of Philippine Flowers, the Waling-waling has inspired generations of Filipino growers, artists, and nature lovers. In the wild, it clings gently to tall rainforest trees, drinking moisture directly from morning mist and rain without harming the host tree.",
        stewardshipTips: [
          "Never buy or collect wild-harvested orchids from forest areas; choose nursery-propagated plants instead.",
          "If growing one at home, give it bright filtered shade, warm airflow, and regular morning misting.",
        ],
        didYouKnow:
          "Waling-waling blooms can stay fresh on the stem for four to six weeks, and this single Philippine orchid helped create many famous hybrid orchids around the world.",
      },
    },
    {
      id: "philippine-tarsier",
      imageUrl: "/src/assets/images/sample_tarsier_1796560786251.jpg",
      imageAlt: "Tiny Philippine Tarsier clinging gently to a green forest branch",
      summary: "One of the world's smallest primates, active at night in Visayan and Mindanao forests.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Philippine Tarsier",
        localNames: ["Mawmag", "Mamag", "Mago"],
        scientificName: "Carlito syrichta",
        category: "Mammal",
        matchClarity: "Clear match",
        philippinePresence: "Endemic to the Philippines",
        philippinePresenceNote:
          "Found naturally only on several islands in the southern and central Philippines.",
        conservationStatus: "Near Threatened",
        conservationPlainNote:
          "Sensitive to noise, bright light, and forest disturbance, so peaceful protected forests are vital for its survival.",
        whereInPhilippines: [
          "Bohol (including Corella sanctuaries)",
          "Samar and Leyte secondary forests",
          "Parts of Mindanao such as Surigao and Davao",
        ],
        howToRecognize: [
          "Smaller than an adult human hand, with soft gray-brown fur",
          "Enormous amber-brown eyes suited for seeing in the dark",
          "Long, slender fingers and toes with rounded pads for gripping vertical stems",
          "A long, thin tail that helps keep its balance while resting",
        ],
        shortStory:
          "The Philippine Tarsier sleeps quietly among dense twigs during the day and wakes at dusk to hunt crickets, beetles, and small insects. Because its eyes are fixed in place, it can turn its head almost 180 degrees—just like an owl—to listen and watch all around.",
        stewardshipTips: [
          "Keep voices whisper-quiet when visiting sanctuaries and never touch or wake a resting tarsier.",
          "Always turn off camera flash—bright light can hurt their sensitive night-adapted eyes.",
        ],
        didYouKnow:
          "Despite fitting comfortably in the palm of a hand, a Philippine Tarsier can leap up to 5 meters from branch to branch in a single bound.",
      },
    },
    {
      id: "sampaguita",
      imageUrl: "/src/assets/images/sample_sampaguita_1796560787691.jpg",
      imageAlt: "Fresh white Sampaguita blossoms with dewy green leaves",
      summary: "The fragrant white national flower of the Philippines, woven into garlands of welcome.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Sampaguita",
        localNames: ["Sampaguita", "Kampupot", "Malulok"],
        scientificName: "Jasminum sambac",
        category: "Flowering Plant",
        matchClarity: "Clear match",
        philippinePresence: "Cultivated or Introduced in the Philippines",
        philippinePresenceNote:
          "Long cherished and grown across Philippine homes and farms since early trade eras, and honored as the national flower.",
        conservationStatus: "Common & Thriving",
        conservationPlainNote:
          "Widely grown in home gardens, schoolyards, and flower farms throughout the archipelago.",
        whereInPhilippines: [
          "Home gardens and town plazas nationwide",
          "Commercial flower farms in Laguna, Bulacan, and Pampanga",
          "Sunny coastal and lowland yards across Luzon, Visayas, and Mindanao",
        ],
        howToRecognize: [
          "Small, pure-white star-shaped or layered blossoms with a sweet evening scent",
          "Glossy, oval dark green leaves growing in pairs along woody stems",
          "Flowers open freshly in the evening and morning, fading softly by afternoon",
        ],
        shortStory:
          "Chosen as the national flower of the Philippines in 1934, Sampaguita symbolizes purity, kindness, and warm Filipino hospitality. Strung by hand into fragrant garlands, its blossoms greet guests at graduations, celebrations, and family gatherings across the country.",
        stewardshipTips: [
          "Plant Sampaguita in a sunny spot with loose, well-drained soil to invite bees and butterflies.",
          "Light pruning after flowering keeps the shrub healthy and encourages fresh blooms.",
        ],
        didYouKnow:
          "The name 'Sampaguita' is closely linked to the traditional Filipino phrase 'Sumpa kita,' meaning 'I pledge to you.'",
      },
    },
    {
      id: "banaba",
      imageUrl: "/src/assets/images/sample_banaba_tree_1796560788051.jpg",
      imageAlt: "Purple crinkled Banaba flowers blooming on a green tropical branch",
      summary: "A beloved native flowering tree known for ruffled violet blossoms and shady streets.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Banaba Tree",
        localNames: ["Banaba", "Mitla", "Bugaron"],
        scientificName: "Lagerstroemia speciosa",
        category: "Tree",
        matchClarity: "Clear match",
        philippinePresence: "Native to the Philippines",
        philippinePresenceNote:
          "Grows naturally across the Philippines and neighboring tropical Asian countries, and is widely planted for shade.",
        conservationStatus: "Common & Thriving",
        conservationPlainNote:
          "Healthy populations thrive in parks, roadsides, riversides, and secondary forests.",
        whereInPhilippines: [
          "Parks, school campuses, and tree-lined avenues across Metro Manila and provinces",
          "Riverbanks and lowland forests throughout Luzon, Visayas, and Mindanao",
        ],
        howToRecognize: [
          "Clusters of ruffled purple, lavender, or rose-pink flowers with bright yellow centers",
          "Long, smooth oval green leaves that sometimes turn warm red before falling",
          "Round wooden seed pods that stay on the branches after blooming",
        ],
        shortStory:
          "Every summer, Banaba trees burst into vibrant lavender plumes that brighten Philippine streets and countrysides. Beyond giving generous cool shade, Banaba leaves have been traditionally steeped as a mild herbal tea in Filipino households for generations.",
        stewardshipTips: [
          "Choose native trees like Banaba when planting in neighborhood parks and schoolyards—they support local pollinators and handle tropical rain well.",
          "Always check with a trusted local guide or health professional before using any wild plant leaves as tea.",
        ],
        didYouKnow:
          "The delicate petals of Banaba flowers look crinkled like fine crepe paper, which is why related trees are sometimes called 'crape myrtles.'",
      },
    },
  ],

  fil: [
    {
      id: "philippine-eagle",
      imageUrl: "/src/assets/images/sample_philippine_eagle_1796560789161.jpg",
      imageAlt: "Philippine Eagle na nakadapo sa malumot na sanga sa kagubatan",
      summary: "Ang pambansang ibon ng Pilipinas, kilala sa kakaibang korona ng mga balahibo.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Agila ng Pilipinas (Philippine Eagle)",
        localNames: ["Haribon", "Agila ng Pilipinas", "Banog"],
        scientificName: "Pithecophaga jefferyi",
        category: "Ibon",
        matchClarity: "Malinaw na tugma",
        philippinePresence: "Endemic to the Philippines",
        philippinePresenceNote:
          "Likas na nabubuhay lamang sa mga kagubatan ng Pilipinas at wala saanmang ibang panig ng mundo.",
        conservationStatus: "Nanganganib nang Lubha (Critically Endangered)",
        conservationPlainNote:
          "Kakaunti na lamang ang natitira sa kalikasan dahil sa pagliit ng matatandang kagubatan.",
        whereInPhilippines: [
          "Kabundukan ng Mindanao (kabilang ang Bundok Apo at Bukidnon)",
          "Silangang Luzon (kabundukan ng Sierra Madre)",
          "Mga kagubatan sa Samar at Leyte",
        ],
        howToRecognize: [
          "May mahahaba at nakatayong balahibong kulay krema at kayumanggi sa ulo",
          "Maputlang asul-abuhing mga mata at matangkad, makitid na tuka",
          "Puting dibdib at tiyan na may madilim na kayumangging pakpak",
          "Napakalaki—halos isang metro ang taas kapag nakadapo",
        ],
        shortStory:
          "Kilala bilang Haribon—mula sa 'Haring Ibon'—ito ang isa sa pinakamalaki at pinakapambihirang agila sa mundo. Nanatiling magkapares ang mga ito habambuhay at nagpapalaki ng isang inakay kada dalawang taon sa matataas na puno. Ang pagprotekta sa kanila ay nag-aalaga rin sa mga pinagkukunan ng malinis na tubig.",
        stewardshipTips: [
          "Suportahan ang pangangalaga ng kagubatan at pagtatanim ng katutubong puno sa Mindanao, Luzon, Samar, at Leyte.",
          "Kung bibisita sa Philippine Eagle Center sa Davao, magsalita nang mahina at iwasan ang paggamit ng flash sa kamera.",
          "Magbahagi ng kaalaman tungkol sa katutubong buhay-ilang sa pamilya at mga kabataan.",
        ],
        didYouKnow:
          "Umaabot nang mahigit 2 metro ang lapad ng pakpak ng Agila ng Pilipinas, ngunit bilugan ito upang madaling makalusot sa pagitan ng makakapal na sanga.",
      },
    },
    {
      id: "waling-waling",
      imageUrl: "/src/assets/images/sample_waling_waling_1796560785940.jpg",
      imageAlt: "Orkidyas na Waling-waling na may rosas at batik-batik na talulot",
      summary: "Tinaguriang Reyna ng mga Bulaklak sa Pilipinas mula sa kagubatan ng Mindanao.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Waling-waling",
        localNames: ["Waling-waling", "Sander's Vanda"],
        scientificName: "Vanda sanderiana",
        category: "Orkidyas",
        matchClarity: "Malinaw na tugma",
        philippinePresence: "Endemic to the Philippines",
        philippinePresenceNote:
          "Nagmula lamang sa mainit at mahamog na kagubatan ng Mindanao sa timog Pilipinas.",
        conservationStatus: "Nanganganib (Endangered)",
        conservationPlainNote:
          "Pambihira na sa ilang dahil sa pagkawala ng kagubatan, ngunit matagumpay nang inaalagaan sa mga nursery.",
        whereInPhilippines: [
          "Kagubatan ng Davao, Cotabato, at Zamboanga sa Mindanao",
          "Mga dalisdis sa paligid ng Bundok Apo sa matataas na puno",
          "Mga harding botanikal at lisensyadong orchidarium sa bansa",
        ],
        howToRecognize: [
          "Malalaki at lapad na bulaklak na may malambot na kulay rosas sa itaas",
          "May mga batik na kulay ginto-kayumanggi at granate sa ibabang bahagi",
          "Makakapal at pahabang berdeng dahon na nakaayos sa dalawang hanay",
          "Kumakapit sa balat ng puno sa halip na tumubo sa lupa",
        ],
        shortStory:
          "Tinaguriang Reyna ng mga Bulaklak sa Pilipinas, ang Waling-waling ay inspirasyon ng maraming hardinero at alagad ng sining. Sa kagubatan, marahan itong kumakapit sa mga puno upang uminom ng hamog at ulan nang hindi nakakasira sa punong kinakapitan.",
        stewardshipTips: [
          "Huwag bumili o kumuha ng mga orkidyas na pinitas mula sa kagubatan; pumili ng galing sa lisensyadong nursery.",
          "Kung nag-aalaga sa bahay, bigyan ito ng nasasalang sikat ng araw, maayos na hangin, at regular na pag-ambon ng tubig.",
        ],
        didYouKnow:
          "Tumatagal nang apat hanggang anim na linggo ang sariwang pamumulaklak ng Waling-waling, at ginamit ito upang makalikha ng maraming sikat na orkidyas sa buong mundo.",
      },
    },
    {
      id: "philippine-tarsier",
      imageUrl: "/src/assets/images/sample_tarsier_1796560786251.jpg",
      imageAlt: "Maliit na Tarsier ng Pilipinas na nakakapit sa berdeng sanga",
      summary: "Isa sa pinakamaliliit na primado sa mundo na aktibo sa gabi sa Visayas at Mindanao.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Tarsier ng Pilipinas",
        localNames: ["Mawmag", "Mamag", "Mago"],
        scientificName: "Carlito syrichta",
        category: "Mamal",
        matchClarity: "Malinaw na tugma",
        philippinePresence: "Endemic to the Philippines",
        philippinePresenceNote:
          "Likas na matatagpuan lamang sa ilang mga isla sa gitna at timog ng Pilipinas.",
        conservationStatus: "Malapit nang Manganib (Near Threatened)",
        conservationPlainNote:
          "Sensitibo sa ingay at maliwanag na ilaw kaya napakahalaga ng tahimik at protektadong kagubatan.",
        whereInPhilippines: [
          "Bohol (kabilang ang mga santwaryo sa Corella)",
          "Mga kagubatan sa Samar at Leyte",
          "Mga bahagi ng Mindanao tulad ng Surigao at Davao",
        ],
        howToRecognize: [
          "Mas maliit pa sa palad ng tao, may malambot na kulay abo-kayumangging balahibo",
          "Napakalalaking bilog na matang kulay amber para sa pagtingin sa dilim",
          "Mahahaba at payat na daliring may bilugang dulo para sa pagkapit sa sanga",
          "Mahabang payat na buntot na tumutulong sa pagbabalanse",
        ],
        shortStory:
          "Tahimik na natutulog ang Tarsier sa mga sanga sa araw at gumigising pagsapit ng dapithapon upang manghuli ng kuliglig at maliliit na insekto. Dahil hindi gumagalaw ang mga mata nito sa loob ng bungo, naipapaikot nito ang ulo nang halos 180 digri tulad ng kuwago.",
        stewardshipTips: [
          "Magsalita nang pabulong sa mga santwaryo at huwag hawakan o gisingin ang natutulog na tarsier.",
          "Patayin palagi ang flash ng kamera dahil nakakasakit ito sa sensitibo nilang mga mata.",
        ],
        didYouKnow:
          "Kahit kasya sa palad ng kamay, kayang tumalon ng Tarsier nang hanggang 5 metro mula sa isang sanga patungo sa kabila sa isang iglap.",
      },
    },
    {
      id: "sampaguita",
      imageUrl: "/src/assets/images/sample_sampaguita_1796560787691.jpg",
      imageAlt: "Mga puting bulaklak ng Sampaguita na may hamog at berdeng dahon",
      summary: "Ang mabangong puting pambansang bulaklak ng Pilipinas na ginagawang kuwintas.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Sampaguita",
        localNames: ["Sampaguita", "Kampupot", "Malulok"],
        scientificName: "Jasminum sambac",
        category: "Halamang Namumulaklak",
        matchClarity: "Malinaw na tugma",
        philippinePresence: "Cultivated or Introduced in the Philippines",
        philippinePresenceNote:
          "Matagal nang pinahahalagahan at itinatanim sa mga tahanan at bukirin sa Pilipinas bilang pambansang bulaklak.",
        conservationStatus: "Karaniwan at Masagana",
        conservationPlainNote:
          "Laganap na itinatanim sa mga hardin, paaralan, at taniman ng bulaklak sa buong bansa.",
        whereInPhilippines: [
          "Mga hardin ng tahanan at liwasan sa buong bansa",
          "Mga taniman ng bulaklak sa Laguna, Bulacan, at Pampanga",
          "Maaraw na bakuran sa Luzon, Visayas, at Mindanao",
        ],
        howToRecognize: [
          "Maliliit at dalisay na puting bulaklak na may matamis na halimuyak sa gabi",
          "Makikintab at hugis-itlog na madilim na berdeng dahon na magkapares sa tangkay",
          "Bumubuka ang mga bulaklak pagsapit ng gabi at umaga",
        ],
        shortStory:
          "Pinili bilang pambansang bulaklak noong 1934, sumasagisag ang Sampaguita sa kalinisan, kabaitan, at mainit na pagtanggap ng mga Pilipino. Tinutuhog ito upang gawing mabangong kuwintas para sa mga bisita, pagtatapos sa paaralan, at pagdiriwang.",
        stewardshipTips: [
          "Itanim ang Sampaguita sa maaraw na lugar na may buhaghag na lupa upang makaakit ng mga bubuyog at paruparo.",
          "Ang banayad na pagpuputol pagkatapos mamulaklak ay nagpapalago ng mga bagong usbong.",
        ],
        didYouKnow:
          "Ang pangalang 'Sampaguita' ay iniuugnay sa tradisyonal na pariralang 'Sumpa kita,' na nangangahulugang 'Pinangangako ko sa iyo.'",
      },
    },
    {
      id: "banaba",
      imageUrl: "/src/assets/images/sample_banaba_tree_1796560788051.jpg",
      imageAlt: "Mga kulay-lilang bulaklak ng Banaba sa berdeng sanga",
      summary: "Katutubong punong namumulaklak na kilala sa mga lilang bulaklak at malamig na lilim.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Punong Banaba",
        localNames: ["Banaba", "Mitla", "Bugaron"],
        scientificName: "Lagerstroemia speciosa",
        category: "Puno",
        matchClarity: "Malinaw na tugma",
        philippinePresence: "Native to the Philippines",
        philippinePresenceNote:
          "Likas na tumutubo sa Pilipinas at kalapit na bansa sa Asya, at madalas itanim para sa lilim.",
        conservationStatus: "Karaniwan at Masagana",
        conservationPlainNote:
          "Masiglang nabubuhay sa mga parke, gilid ng daan, tabing-ilog, at kagubatan.",
        whereInPhilippines: [
          "Mga parke, paaralan, at abenida sa Metro Manila at mga lalawigan",
          "Tabing-ilog at mabababang kagubatan sa Luzon, Visayas, at Mindanao",
        ],
        howToRecognize: [
          "Kumpol ng kulot-kulot na bulaklak na kulay lila o rosas na may dilaw na gitna",
          "Mahahaba at makikinis na berdeng dahon na nagiging pula bago malagas",
          "Bilog at matitigas na bunga ng buto na nananatili sa sanga",
        ],
        shortStory:
          "Tuwing tag-init, namumukadkad ang mga punong Banaba ng matingkad na kulay lila na nagpapaganda sa mga kalsada at kanayunan. Bukod sa pagbibigay ng lilim, matagal nang ginagamit ang mga dahon nito bilang tradisyonal na tsaa sa maraming tahanang Pilipino.",
        stewardshipTips: [
          "Piliin ang mga katutubong puno tulad ng Banaba kapag nagtatanim sa barangay at paaralan upang makatulong sa mga lokal na ibon at insekto.",
          "Laging kumonsulta sa mapagkakatiwalaang gabay o doktor bago uminom ng tsaang gawa sa ligaw na dahon.",
        ],
        didYouKnow:
          "Ang mga talulot ng Banaba ay mukhang lukot na papel de hapon, kaya tinatawag ding 'crape myrtle' ang mga kaugnay nitong puno.",
      },
    },
  ],

  ceb: [
    {
      id: "philippine-eagle",
      imageUrl: "/src/assets/images/sample_philippine_eagle_1796560789161.jpg",
      imageAlt: "Agila sa Pilipinas nga nagbatog sa lumoton nga sanga sa lasang",
      summary: "Ang nasodnong langgam sa Pilipinas, mailhan sa iyang korona sa mga balhibo.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Agila sa Pilipinas (Philippine Eagle)",
        localNames: ["Haribon", "Agila ng Pilipinas", "Banog"],
        scientificName: "Pithecophaga jefferyi",
        category: "Langgam",
        matchClarity: "Tin-aw nga tugma",
        philippinePresence: "Endemic to the Philippines",
        philippinePresenceNote:
          "Natural nga nagpuyo lamang sa mga kalasangan sa Pilipinas ug wala sa ubang dapit sa kalibotan.",
        conservationStatus: "Grabe na ang Peligro (Critically Endangered)",
        conservationPlainNote:
          "Gamay na lang ang nahabilin sa lasang tungod kay nagkagamay ang karaang kalasangan.",
        whereInPhilippines: [
          "Kabukiran sa Mindanao (lakip ang Mount Apo ug Bukidnon)",
          "Sidlakang Luzon (kabukiran sa Sierra Madre)",
          "Mga lasang sa Samar ug Leyte",
        ],
        howToRecognize: [
          "Taas ug kalkag nga korona sa balhibo nga kolor krema ug kape sa ulo",
          "Luspad nga asul-abohon nga mata ug taas, hiktin nga kurbadong sungo",
          "Puti nga dughan ug tiyan nga may itom-kape nga mga pako",
          "Dako kaayo nga langgam—halos usa ka metro ang gitas-on kon magbatog",
        ],
        shortStory:
          "Nailhan usab nga Haribon o Hari sa mga Langgam, ang Agila sa Pilipinas usa sa kinadak-an ug labing talagsaon nga agila sa kalibotan. Ang pares mag-uban sa tibuok kinabuhi ug magpadako og usa ka piso matag duha ka tuig sa habog nga kahoy. Ang pag-amping kanila nagpanalipod usab sa tinubdan sa limpyo nga tubig.",
        stewardshipTips: [
          "Suportahi ang pagpanalipod sa lasang ug pagpananom og lumad nga kahoy sa Mindanao, Luzon, Samar, ug Leyte.",
          "Kon mobisita sa mga santwaryo sama sa Davao, hinay-hinay lang og estorya ug ayaw gamit og flash sa kamera.",
          "Ipaambit ang mga sugilanon bahin sa lumad nga wildlife ngadto sa mga bata ug higala.",
        ],
        didYouKnow:
          "Ang gilapdon sa pako sa Agila sa Pilipinas moabot og kapin sa 2 metros, apan lingin ang porma niini aron sayon makalusot taliwala sa baga nga sanga sa lasang.",
      },
    },
    {
      id: "waling-waling",
      imageUrl: "/src/assets/images/sample_waling_waling_1796560785940.jpg",
      imageAlt: "Orkidyas nga Waling-waling nga may rosas ug puntik-puntik nga gihay",
      summary: "Gipasidunggan nga Rayna sa mga Bulak sa Pilipinas gikan sa kalasangan sa Mindanao.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Waling-waling",
        localNames: ["Waling-waling", "Sander's Vanda"],
        scientificName: "Vanda sanderiana",
        category: "Orkidyas",
        matchClarity: "Tin-aw nga tugma",
        philippinePresence: "Endemic to the Philippines",
        philippinePresenceNote:
          "Naggikan lamang sa init ug gabonon nga kalasangan sa Mindanao sa habagatang Pilipinas.",
        conservationStatus: "Namiligro (Endangered)",
        conservationPlainNote:
          "Talagsaon na sa kalasangan tungod sa pagkaguba sa lasang, apan gipadaghan na sa mga nursery.",
        whereInPhilippines: [
          "Kalasangan sa Davao, Cotabato, ug Zamboanga sa Mindanao",
          "Mga bakilid palibot sa Mount Apo ibabaw sa habog nga kahoy",
          "Mga hardin botanikal ug lisensyadong nursery sa nasod",
        ],
        howToRecognize: [
          "Dagko ug patag nga bulak nga may humok nga rosas sa ibabaw",
          "Ang ubos nga gihay puno sa puntik nga kolor bulawan-kape ug granate",
          "Baga ug kurbadong berde nga dahon nga naka-linya sa duha ka kilid",
          "Nagatubo nga nagkupot sa panit sa kahoy imbes sa yuta",
        ],
        shortStory:
          "Giila nga Rayna sa mga Bulak sa Pilipinas, ang Waling-waling nakadasig sa daghang henerasyon sa mga mag-uuma ug artista. Sa lasang, hinay kini nga mokupot sa habog nga mga kahoy aron moinom og yamog ug ulan nga dili makadaot sa kahoy.",
        stewardshipTips: [
          "Ayaw pagpalit o pagkuha og orkidyas nga gikan sa lasang; pilia ang gipatubo sa lisensyadong nursery.",
          "Kon mag-alima niini sa balay, hatagi og landong nga hayag, maayo nga hangin, ug kanunay nga pagwisik sa buntag.",
        ],
        didYouKnow:
          "Ang bulak sa Waling-waling magpabilin nga presko sulod sa upat ngadto sa unom ka semana, ug nakatabang kini paghimo og daghang iladong orkidyas sa tibuok kalibotan.",
      },
    },
    {
      id: "philippine-tarsier",
      imageUrl: "/src/assets/images/sample_tarsier_1796560786251.jpg",
      imageAlt: "Gamay nga Tarsier sa Pilipinas nga nagkupot sa berde nga sanga",
      summary: "Usa sa kinagamyan nga primado sa kalibotan nga aktibo magabii sa Visayas ug Mindanao.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Tarsier sa Pilipinas",
        localNames: ["Mawmag", "Mamag", "Mago"],
        scientificName: "Carlito syrichta",
        category: "Mamal",
        matchClarity: "Tin-aw nga tugma",
        philippinePresence: "Endemic to the Philippines",
        philippinePresenceNote:
          "Natural nga makita lamang sa pipila ka isla sa tunga-tunga ug habagatang Pilipinas.",
        conservationStatus: "Duol na sa Peligro (Near Threatened)",
        conservationPlainNote:
          "Sensitibo kaayo sa saba ug hayag nga suga mao nga gikinahanglan niini ang malinawon nga lasang.",
        whereInPhilippines: [
          "Bohol (lakip ang mga santwaryo sa Corella)",
          "Mga kalasangan sa Samar ug Leyte",
          "Pipila ka dapit sa Mindanao sama sa Surigao ug Davao",
        ],
        howToRecognize: [
          "Mas gamay pa sa palad sa tawo, may humok nga abohon-kape nga balhibo",
          "Dagko kaayo nga mata nga kolor amber aron makakita sa ngitngit",
          "Taas ug nipis nga mga tudlo nga may lingin nga tumoy aron makakupot sa sanga",
          "Taas ug nipis nga ikog nga motabang sa pagbalanse",
        ],
        shortStory:
          "Hilom nga matulog ang Tarsier sa mga baga nga sanga sa adlaw ug momata inig ka gabii aron mangita og gangis ug gagmay nga insekto. Tungod kay dili molihok ang mata niini, mahimo niining iliso ang iyang ulo og halos 180 ka grado sama sa ngiwngiw.",
        stewardshipTips: [
          "Paghinay og estorya kon mobisita sa mga santwaryo ug ayaw hikapa o pukawa ang natulog nga tarsier.",
          "Patya kanunay ang flash sa kamera kay makadaot kini sa ilang sensitibong mata.",
        ],
        didYouKnow:
          "Bisan pa og masulod ra sa palad sa kamot, makalukso ang Tarsier og hangtod 5 metros gikan sa usa ka sanga ngadto sa lain sa usa lang ka ambak.",
      },
    },
    {
      id: "sampaguita",
      imageUrl: "/src/assets/images/sample_sampaguita_1796560787691.jpg",
      imageAlt: "Mga puti nga bulak sa Sampaguita nga may yamog ug berde nga dahon",
      summary: "Ang humot nga puti nga nasodnong bulak sa Pilipinas nga himoon og kwintas sa pag-abiabi.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Sampaguita",
        localNames: ["Sampaguita", "Kampupot", "Malulok"],
        scientificName: "Jasminum sambac",
        category: "Tanom nga Mamulak",
        matchClarity: "Tin-aw nga tugma",
        philippinePresence: "Cultivated or Introduced in the Philippines",
        philippinePresenceNote:
          "Dugay nang gipangga ug gitanom sa mga panimalay ug umahan sa Pilipinas isip nasodnong bulak.",
        conservationStatus: "Kasagaran ug Malambuon",
        conservationPlainNote:
          "Daghan nga gitanom sa mga tugkaran, eskwelahan, ug umahan sa bulak sa tibuok kapupud-an.",
        whereInPhilippines: [
          "Mga hardin sa balay ug plasa sa tibuok nasod",
          "Mga umahan sa bulak sa Laguna, Bulacan, ug Pampanga",
          "Mainit ug hayag nga tugkaran sa Luzon, Visayas, ug Mindanao",
        ],
        howToRecognize: [
          "Gagmay ug puti kaayo nga mga bulak nga humot kaayo inig ka gabii",
          "Sinaw ug pormag-itlog nga berde nga dahon nga magpares sa tukog",
          "Mobuka ang mga bulak inig ka gabii ug buntag",
        ],
        shortStory:
          "Gipili nga nasodnong bulak sa Pilipinas niadtong 1934, ang Sampaguita nagsimbolo sa kaputli, kaayo, ug mainiton nga pag-abiabi sa mga Pilipino. Gihimo kini nga humot nga kwintas alang sa mga bisita, gradwasyon, ug panagtapok.",
        stewardshipTips: [
          "Itanom ang Sampaguita sa hayag nga dapit nga maayo ang agas sa tubig aron madani ang mga putyokan ug alibangbang.",
          "Ang hinay nga pagputol human mamulak makatabang aron motubo ang bag-ong mga bulak.",
        ],
        didYouKnow:
          "Ang ngalan nga 'Sampaguita' gilangkit sa karaang pulong nga 'Sumpa kita,' nga nagpasabot og 'Nagsaad ako kanimo.'",
      },
    },
    {
      id: "banaba",
      imageUrl: "/src/assets/images/sample_banaba_tree_1796560788051.jpg",
      imageAlt: "Mga lila nga bulak sa Banaba sa berde nga sanga",
      summary: "Lumad nga kahoy nga namulak, nailhan sa mga lila nga gihay ug bugnaw nga landong.",
      profile: {
        isPlantOrAnimal: true,
        commonName: "Kahoy nga Banaba",
        localNames: ["Banaba", "Mitla", "Bugaron"],
        scientificName: "Lagerstroemia speciosa",
        category: "Kahoy",
        matchClarity: "Tin-aw nga tugma",
        philippinePresence: "Native to the Philippines",
        philippinePresenceNote:
          "Natural nga motubo sa Pilipinas ug silingang mga nasod sa Asya, ug sagad itanom alang sa landong.",
        conservationStatus: "Kasagaran ug Malambuon",
        conservationPlainNote:
          "Malambuon sa mga parke, daplin sa dalan, daplin sa suba, ug mga lasang.",
        whereInPhilippines: [
          "Mga parke, eskwelahan, ug dalan sa Metro Manila ug mga probinsya",
          "Daplin sa suba ug ubos nga lasang sa Luzon, Visayas, ug Mindanao",
        ],
        howToRecognize: [
          "Pundok sa kunot-kunot nga lila o rosas nga mga bulak nga may dalag sa tunga",
          "Taas ug hamis nga berde nga dahon nga usahay mopula sa dili pa mahulog",
          "Lingin ug gahi nga bunga sa liso nga magpabilin sa sanga",
        ],
        shortStory:
          "Matag ting-init, ang mga kahoy nga Banaba mamulak og hayag nga lila nga makapatahom sa kadalanan ug kabaryohan. Gawas sa bugnaw nga landong, dugay nang gigamit sa mga panimalay ang dahon niini isip tradisyonal nga tsa.",
        stewardshipTips: [
          "Pagpili og lumad nga kahoy sama sa Banaba kon mananom sa parke ug eskwelahan aron makatabang sa lokal nga mga langgam ug insekto.",
          "Pangutana kanunay sa kasaligan nga giya o doktor sa dili pa moinom og tsa gikan sa ihalas nga dahon.",
        ],
        didYouKnow:
          "Ang mga gihay sa Banaba morag pinilo-pilo nga papel, mao nga gitawag usab ang susamang mga kahoy og 'crape myrtle.'",
      },
    },
  ],
};

export function getFeaturedSpecies(language: AppLanguage): FeaturedSpeciesItem[] {
  const items = FEATURED_SPECIES_BY_LANG[language] || FEATURED_SPECIES_BY_LANG.en;
  if (language === "fil") {
    return items.map((item) => ({
      ...item,
      profile: {
        ...item.profile,
        philippinePresence:
          item.profile.philippinePresence === ("Endemiko sa the Philippines" as unknown)
            ? "Endemic to the Philippines"
            : item.profile.philippinePresence,
      },
    }));
  }
  return items;
}

export const FEATURED_SPECIES = FEATURED_SPECIES_BY_LANG.en;
