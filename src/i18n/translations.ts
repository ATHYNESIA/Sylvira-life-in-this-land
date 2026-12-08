import type { AppLanguage, PhilippinePresence } from "../types/species";

export interface Translations {
  nav: {
    home: string;
    identify: string;
    guide: string;
    about: string;
    uploadPhoto: string;
    openMenu: string;
    closeMenu: string;
  };
  toolbar: {
    appearance: string;
    lightMode: string;
    darkMode: string;
    language: string;
  };
  home: {
    kicker: string;
    heroTitle: string;
    heroSubtitle: string;
    uploadCta: string;
    exploreGuide: string;
    heroImageAlt: string;
    heroCaption: string;
    stepsTitle: string;
    step1Tag: string;
    step1Title: string;
    step1Desc: string;
    step2Tag: string;
    step2Title: string;
    step2Desc: string;
    step3Tag: string;
    step3Title: string;
    step3Desc: string;
    guideTitle: string;
    guideSubtitle: string;
    filterAll: string;
    filterPlants: string;
    filterAnimals: string;
    readProfile: string;
    aboutTitle: string;
    aboutDesc: string;
    readyCardTitle: string;
    readyCardDesc: string;
    readyCardCta: string;
  };
  upload: {
    backHome: string;
    title: string;
    subtitle: string;
    errorTitle: string;
    preparingTitle: string;
    dropTitle: string;
    dropDesc: string;
    choosePhoto: string;
    takePhoto: string;
    selectedAlt: string;
    selectedFile: string;
    analyzingTitle: string;
    readyTitle: string;
    analyzingDesc: string;
    readyDesc: string;
    identifyingBtn: string;
    identifyBtn: string;
    chooseAnotherBtn: string;
    tip1Title: string;
    tip1Desc: string;
    tip2Title: string;
    tip2Desc: string;
    tip3Title: string;
    tip3Desc: string;
    sampleTitle: string;
    sampleSubtitle: string;
    testThisPhoto: string;
  };
  results: {
    backHome: string;
    noOrganismKicker: string;
    noOrganismTitle: string;
    noOrganismDefault: string;
    uploadDifferentBtn: string;
    browseGuideBtn: string;
    identifyAnotherBtn: string;
    featuredSpecimen: string;
    uploadedPhoto: string;
    quickFacts: string;
    localNamesLabel: string;
    noLocalNames: string;
    scientificNameLabel: string;
    inPhilippinesLabel: string;
    conservationLabel: string;
    alsoCalled: string;
    whereItLivesTitle: string;
    howToRecognizeTitle: string;
    didYouKnowTitle: string;
    stewardshipTitle: string;
    exploreGuideBtn: string;
  };
  presenceLabels: Record<PhilippinePresence, string>;
  footer: {
    tagline: string;
  };
}

