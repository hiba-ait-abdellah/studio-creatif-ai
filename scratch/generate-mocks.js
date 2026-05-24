const fs = require('fs');
const path = require('path');

const targetDir = '/Users/hibaaitabdellah/Desktop/studio-creatif/data/mockCases';

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const mockCases = [
  {
    id: "argan-authentic",
    sector: "cosmétique",
    keywords: ["argan", "huile", "artisanat", "coopérative", "tiout"],
    positioning: "authentic",
    brandDNA: {
      slogans: [
        "L'héritage vivant des femmes du Souss.",
        "Pressé à la main, respecté par le cœur.",
        "Le secret ancestral de la beauté berbère."
      ],
      palette: [
        { name: "Terre de Tiout", hex: "#C1440E" },
        { name: "Or Pur", hex: "#D4A017" },
        { name: "Argile Douce", hex: "#E8D5B0" },
        { name: "Atlas Cèdre", hex: "#5A7A5C" }
      ],
      tone: "Chaleureux, communautaire et traditionnel",
      modelType: "bottle"
    },
    posterImageUrl: "/data/mockCases/argan-authentic/poster.jpg",
    labelImageUrl: "/data/mockCases/argan-authentic/label.jpg",
    socialScript: {
      opening: "Plan moyen sur une femme berbère concassant les noix d'argan en chantant.",
      gestures: ["Moudre à la meule de pierre", "Sourire bienveillant", "Présenter l'huile finie"],
      voiceover: "Chaque goutte raconte l'histoire de nos grands-mères à Tiout...",
      hashtags: ["#CooperativeMaroc", "#ArganArtisanal", "#Tiout", "#SavoirFaireMarocain"]
    }
  },
  {
    id: "safran-taliouine",
    sector: "épicerie fine",
    keywords: ["safran", "épice", "taliouine", "luxe", "rouge"],
    positioning: "premium",
    brandDNA: {
      slogans: [
        "L'or rouge de Taliouine.",
        "L'épice la plus précieuse du monde, cultivée sous le soleil de l'Anti-Atlas.",
        "Une signature gustative rare."
      ],
      palette: [
        { name: "Safran Pur", hex: "#D4A017" },
        { name: "Terracotta Chaud", hex: "#C1440E" },
        { name: "Noir Charbon", hex: "#141210" },
        { name: "Plâtre Blanc", hex: "#FAFAF8" }
      ],
      tone: "Luxueux, rare et gastronomique",
      modelType: "jar"
    },
    posterImageUrl: "/data/mockCases/safran-taliouine/poster.jpg",
    labelImageUrl: "/data/mockCases/safran-taliouine/label.jpg",
    socialScript: {
      opening: "Macro sur les pistils de safran rouge vif déposés délicatement sur du marbre.",
      gestures: ["Tenir un pistil entre deux doigts", "Saupoudrer sur un plat fumant", "Humer le parfum"],
      voiceover: "Taliouine, terre du safran le plus pur au monde. Sublimez vos sens.",
      hashtags: ["#SafranTaliouine", "#OrRouge", "#GastronomieMarocaine", "#AntiAtlas"]
    }
  },
  {
    id: "miel-thym",
    sector: "épicerie fine",
    keywords: ["miel", "thym", "ida outanane", "terroir", "santé"],
    positioning: "authentic",
    brandDNA: {
      slogans: [
        "L'essence sauvage des sommets de l'Atlas.",
        "Le miel de thym d'Ida Outanane, pur et puissant.",
        "Un remède naturel, un goût inimitable."
      ],
      palette: [
        { name: "Miel Doré", hex: "#EA6007" },
        { name: "Vert Thym", hex: "#5A7A5C" },
        { name: "Sable Chaud", hex: "#E8D5B0" },
        { name: "Ombre Atlas", "hex": "#292520" }
      ],
      tone: "Brut, médicinal et authentique",
      modelType: "jar"
    },
    posterImageUrl: "/data/mockCases/miel-thym/poster.jpg",
    labelImageUrl: "/data/mockCases/miel-thym/label.jpg",
    socialScript: {
      opening: "Plan serré sur une cuillère en bois soulevant un miel épais et ambré.",
      gestures: ["Laisser couler le miel lentement", "Prendre une cuillerée", "Savourer les yeux fermés"],
      voiceover: "Nectar sauvage d'Ida Outanane. Une force brute, un goût de légende.",
      hashtags: ["#MielDeThym", "#IdaOutanane", "#TerroirSouss", "#MielSauvage", "#Naturel"]
    }
  },
  {
    id: "tapis-tazenakht",
    sector: "artisanat",
    keywords: ["tapis", "laine", "tazenakht", "design", "art"],
    positioning: "premium",
    brandDNA: {
      slogans: [
        "Une toile berbère tissée de symboles.",
        "Le tapis de Tazenakht : l'art contemporain né dans le désert.",
        "Chaque fil est une histoire."
      ],
      palette: [
        { name: "Orange Tazenakht", hex: "#FF6B1A" },
        { name: "Bleu Indigo", hex: "#3B82F6" },
        { name: "Jaune Saffran", hex: "#D4A017" },
        { name: "Laine Naturelle", hex: "#FAFAF8" }
      ],
      tone: "Artistique, haut de gamme et poétique",
      modelType: "jar" // representative model
    },
    posterImageUrl: "/data/mockCases/tapis-tazenakht/poster.jpg",
    labelImageUrl: "/data/mockCases/tapis-tazenakht/label.jpg",
    socialScript: {
      opening: "Plan large sur un métier à tisser traditionnel baigné de lumière naturelle.",
      gestures: ["Passer les doigts sur la laine épaisse", "Nouer un fil avec précision", "Dérouler le tapis fini"],
      voiceover: "Nos tisseuses écrivent des poèmes de laine. Tazenakht, l'art dans votre maison.",
      hashtags: ["#TapisBerbere", "#TazenakhtRug", "#ArtMarocain", "#InteriorDesign", "#LainePure"]
    }
  },
  {
    id: "bijoux-tiznit",
    sector: "mode",
    keywords: ["bijoux", "argent", "tiznit", "email", "tradition"],
    positioning: "premium",
    brandDNA: {
      slogans: [
        "L'argent sculpté par le temps.",
        "Bijoux sacrés de Tiznit : la noblesse du métal libre.",
        "Portez l'histoire de l'Anti-Atlas."
      ],
      palette: [
        { name: "Argent Pur", hex: "#E8E6DF" },
        { name: "Bleu Émail", hex: "#3B82F6" },
        { name: "Jaune Tiznit", hex: "#D4A017" },
        { name: "Charcoal Profond", hex: "#1C1A17" }
      ],
      tone: "Majestueux, fier et intemporel",
      modelType: "bottle"
    },
    posterImageUrl: "/data/mockCases/bijoux-tiznit/poster.jpg",
    labelImageUrl: "/data/mockCases/bijoux-tiznit/label.jpg",
    socialScript: {
      opening: "Plan macro sur le burin d'un artisan gravant de l'argent pur sous une loupe.",
      gestures: ["Ajuster une bague en argent", "Présenter un collier en émail", "Sourire fier de l'artisan"],
      voiceover: "D'argent et de feu. Les artisans de Tiznit sculptent notre identité.",
      hashtags: ["#BijouxArgent", "#TiznitSilver", "#ArtisanatTiznit", "#EmailBerbere"]
    }
  },
  {
    id: "surf-taghazout",
    sector: "tourisme",
    keywords: ["surf", "taghazout", "océan", "aventure", "bohème"],
    positioning: "authentic",
    brandDNA: {
      slogans: [
        "La vague dans l'âme, le soleil dans le cœur.",
        "Taghazout Surf House : vivez au rythme de l'Atlantique.",
        "Le paradis sauvage des surfeurs."
      ],
      palette: [
        { name: "Bleu Océan", hex: "#3B82F6" },
        { name: "Sable Doré", hex: "#E8D5B0" },
        { name: "Orange Surf", hex: "#F97316" },
        { name: "Vert Cactus", hex: "#5A7A5C" }
      ],
      tone: "Décontracté, aventurier et éco-responsable",
      modelType: "bottle"
    },
    posterImageUrl: "/data/mockCases/surf-taghazout/poster.jpg",
    labelImageUrl: "/data/mockCases/surf-taghazout/label.jpg",
    socialScript: {
      opening: "Vue aérienne d'un surfeur glissant sur une vague au coucher du soleil à Taghazout.",
      gestures: ["Marcher sur la plage planche sous le bras", "Regarder l'horizon", "Rire autour d'un feu de camp"],
      voiceover: "Ici, le temps s'arrête. L'océan vous appelle. Taghazout vous attend.",
      hashtags: ["#SurfTaghazout", "#MoroccoSurf", "#TaghazoutLife", "#AdventureTravel"]
    }
  },
  {
    id: "agrumes-souss",
    sector: "agriculture",
    keywords: ["orange", "agrumes", "souss", "soleil", "frais"],
    positioning: "authentic",
    brandDNA: {
      slogans: [
        "Le soleil du Souss pressé pour vous.",
        "Des oranges gorgées de lumière naturelle.",
        "Le goût pur de notre plaine fertile."
      ],
      palette: [
        { name: "Moroccan Orange", hex: "#F97316" },
        { name: "Vert Feuille", hex: "#22C55E" },
        { name: "Jaune Citron", hex: "#EAB308" },
        { name: "Terre Souss", hex: "#C1440E" }
      ],
      tone: "Frais, dynamique et sain",
      modelType: "bottle"
    },
    posterImageUrl: "/data/mockCases/agrumes-souss/poster.jpg",
    labelImageUrl: "/data/mockCases/agrumes-souss/label.jpg",
    socialScript: {
      opening: "Plan serré sur une orange juteuse coupée en deux, le jus éclaboussant sous la lumière.",
      gestures: ["Cueillir une orange de l'arbre", "Presser un verre de jus frais", "Boire avec fraîcheur"],
      voiceover: "Nées dans la plaine fertile du Souss, nourries par notre soleil. Pur jus.",
      hashtags: ["#OrangeSouss", "#AgrumesMaroc", "#JusFrais", "#TerroirMarocain"]
    }
  },
  {
    id: "poterie-inzegane",
    sector: "artisanat",
    keywords: ["poterie", "argile", "inzegane", "terre", "décoration"],
    positioning: "authentic",
    brandDNA: {
      slogans: [
        "La terre cuite qui raconte notre terroir.",
        "Façonné à la main à Inzegane : l'authenticité de l'argile.",
        "De la boue brute à l'art utilitaire."
      ],
      palette: [
        { name: "Argile Brute", hex: "#C1440E" },
        { name: "Sable Crème", hex: "#E8D5B0" },
        { name: "Atlas Cèdre", hex: "#5A7A5C" },
        { name: "Noir Terre", hex: "#292520" }
      ],
      tone: "Terrestre, minimaliste et brut",
      modelType: "jar"
    },
    posterImageUrl: "/data/mockCases/poterie-inzegane/poster.jpg",
    labelImageUrl: "/data/mockCases/poterie-inzegane/label.jpg",
    socialScript: {
      opening: "Tour de potier en rotation rapide, l'artisan sculptant l'argile humide avec ses mains.",
      gestures: ["Lisser les parois du vase", "Placer le vase dans le four traditionnel", "Disposer sur une table"],
      voiceover: "Façonné par l'argile du Souss, séché par le vent. La poterie d'Inzegane.",
      hashtags: ["#PoterieMaroc", "#InzeganeCraft", "#HandmadePottery", "#ArtDeLaTable"]
    }
  },
  {
    id: "cactus-huile",
    sector: "cosmétique",
    keywords: ["cactus", "figue de barbarie", "huile", "anti-âge", "tiznit"],
    positioning: "premium",
    brandDNA: {
      slogans: [
        "L'élixir ultime des terres arides.",
        "Huile de pépins de figue de barbarie : le trésor jeunesse du Souss.",
        "Une goutte, mille vertus."
      ],
      palette: [
        { name: "Cactus Sage", hex: "#5A7A5C" },
        { name: "Jaune Saffran", hex: "#D4A017" },
        { name: "Plâtre Blanc", hex: "#FAFAF8" },
        { name: "Charbon Fin", hex: "#1C1A17" }
      ],
      tone: "Scientifique, luxueux et organique",
      modelType: "bottle"
    },
    posterImageUrl: "/data/mockCases/cactus-huile/poster.jpg",
    labelImageUrl: "/data/mockCases/cactus-huile/label.jpg",
    socialScript: {
      opening: "Plan macro sur les épines d'un cactus puis zoom sur les pépins séchant au soleil.",
      gestures: ["Appliquer une goutte sur le visage", "Masser délicatement", "Montrer le flacon ambré"],
      voiceover: "Le soin anti-âge le plus puissant de la nature, né dans le Souss aride.",
      hashtags: ["#HuileBarbarie", "#CactusOil", "#LuxeNaturel", "#AntiAgeMaroc"]
    }
  },
  {
    id: "amlou-terroir",
    sector: "épicerie fine",
    keywords: ["amlou", "amande", "argan", "miel", "gastronomie"],
    positioning: "authentic",
    brandDNA: {
      slogans: [
        "La pâte à tartiner royale du Souss.",
        "Amandes grillées, argan pur, miel sauvage. Rien d'autre.",
        "L'énergie pure de l'Atlas."
      ],
      palette: [
        { name: "Amande Grillée", hex: "#9A3D0A" },
        { name: "Miel Ambré", hex: "#D4A017" },
        { name: "Sable Doré", hex: "#E8D5B0" },
        { name: "Nuit Atlas", hex: "#1A1410" }
      ],
      tone: "Gourmand, énergique et réconfortant",
      modelType: "jar"
    },
    posterImageUrl: "/data/mockCases/amlou-terroir/poster.jpg",
    labelImageUrl: "/data/mockCases/amlou-terroir/label.jpg",
    socialScript: {
      opening: "Plan serré sur de l'Amlou onctueux versé en spirale sur un pain Tafarnout chaud.",
      gestures: ["Mélanger l'Amlou avec une cuillère", "Tartiner généreusement", "Croquer à pleines dents"],
      voiceover: "Amandes, argan, miel. L'alchimie parfaite du Souss pour réveiller vos matins.",
      hashtags: ["#AmlouMaroc", "#GastronomieBerbere", "#PetitDejMaroc", "#AmandesArgan"]
    }
  },
  {
    id: "babouche-tafraout",
    sector: "mode",
    keywords: ["babouche", "cuir", "tafraout", "couleur", "artisanat"],
    positioning: "authentic",
    brandDNA: {
      slogans: [
        "Marchez dans les couleurs de Tafraout.",
        "La babouche traditionnelle revisitée : cuir noble et couture main.",
        "Le confort hérité de l'Anti-Atlas."
      ],
      palette: [
        { name: "Rouge Tafraout", hex: "#C1440E" },
        { name: "Jaune Cuir", hex: "#D4A017" },
        { name: "Sahara Beige", hex: "#E8D5B0" },
        { name: "Atlas Cèdre", hex: "#5A7A5C" }
      ],
      tone: "Coloré, confortable et fier",
      modelType: "bottle" // generic representation
    },
    posterImageUrl: "/data/mockCases/babouche-tafraout/poster.jpg",
    labelImageUrl: "/data/mockCases/babouche-tafraout/label.jpg",
    socialScript: {
      opening: "Artisan mesurant et découpant une pièce de cuir jaune vif sur un établi en bois.",
      gestures: ["Coudre la semelle en cuir", "Présenter la babouche brodée", "Enfiler les babouches"],
      voiceover: "De Tafraout à vos pieds, chaque pas est un hommage à notre héritage.",
      hashtags: ["#BaboucheTafraout", "#CuirMarocain", "#ArtisanatMaroc", "#StyleBerbere"]
    }
  },
  {
    id: "eau-souss",
    sector: "boisson",
    keywords: ["eau", "source", "atlas", "pureté", "boisson"],
    positioning: "premium",
    brandDNA: {
      slogans: [
        "La pureté des cimes de l'Atlas.",
        "Eau de source du Souss : la clarté sauvage.",
        "Hydratez votre corps avec la force de la montagne."
      ],
      palette: [
        { name: "Bleu Pur", hex: "#3B82F6" },
        { name: "Gris Roche", hex: "#A8A49A" },
        { name: "Blanc Plâtre", hex: "#FAFAF8" },
        { name: "Nuit Souss", hex: "#0A0907" }
      ],
      tone: "Pur, rafraîchissant et minimaliste",
      modelType: "bottle"
    },
    posterImageUrl: "/data/mockCases/eau-souss/poster.jpg",
    labelImageUrl: "/data/mockCases/eau-souss/label.jpg",
    socialScript: {
      opening: "Plan large sur un torrent de montagne d'eau cristalline jaillissant des roches enneigées.",
      gestures: ["Remplir un verre d'eau fraîche", "Boire avec satisfaction", "Regarder le sommet enneigé"],
      voiceover: "Née au cœur des sommets de l'Atlas, filtrée par la roche sacrée. Pureté absolue.",
      hashtags: ["#EauDeSource", "#AtlasWater", "#PureteMaroc", "#SoussMassa"]
    }
  },
  {
    id: "tissage-taroudant",
    sector: "artisanat",
    keywords: ["tissage", "lin", "coton", "taroudant", "textile"],
    positioning: "authentic",
    brandDNA: {
      slogans: [
        "Tisser le lin comme autrefois.",
        "Textiles de Taroudant : la douceur de la fibre naturelle.",
        "Votre intérieur habillé d'histoire."
      ],
      palette: [
        { name: "Beige Lin", hex: "#E8D5B0" },
        { name: "Blanc Coton", hex: "#FAFAF8" },
        { name: "Charbon Doux", hex: "#57534E" },
        { name: "Terracotta Souss", hex: "#C1440E" }
      ],
      tone: "Doux, organique et éco-chic",
      modelType: "jar"
    },
    posterImageUrl: "/data/mockCases/tissage-taroudant/poster.jpg",
    labelImageUrl: "/data/mockCases/tissage-taroudant/label.jpg",
    socialScript: {
      opening: "Plan serré sur des bobines de fil de lin beige s'entrecroisant sur un métier traditionnel.",
      gestures: ["Toucher un plaid en lin doux", "Plier le tissu délicatement", "Disposer sur un canapé"],
      voiceover: "Fils de terre et de lin. Nos artisans à Taroudant tissent la douceur de votre maison.",
      hashtags: ["#TissageTraditionnel", "#TaroudantCraft", "#LingeDeMaison", "#MatiereNaturelle"]
    }
  },
  {
    id: "olive-aitbaha",
    sector: "épicerie fine",
    keywords: ["olive", "huile", "ait baha", "terroir", "bio"],
    positioning: "authentic",
    brandDNA: {
      slogans: [
        "Le goût sauvage des collines d'Ait Baha.",
        "Huile d'olive extra-vierge pressée à froid d'oliviers millénaires.",
        "L'or vert du terroir berbère."
      ],
      palette: [
        { name: "Olive Sauvage", hex: "#5A7A5C" },
        { name: "Or Vert", hex: "#D4A017" },
        { name: "Charbon Atlas", hex: "#292520" },
        { name: "Sable Sahara", hex: "#E8D5B0" }
      ],
      tone: "Riche, robuste et profondément ancré",
      modelType: "bottle"
    },
    posterImageUrl: "/data/mockCases/olive-aitbaha/poster.jpg",
    labelImageUrl: "/data/mockCases/olive-aitbaha/label.jpg",
    socialScript: {
      opening: "Plan sur des olives vertes et noires fraîchement cueillies brillant dans un panier en osier.",
      gestures: ["Verser un filet d'huile verte sur du pain", "Savourer avec du sel", "Sourire face caméra"],
      voiceover: "Cultivées sur les collines arides d'Ait Baha, nos olives cachent une huile d'une force rare.",
      hashtags: ["#HuileOliveMaroc", "#AitBaha", "#ProduitDuTerroir", "#BioMaroc"]
    }
  }
];

mockCases.forEach(caseData => {
  const filePath = path.join(targetDir, `${caseData.id}.json`);
  fs.writeFileSync(filePath, JSON.stringify(caseData, null, 2));
  console.log(`Generated ${filePath}`);
});

console.log("All 14 mock cases generated successfully.");