export const LANGUAGE_OPTIONS: { code: AppLanguage; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fil", label: "Filipino" },
  { code: "ceb", label: "Cebuano" },
];

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  en: {
    nav: {
      home: "Home",
      identify: "Identify",
      guide: "Nature Guide",
      about: "About",
      uploadPhoto: "Upload Photo",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    toolbar: {
      appearance: "Theme",
      lightMode: "Light",
      darkMode: "Dark",
      language: "Language",
    },
    home: {
      kicker: "Philippine Nature Discovery",
      heroTitle: "Discover the plants and animals of the Philippines.",
      heroSubtitle:
        "Upload a photo from your garden, neighborhood walk, or trail hike. We’ll help you learn its everyday name, Filipino regional names, and simple story—no science background needed.",
      uploadCta: "Upload a Photo",
      exploreGuide: "Explore species guide",
      heroImageAlt: "Sunlit Philippine tropical rainforest with tree ferns and mossy trunks",
      heroCaption:
        "Sierra Madre rainforest canopy · Home to thousands of native Philippine species",
      stepsTitle: "Simple for anyone to use in three steps",
      step1Tag: "01. Share a picture",
      step1Title: "Pick or snap a photo",
      step1Desc:
        "Choose any clear photo of a flower, leaf, tree, bird, insect, or wild animal from your phone or computer.",
      step2Tag: "02. See what it is",
      step2Title: "Clear names and clues",
      step2Desc:
        "View its everyday English name, Filipino local names, where it lives in the islands, and easy visual features to look for.",
      step3Tag: "03. Learn its story",
      step3Title: "Care for local nature",
      step3Desc:
        "Read gentle, plain-language tips on how the species helps its habitat and how we can keep Philippine nature thriving.",
      guideTitle: "Meet notable life across the islands",
      guideSubtitle:
        "Click any plant or animal below to read its nature profile, or upload your own photo anytime.",
      filterAll: "All Species",
      filterPlants: "Plants & Flowers",
      filterAnimals: "Wildlife",
      readProfile: "Read nature profile",
      aboutTitle: "Made for everyday curiosity across the archipelago",
      aboutDesc:
        "The Philippines is one of the most biologically rich countries on Earth, home to thousands of unique flowers, forest trees, birds, and island wildlife. Sylvira is built so students, families, gardeners, and travelers can recognize living things around them in plain, welcoming language.",
      readyCardTitle: "Have a photo ready?",
      readyCardDesc:
        "Try uploading a picture of a plant in your yard or a creature spotted outdoors to see what it is.",
      readyCardCta: "Go to Photo Upload",
    },
    upload: {
      backHome: "Back to Home",
      title: "Identify a plant or animal",
      subtitle:
        "Choose a clear picture from your device or take a new photo. We’ll share its name and natural story in plain, everyday English.",
      errorTitle: "We couldn’t finish checking that photo",
      preparingTitle: "Preparing your photo...",
      dropTitle: "Drop a photo here, or choose a file",
      dropDesc:
        "Works with JPG, PNG, or WebP photos of flowers, leaves, trees, birds, insects, or animals.",
      choosePhoto: "Choose Photo",
      takePhoto: "Take a Photo",
      selectedAlt: "Selected photo ready to identify",
      selectedFile: "Selected file",
      analyzingTitle: "Looking closely at your photo...",
      readyTitle: "Ready to identify",
      analyzingDesc:
        "Checking shapes, colors, leaves, or markings to match it with plants and animals found in the Philippines.",
      readyDesc:
        "Click below to identify what is in your picture and read its plain-language nature profile.",
      identifyingBtn: "Identifying...",
      identifyBtn: "Identify This Photo",
      chooseAnotherBtn: "Choose another photo",
      tip1Title: "Use clear daylight",
      tip1Desc: "Natural outdoor light shows leaf veins, petals, and feathers best.",
      tip2Title: "Focus on one subject",
      tip2Desc: "Center the single plant, flower, or animal you want to learn about.",
      tip3Title: "Include helpful details",
      tip3Desc: "For plants, showing both leaves and flowers makes matching even easier.",
      sampleTitle: "Don’t have a photo nearby? Try a sample picture",
      sampleSubtitle:
        "Click any Philippine species image below to run it through the photo identifier.",
      testThisPhoto: "Test this photo",
    },
    results: {
      backHome: "Back to Home",
      noOrganismKicker: "No plant or animal detected",
      noOrganismTitle: "Let’s try a clearer nature photo",
      noOrganismDefault:
        "It looks like this photo doesn’t clearly show a plant, flower, tree, or animal. Try uploading a closer picture taken in bright natural light.",
      uploadDifferentBtn: "Upload a Different Photo",
      browseGuideBtn: "Browse Nature Guide",
      identifyAnotherBtn: "Identify Another Photo",
      featuredSpecimen: "Featured Philippine specimen",
      uploadedPhoto: "Your uploaded photo",
      quickFacts: "Quick Facts",
      localNamesLabel: "Local & Regional Names",
      noLocalNames: "Commonly known by its English or scientific name",
      scientificNameLabel: "Scientific Name",
      inPhilippinesLabel: "In the Philippines",
      conservationLabel: "Conservation Outlook",
      alsoCalled: "Also called",
      whereItLivesTitle: "Where it lives in the Philippines",
      howToRecognizeTitle: "How to recognize it",
      didYouKnowTitle: "Did you know?",
      stewardshipTitle: "How to appreciate and care for it",
      exploreGuideBtn: "Explore Nature Guide",
    },
    presenceLabels: {
      "Endemic to the Philippines": "Endemic to the Philippines",
      "Native to the Philippines": "Native to the Philippines",
      "Cultivated or Introduced in the Philippines":
        "Cultivated or Introduced in the Philippines",
      "Not native to the Philippines": "Not native to the Philippines",
    },
    footer: {
      tagline:
        "A plain-language nature companion for exploring plants and wildlife across the Philippines.",
    },
  },

  fil: {
    nav: {
      home: "Tahanan",
      identify: "Kilalanin",
      guide: "Gabay sa Kalikasan",
      about: "Tungkol",
      uploadPhoto: "Mag-upload ng Larawan",
      openMenu: "Buksan ang menu",
      closeMenu: "Isara ang menu",
    },
    toolbar: {
      appearance: "Tema",
      lightMode: "Maliwanag",
      darkMode: "Madilim",
      language: "Wika",
    },
    home: {
      kicker: "Pagtuklas sa Kalikasang Pilipino",
      heroTitle: "Kilalanin ang mga halaman at hayop sa Pilipinas.",
      heroSubtitle:
        "Mag-upload ng larawan mula sa iyong bakuran, pamamasyal, o paglalakad sa bundok. Tutulungan ka naming alamin ang karaniwang pangalan nito, mga lokal na tawag, at simpleng kuwento—hindi kailangan ng malalim na kaalaman sa agham.",
      uploadCta: "Mag-upload ng Larawan",
      exploreGuide: "Tingnan ang gabay",
      heroImageAlt: "Maliwanag na kagubatan sa Pilipinas na may mga pako at punong may lumot",
      heroCaption:
        "Kagubatan ng Sierra Madre · Tahanan ng libo-libong katutubong uri sa Pilipinas",
      stepsTitle: "Madaling gamitin sa tatlong simpleng hakbang",
      step1Tag: "01. Magbahagi ng larawan",
      step1Title: "Pumili o kumuha ng litrato",
      step1Desc:
        "Pumili ng malinaw na larawan ng bulaklak, dahon, puno, ibon, insekto, o hayop mula sa iyong telepono o kompyuter.",
      step2Tag: "02. Alamin kung ano ito",
      step2Title: "Malinaw na pangalan at palatandaan",
      step2Desc:
        "Basahin ang karaniwang pangalan, mga tawag sa Pilipinas, saan ito matatagpuan, at mga madaling makitang katangian.",
      step3Tag: "03. Basahin ang kuwento",
      step3Title: "Pangalagaan ang kalikasan",
      step3Desc:
        "Matuto ng mga simpleng paraan kung paano nakakatulong ang bawat nilalang at paano natin ito mapoprotektahan.",
      guideTitle: "Kilalanin ang mga piling halaman at hayop sa kapuluan",
      guideSubtitle:
        "Pindutin ang alinmang larawan sa ibaba upang basahin ang profile nito, o mag-upload ng sariling larawan.",
      filterAll: "Lahat",
      filterPlants: "Mga Halaman at Bulaklak",
      filterAnimals: "Mga Hayop",
      readProfile: "Basahin ang profile",
      aboutTitle: "Ginawa para sa araw-araw na pagtuklas sa buong kapuluan",
      aboutDesc:
        "Ang Pilipinas ay isa sa mga pinakamayamang bansa pagdating sa buhay-ilang, na tahanan ng libo-libong bulaklak, puno, ibon, at hayop. Binuo ang Sylvira upang madaling makilala ng mga mag-aaral, pamilya, hardinero, at manlalakbay ang kalikasan sa paligid nila gamit ang simple at magiliw na salita.",
      readyCardTitle: "May nakahandang larawan?",
      readyCardDesc:
        "Subukang mag-upload ng litrato ng halaman sa inyong bakuran o hayop na nakita sa labas upang makilala ito.",
      readyCardCta: "Pumunta sa Pag-upload",
    },
    upload: {
      backHome: "Bumalik sa Tahanan",
      title: "Kilalanin ang isang halaman o hayop",
      subtitle:
        "Pumili ng malinaw na larawan mula sa iyong device o kumuha ng bagong litrato. Ibabahagi namin ang pangalan at kuwento nito sa simpleng wika.",
      errorTitle: "Hindi namin natapos ang pagsusuri sa larawang iyan",
      preparingTitle: "Inihahanda ang iyong larawan...",
      dropTitle: "Maghulog ng larawan dito, o pumili ng file",
      dropDesc:
        "Gumagana sa mga larawang JPG, PNG, o WebP ng bulaklak, dahon, puno, ibon, insekto, o hayop.",
      choosePhoto: "Pumili ng Larawan",
      takePhoto: "Kumuha ng Litrato",
      selectedAlt: "Napiling larawan na handa nang suriin",
      selectedFile: "Napiling file",
      analyzingTitle: "Sinusuring mabuti ang iyong larawan...",
      readyTitle: "Handa nang kilalanin",
      analyzingDesc:
        "Sinusuri ang mga hugis, kulay, dahon, o marka upang itugma sa mga halaman at hayop sa Pilipinas.",
      readyDesc:
        "Pindutin sa ibaba upang makilala kung ano ang nasa larawan at mabasa ang kuwento nito.",
      identifyingBtn: "Kinikilala...",
      identifyBtn: "Kilalanin ang Larawang Ito",
      chooseAnotherBtn: "Pumili ng ibang larawan",
      tip1Title: "Gumamit ng malinaw na liwanag",
      tip1Desc: "Mas malinaw na makikita ang mga ugat ng dahon, talulot, at balahibo sa sikat ng araw.",
      tip2Title: "Magpokus sa iisang paksa",
      tip2Desc: "Ilagay sa gitna ang iisang halaman, bulaklak, o hayop na nais mong makilala.",
      tip3Title: "Isama ang mga detalye",
      tip3Desc: "Para sa mga halaman, mas madaling tumugma kapag kita pareho ang dahon at bulaklak.",
      sampleTitle: "Walang dalang larawan? Subukan ang halimbawang litrato",
      sampleSubtitle:
        "Pindutin ang alinmang larawan sa ibaba upang subukan ang tagapagkilala.",
      testThisPhoto: "Subukan ang larawang ito",
    },
    results: {
      backHome: "Bumalik sa Tahanan",
      noOrganismKicker: "Walang nakitang halaman o hayop",
      noOrganismTitle: "Subukan natin ang mas malinaw na larawan ng kalikasan",
      noOrganismDefault:
        "Mukhang hindi malinaw na nagpapakita ng halaman, bulaklak, puno, o hayop ang larawang ito. Subukang mag-upload ng mas malapitang litrato sa maliwanag na lugar.",
      uploadDifferentBtn: "Mag-upload ng Ibang Larawan",
      browseGuideBtn: "Tingnan ang Gabay",
      identifyAnotherBtn: "Kilalanin ang Ibang Larawan",
      featuredSpecimen: "Tampok na uri sa Pilipinas",
      uploadedPhoto: "Iyong na-upload na larawan",
      quickFacts: "Mabilisang Impormasyon",
      localNamesLabel: "Lokal na Pangalan",
      noLocalNames: "Karaniwang kilala sa Ingles o siyentipikong pangalan nito",
      scientificNameLabel: "Siyentipikong Pangalan",
      inPhilippinesLabel: "Sa Pilipinas",
      conservationLabel: "Kalagayan sa Kalikasan",
      alsoCalled: "Tinatawag ding",
      whereItLivesTitle: "Saan ito matatagpuan sa Pilipinas",
      howToRecognizeTitle: "Paano ito makikilala",
      didYouKnowTitle: "Alam mo ba?",
      stewardshipTitle: "Paano ito pahalagahan at alagaan",
      exploreGuideBtn: "Tingnan ang Gabay sa Kalikasan",
    },
    presenceLabels: {
      "Endemic to the Philippines": "Endemiko sa Pilipinas (Dito lamang matatagpuan)",
      "Native to the Philippines": "Katutubo sa Pilipinas",
      "Cultivated or Introduced in the Philippines":
        "Inaalagaan o Dinala sa Pilipinas",
      "Not native to the Philippines": "Hindi katutubo sa Pilipinas",
    },
    footer: {
      tagline:
        "Isang simpleng gabay sa pagtuklas ng mga halaman at hayop sa buong Pilipinas.",
    },
  },

  ceb: {
    nav: {
      home: "Sinugdanan",
      identify: "Ilha",
      guide: "Giya sa Kinaiyahan",
      about: "Mahitungod",
      uploadPhoto: "Mag-upload og Hulagway",
      openMenu: "Ablihi ang menu",
      closeMenu: "Sirad-i ang menu",
    },
    toolbar: {
      appearance: "Tema",
      lightMode: "Hayag",
      darkMode: "Ngitngit",
      language: "Pinulongan",
    },
    home: {
      kicker: "Pagdiskobre sa Kinaiyahang Pilipinhon",
      heroTitle: "Ilha ang mga tanom ug mananap sa Pilipinas.",
      heroSubtitle:
        "Mag-upload og hulagway gikan sa imong tugkaran, paglakaw-lakaw, o pagbaklay sa bukid. Tabangan ka namo nga mahibaw-an ang kasagarang ngalan, lokal nga ngalan, ug yano nga sugilanon niini—dili kinahanglan ang lawom nga kahibalo sa syensya.",
      uploadCta: "Mag-upload og Hulagway",
      exploreGuide: "Tan-awa ang giya",
      heroImageAlt: "Mahayag nga lasang sa Pilipinas nga adunay mga pako ug lumoton nga kahoy",
      heroCaption:
        "Kalasangan sa Sierra Madre · Pinuy-anan sa liboan ka lumad nga matang sa Pilipinas",
      stepsTitle: "Sayon gamiton sa bisan kinsa sa tulo ka lakang",
      step1Tag: "01. Pagpaambit og hulagway",
      step1Title: "Pili o kuha og litrato",
      step1Desc:
        "Pagpili og tin-aw nga hulagway sa bulak, dahon, kahoy, langgam, insekto, o mananap gikan sa imong selpon o kompyuter.",
      step2Tag: "02. Tan-awa kon unsa kini",
      step2Title: "Tin-aw nga mga ngalan ug timailhan",
      step2Desc:
        "Basaha ang kasagarang ngalan, mga lokal nga tawag sa isla, asa kini makita, ug sayon bantayan nga mga kinaiya.",
      step3Tag: "03. Kat-oni ang sugilanon",
      step3Title: "Ampingi ang lokal nga kinaiyahan",
      step3Desc:
        "Pagbasa og yano nga mga pahimangno kon unsaon pagtabang ug pagpanalipod sa atong kalasangan ug wildlife.",
      guideTitle: "Ilha ang talagsaong kinabuhi sa mga isla",
      guideSubtitle:
        "Pindota ang bisan unsang tanom o mananap sa ubos aron mabasa ang profile niini, o pag-upload sa imong kaugalingong hulagway.",
      filterAll: "Tanan",
      filterPlants: "Mga Tanom ug Bulak",
      filterAnimals: "Mga Mananap",
      readProfile: "Basaha ang profile",
      aboutTitle: "Gihimo alang sa inadlaw-adlaw nga pagpangutana sa tibuok kapupud-an",
      aboutDesc:
        "Ang Pilipinas usa sa mga labing dato nga nasod sa kinaiyahan, nga pinuy-anan sa liboan ka mga bulak, kahoy, langgam, ug mananap. Gihimo ang Sylvira aron dali mailhan sa mga estudyante, pamilya, mag-uuma, ug biyahero ang buhing mga butang sa ilang palibot.",
      readyCardTitle: "Aduna ka nay andam nga hulagway?",
      readyCardDesc:
        "Sulayi ang pag-upload og litrato sa tanom sa inyong tugkaran o mananap nga nakita sa gawas aron mahibaw-an kon unsa kini.",
      readyCardCta: "Adto sa Pag-upload",
    },
    upload: {
      backHome: "Balik sa Sinugdanan",
      title: "Ilha ang usa ka tanom o mananap",
      subtitle:
        "Pagpili og tin-aw nga hulagway gikan sa imong device o pagkuha og bag-ong litrato. Ipaambit namo ang ngalan ug sugilanon niini sa yano nga pinulongan.",
      errorTitle: "Wala namo nahuman pagsusi kana nga hulagway",
      preparingTitle: "Giandam ang imong hulagway...",
      dropTitle: "Ihulog ang hulagway dinhi, o pagpili og file",
      dropDesc:
        "Modawat og JPG, PNG, o WebP nga hulagway sa mga bulak, dahon, kahoy, langgam, insekto, o mananap.",
      choosePhoto: "Pagpili og Hulagway",
      takePhoto: "Kuha og Litrato",
      selectedAlt: "Napiling hulagway nga andam na ilhon",
      selectedFile: "Napiling file",
      analyzingTitle: "Gitan-aw pag-ayo ang imong hulagway...",
      readyTitle: "Andam na ilhon",
      analyzingDesc:
        "Gisusi ang porma, kolor, dahon, o marka aron itandi sa mga tanom ug mananap sa Pilipinas.",
      readyDesc:
        "Pindota sa ubos aron mailhan kon unsa ang naa sa hulagway ug mabasa ang sugilanon niini.",
      identifyingBtn: "Giila pa...",
      identifyBtn: "Ilha Kini nga Hulagway",
      chooseAnotherBtn: "Pagpili og laing hulagway",
      tip1Title: "Gamit og hayag nga kahayag",
      tip1Desc: "Ang natural nga kahayag sa adlaw mas makapakita sa mga dahon, gihay, ug balhibo.",
      tip2Title: "Pag-focus sa usa ka butang",
      tip2Desc: "Ibutang sa tunga ang usa ka tanom, bulak, o mananap nga gusto nimong mailhan.",
      tip3Title: "Iapil ang makatabang nga detalye",
      tip3Desc: "Alang sa mga tanom, mas sayon mailhan kon makita ang dahon ug bulak.",
      sampleTitle: "Walay duol nga hulagway? Sulayi ang pananglitan nga litrato",
      sampleSubtitle:
        "Pindota ang bisan unsang hulagway sa ubos aron masulayan ang pag-ila.",
      testThisPhoto: "Sulayi kini nga hulagway",
    },
    results: {
      backHome: "Balik sa Sinugdanan",
      noOrganismKicker: "Walay nakit-ang tanom o mananap",
      noOrganismTitle: "Mosulay kita og mas tin-aw nga hulagway sa kinaiyahan",
      noOrganismDefault:
        "Morag wala kaayo makita ang usa ka tanom, bulak, kahoy, o mananap niining hulagwaya. Sulayi ang pag-upload og mas duol nga litrato sa hayag nga lugar.",
      uploadDifferentBtn: "Mag-upload og Laing Hulagway",
      browseGuideBtn: "Tan-awa ang Giya",
      identifyAnotherBtn: "Ilha ang Laing Hulagway",
      featuredSpecimen: "Pinili nga matang sa Pilipinas",
      uploadedPhoto: "Imong gi-upload nga hulagway",
      quickFacts: "Dali nga Impormasyon",
      localNamesLabel: "Lokal nga mga Ngalan",
      noLocalNames: "Kasagarang nailhan sa Iningles o syentipikong ngalan",
      scientificNameLabel: "Syentipikong Ngalan",
      inPhilippinesLabel: "Sa Pilipinas",
      conservationLabel: "Kahimtang sa Kinaiyahan",
      alsoCalled: "Gitawag usab og",
      whereItLivesTitle: "Asa kini nagpuyo sa Pilipinas",
      howToRecognizeTitle: "Unsaon pag-ila niini",
      didYouKnowTitle: "Nahibalo ka ba?",
      stewardshipTitle: "Unsaon pagpangga ug pag-amping niini",
      exploreGuideBtn: "Tan-awa ang Giya sa Kinaiyahan",
    },
    presenceLabels: {
      "Endemic to the Philippines": "Endemiko sa Pilipinas (Dinhi ra makita)",
      "Native to the Philippines": "Lumad sa Pilipinas",
      "Cultivated or Introduced in the Philippines":
        "Gitanom o Gidala sa Pilipinas",
      "Not native to the Philippines": "Dili lumad sa Pilipinas",
    },
    footer: {
      tagline:
        "Usa ka yano nga kauban sa pagdiskobre sa mga tanom ug mananap sa tibuok Pilipinas.",
    },
  },
};
