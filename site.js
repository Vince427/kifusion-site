(function () {
  'use strict';

  const SUPPORTED_LANGS = ['fr', 'en', 'es', 'de', 'it', 'pt', 'ja'];

  const I18N = {
    fr: {
      pageTitle: 'Ki-Fusion — Studio de Fusion Photo Shonen 100 % Local',
      navHome: 'Accueil',
      navStudio: 'Studio Live',
      navModes: '4 Modes',
      navHow: 'Comment ça marche',
      navPrivacy: 'Confidentialité',
      heroKicker: '⚡ 100 % Local sur ton appareil · Zéro serveur · 7 langues',
      heroTitle: 'Fusionne 2 visages en légende Shonen.',
      heroCopy: 'Maillage facial IA 468 points, éclairage multi-bandes, auras anime VFX, filtre Manga IA et Arène de Clash tactique en 3 manches — sans jamais envoyer une seule photo sur Internet.',
      ctaPlay: 'Google Play (Android)',
      ctaTryStudio: 'Tester le Studio Live',
      ctaPrivacy: 'Confidentialité',
      trustLocal: 'Zéro upload cloud',
      trustMesh: 'Face Mesh 468 pts + Détourage',
      trustLangs: 'FR · EN · ES · DE · IT · PT · JA',
      rarityUr: 'UR COSMIQUE',
      raritySsr: 'SSR LÉGENDE',
      rarityFailed: 'RATÉE MDR',
      heroSync: 'SYNCHRO 96 %',
      scouterLabel: 'PUISSANCE SCOUTER',
      heroPower: 'PLUS DE 9 000 ! (14 820)',
      studioTitle: 'Studio Interactif Avant / Après',
      studioSub: 'Glisse le curseur pour comparer les portraits originaux et les vrais rendus générés par le moteur v1.1 de Ki-Fusion.',
      tagOriginals: 'Originaux A | B',
      tagFused: 'Fusion v1.1',
      sliderLabel: 'Comparer A|B ↔ Fusion',
      ctrlDuo: 'Duo Studio',
      ctrlMode: 'Mode de Fusion',
      ctrlAura: 'Aura VFX Anime',
      ctrlFx: 'Effets Spéciaux',
      modeChimera: 'Chimère Sacrée',
      modeSplit: 'Split 50/50',
      modeChubby: 'Ratée : Bouboule',
      modeSkinny: 'Ratée : Squelette',
      auraGold: 'Or Guerrier',
      auraUltra: 'Bleu Ultra',
      auraKaio: 'Rouge Kaio',
      auraEmerald: 'Vert Légende',
      fxManga: 'Style Manga (IA)',
      fxScouter: 'Manga + Viseur Scouter',
      statCharisma: 'Charisme',
      statKi: 'Maîtrise Ki',
      statHunger: 'Appétit',
      statNap: 'Sieste',
      weaknessLabel: 'Faiblesse Critique',
      modesTitle: '4 Modes de Fusion Véritables',
      modesSub: 'Maillage triangulaire sans pliure, ré-éclairage YCbCr protégé et détourage d’aura en temps réel.',
      m1Badge: 'Danse réussie',
      m2Badge: 'Split 50/50',
      m3Badge: 'Synchro < 50 %',
      m4Badge: 'Synchro < 50 %',
      m1Desc: 'Aligne et déforme 42 triangles faciaux pour greffer yeux, nez et sourire sur le visage hôte avec éclairage naturel et aura VFX.',
      m2Desc: 'Moitié gauche A / moitié droite B alignées au millimètre le long d’une faille d’énergie dorée.',
      m3Desc: 'Joues gonflées, rougissement manga et goutte de sueur comique dès que le timing de la danse dérape.',
      m4Desc: 'Joues creusées et yeux écarquillés façon caricature manga catastrophique avec fumée d’échec.',
      howTitle: 'Comment ça marche en 3 étapes',
      howSub: 'Conçu pour des fous rires immédiats entre amis, hors-ligne et sans compte.',
      step1Title: 'Choisis 2 combattants',
      step1Desc: 'Prends 2 selfies, importe depuis ta galerie ou teste nos portraits studio intégrés. Le Face Mesh 468 points détecte automatiquement yeux, nez, bouche et silhouette.',
      step2Title: 'Réussis « FUUU... SION... HA ! »',
      step2Desc: 'Verrouille les deux sphères de Ki dans l’anneau d’or sur 3 temps accélérés : vise 90 %+ pour la rareté UR Cosmique, ou rate ton coup pour une fusion comique !',
      step3Title: 'Studio, Carte 9:16 & Clash',
      step3Desc: 'Change d’aura, active le filtre Manga IA ou le Viseur Scouter, exporte la carte collector 1080×1920 et fais combattre tes fusions dans l’Arène de Clash en 3 manches !',
      techTitle: 'Architecture 100 % Locale & Transparente',
      techSub: 'Aucune promesse en l’air : toute l’IA tourne directement sur ton appareil.',
      tech1Title: '🔒 Zéro serveur photo & zéro sauvegarde cloud',
      tech1Desc: 'ML Kit Face Mesh (468 pts), ML Kit Selfie Segmentation et White-box CartoonGAN (TensorFlow Lite) s’exécutent localement sur Android. La sauvegarde cloud (allowBackup) est désactivée et aucune permission superflue n’est demandée.',
      tech2Title: '⚔️ Moteur de jeu déterministe 7 langues',
      tech2Desc: 'Raretés strictement monotones, 4 archétypes tactiques (Artilleur de Ki, Tank du Canapé, Éclair des Snacks, Farceur du Chaos) et Arène de Clash en 3 manches animées avec jauges de PV et palmarès V/D.',
      footerCopy: 'Ki-Fusion (com.kifusion.fusion_app) — Studio de fusion photo 100 % local.',
      archBlaster: 'Artilleur de Ki',
      archSpeed: 'Éclair des Snacks',
      archChaos: 'Farceur du Chaos',
      atkHeroTitle: '⚡ Rayon Kiko-Frigo',
      atkHeroDesc: 'Déclenche un faisceau d’énergie qui ouvre tous les frigos dans un rayon de 500m.',
      atkSplitTitle: '⚡ Final Flash de Batterie 1 %',
      atkSplitDesc: 'Libère une puissance divine pendant exactement 4 secondes avant de s’éteindre.',
      atkFailTitle: '⚡ Prout Stellaire Accidentel',
      atkFailDesc: 'Tente de charger son Ki pendant 3 épisodes mais ne produit qu’un nuage suspect.',
      weakHero: 'Ne peut pas résister à une promo -50 % sur les nuggets.',
      weakFail: 'Perd 90 % de son Ki dès qu’on prononce le mot « impôts ».',
      powerHero: 'PUISSANCE SCOUTER : PLUS DE 9 000 ! (14 820)',
      powerSplit: 'PUISSANCE SCOUTER : 8 420 unités de Ki',
      powerFail: 'PUISSANCE SCOUTER : 27 unités (Moins qu’un grille-pain)',
    },
    en: {
      pageTitle: 'Ki-Fusion — 100% On-Device Shonen Photo Fusion Studio',
      navHome: 'Home',
      navStudio: 'Live Studio',
      navModes: '4 Modes',
      navHow: 'How It Works',
      navPrivacy: 'Privacy',
      heroKicker: '⚡ 100% On-Device · Zero Servers · 7 Languages',
      heroTitle: 'Fuse 2 faces into a Shonen legend.',
      heroCopy: '468-point AI face mesh, local multi-band lighting, anime VFX auras, Manga AI filter, and a tactical 3-round Clash Arena — without a single photo ever leaving your device.',
      ctaPlay: 'Google Play (Android)',
      ctaTryStudio: 'Try Live Studio',
      ctaPrivacy: 'Privacy Policy',
      trustLocal: 'Zero cloud uploads',
      trustMesh: '468-pt Face Mesh + Cutout',
      trustLangs: 'FR · EN · ES · DE · IT · PT · JA',
      rarityUr: 'UR COSMIC',
      raritySsr: 'SSR LEGEND',
      rarityFailed: 'FAILED LOL',
      heroSync: '96% SYNC',
      scouterLabel: 'SCOUTER POWER',
      heroPower: 'OVER 9,000! (14,820)',
      studioTitle: 'Interactive Before / After Studio',
      studioSub: 'Drag the slider to compare the original studio portraits against real renders produced by the Ki-Fusion v1.1 engine.',
      tagOriginals: 'Originals A | B',
      tagFused: 'v1.1 Fusion',
      sliderLabel: 'Compare A|B ↔ Fusion',
      ctrlDuo: 'Studio Duo',
      ctrlMode: 'Fusion Mode',
      ctrlAura: 'Anime VFX Aura',
      ctrlFx: 'Special FX',
      modeChimera: 'Sacred Chimera',
      modeSplit: '50/50 Split',
      modeChubby: 'Failed: Chubby',
      modeSkinny: 'Failed: Noodle',
      auraGold: 'Super Gold',
      auraUltra: 'Ultra Blue',
      auraKaio: 'Kaio Crimson',
      auraEmerald: 'Legendary Green',
      fxManga: 'Manga AI Filter',
      fxScouter: 'Manga + Cyber Scouter',
      statCharisma: 'Charisma',
      statKi: 'Ki Control',
      statHunger: 'Appetite',
      statNap: 'Nap Instinct',
      weaknessLabel: 'Fatal Weakness',
      modesTitle: '4 Real Fusion Modes',
      modesSub: 'Fold-free 42-triangle mesh warping, luminance-protected YCbCr relighting, and silhouette-fitted anime VFX auras.',
      m1Badge: 'Perfect Dance',
      m2Badge: '50/50 Split',
      m3Badge: 'Sync < 50%',
      m4Badge: 'Sync < 50%',
      m1Desc: 'Warps 42 facial triangles to graft eyes, nose & smile onto the host portrait with natural lighting and blazing aura VFX.',
      m2Desc: 'Left half A / right half B aligned pixel-for-pixel along a glowing golden lightning rift.',
      m3Desc: 'Puffed cheeks, manga blush & anime sweat drop whenever your dance timing slips.',
      m4Desc: 'Hollowed cheeks and wide comic eyes wrapped in gloomy failure smoke.',
      howTitle: 'How It Works in 3 Steps',
      howSub: 'Built for instant laughs with friends — offline, zero accounts.',
      step1Title: 'Pick 2 Fighters',
      step1Desc: 'Snap 2 selfies, pick from your gallery, or test built-in studio portraits. 468-point Face Mesh automatically maps eyes, mouth, and silhouette.',
      step2Title: 'Nail "FUUU... SION... HA!"',
      step2Desc: 'Lock both Ki orbs inside the golden ring across 3 escalating beats: hit 90%+ for UR Cosmic rarity, or slip up for a hilarious failed fusion!',
      step3Title: 'Studio, 9:16 Card & Clash',
      step3Desc: 'Switch auras live, toggle Manga AI or Cyber Scouter, export your 1080×1920 collector card, and battle saved warriors in the 3-round Clash Arena!',
      techTitle: '100% On-Device & Transparent Architecture',
      techSub: 'No gimmicks — every neural model and renderer runs right on your device.',
      tech1Title: '🔒 Zero Photo Servers & No Cloud Backup',
      tech1Desc: 'ML Kit Face Mesh (468 pts), ML Kit Selfie Segmentation, and White-box CartoonGAN (TensorFlow Lite) execute locally on Android. Cloud backup (allowBackup) is disabled and unused storage/phone permissions are stripped.',
      tech2Title: '⚔️ Deterministic 7-Language Game Engine',
      tech2Desc: 'Strictly monotonic rarity tiers, 4 tactical archetypes (Ki Blaster, Couch Tank, Snack Speedster, Chaos Trickster), and an animated 3-round Clash Arena with HP gauges and W/L tracking.',
      footerCopy: 'Ki-Fusion (com.kifusion.fusion_app) — 100% on-device photo fusion studio.',
      archBlaster: 'Ki Blaster',
      archSpeed: 'Snack Speedster',
      archChaos: 'Chaos Trickster',
      atkHeroTitle: '⚡ Cosmic Fridge Beam',
      atkHeroDesc: 'Fires a blinding energy beam that raids every refrigerator within 500 meters.',
      atkSplitTitle: '⚡ 1% Battery Final Flash',
      atkSplitDesc: 'Unleashes godlike power for 4 dramatic seconds before shutting down.',
      atkFailTitle: '⚡ Accidental Stellar Toot',
      atkFailDesc: 'Powers up for 3 episodes only to release a deeply questionable puff.',
      weakHero: 'Completely defenseless against a 50%-off chicken nugget deal.',
      weakFail: 'Loses 90% of Ki the moment someone mentions "taxes".',
      powerHero: 'SCOUTER POWER: OVER 9,000! (14,820)',
      powerSplit: 'SCOUTER POWER: 8,420 Ki units',
      powerFail: 'SCOUTER POWER: 27 units (Weaker than a toaster)',
    },
    es: {
      pageTitle: 'Ki-Fusion — Estudio de Fusión Foto Shonen 100 % Local',
      navHome: 'Inicio',
      navStudio: 'Estudio Vivo',
      navModes: '4 Modos',
      navHow: 'Cómo funciona',
      navPrivacy: 'Privacidad',
      heroKicker: '⚡ 100 % Local en tu dispositivo · Cero servidores · 7 idiomas',
      heroTitle: 'Funde 2 rostros en leyenda Shonen.',
      heroCopy: 'Malla facial IA de 468 puntos, iluminación local, auras VFX anime, filtro Manga IA y Arena Clash táctica en 3 rondas — sin subir ni una sola foto.',
      ctaPlay: 'Google Play (Android)',
      ctaTryStudio: 'Probar Estudio Vivo',
      ctaPrivacy: 'Privacidad',
      trustLocal: 'Cero subidas a la nube',
      trustMesh: 'Face Mesh 468 pts + Recorte',
      trustLangs: 'FR · EN · ES · DE · IT · PT · JA',
      rarityUr: 'UR CÓSMICO',
      raritySsr: 'SSR LEYENDA',
      rarityFailed: 'FALLIDA LOL',
      heroSync: 'SINCRO 96 %',
      scouterLabel: 'PODER SCOUTER',
      heroPower: '¡MÁS DE 9 000! (14 820)',
      studioTitle: 'Estudio Interactivo Antes / Después',
      studioSub: 'Desliza la barra para comparar los retratos originales con los renders reales del motor v1.1 de Ki-Fusion.',
      tagOriginals: 'Originales A | B',
      tagFused: 'Fusión v1.1',
      sliderLabel: 'Comparar A|B ↔ Fusión',
      ctrlDuo: 'Dúo Estudio',
      ctrlMode: 'Modo de Fusión',
      ctrlAura: 'Aura VFX Anime',
      ctrlFx: 'Efectos Especiales',
      modeChimera: 'Quimera Sagrada',
      modeSplit: 'Split 50/50',
      modeChubby: 'Fallida: Regordete',
      modeSkinny: 'Fallida: Fideo',
      auraGold: 'Oro Guerrero',
      auraUltra: 'Azul Ultra',
      auraKaio: 'Rojo Kaio',
      auraEmerald: 'Verde Leyenda',
      fxManga: 'Filtro Manga (IA)',
      fxScouter: 'Manga + Visor Scouter',
      statCharisma: 'Carisma',
      statKi: 'Control Ki',
      statHunger: 'Apetito',
      statNap: 'Siesta',
      weaknessLabel: 'Debilidad Crítica',
      modesTitle: '4 Modos de Fusión Reales',
      modesSub: 'Malla de 42 triángulos sin pliegues, iluminación YCbCr protegida y auras anime ajustadas a tu silueta.',
      m1Badge: 'Baile perfecto',
      m2Badge: 'Split 50/50',
      m3Badge: 'Sincro < 50 %',
      m4Badge: 'Sincro < 50 %',
      m1Desc: 'Deforma 42 triángulos faciales para fundir ojos, nariz y sonrisa con luz natural y aura VFX.',
      m2Desc: 'Mitad izquierda A y mitad derecha B alineadas a lo largo de una grieta de energía dorada.',
      m3Desc: 'Mejillas infladas, rubor manga y gota de sudor cuando falla el ritmo.',
      m4Desc: 'Mejillas hundidas y ojos saltones envueltos en humo de fracaso cómico.',
      howTitle: 'Cómo funciona en 3 pasos',
      howSub: 'Diseñado para reír con amigos al instante, sin conexión y sin cuentas.',
      step1Title: 'Elige 2 luchadores',
      step1Desc: 'Saca 2 selfies, elige fotos de tu galería o prueba nuestros retratos de estudio. La malla de 468 puntos detecta el rostro al instante.',
      step2Title: 'Clava «FUUU... SIÓN... ¡HA!»',
      step2Desc: 'Bloquea las esferas de Ki en 3 tiempos acelerados: logra 90 %+ para UR Cósmico o falla para una transformación absurda.',
      step3Title: 'Estudio, Tarjeta 9:16 y Clash',
      step3Desc: 'Cambia de aura, activa Manga IA o Scouter, exporta tu tarjeta 1080×1920 y combate en 3 rondas en la Arena Clash.',
      techTitle: 'Arquitectura 100 % Local y Transparente',
      techSub: 'Toda la IA se ejecuta directamente en tu teléfono.',
      tech1Title: '🔒 Cero servidores de fotos y sin backup nube',
      tech1Desc: 'ML Kit Face Mesh (468 pts), Selfie Segmentation y CartoonGAN TFLite funcionan en local. allowBackup está desactivado y sin permisos innecesarios.',
      tech2Title: '⚔️ Motor determinista en 7 idiomas',
      tech2Desc: 'Rarezas monotónicas, 4 arquetipos tácticos y Arena Clash animada en 3 rondas con barras de PS e historial V/D.',
      footerCopy: 'Ki-Fusion (com.kifusion.fusion_app) — Estudio de fusión foto 100 % local.',
      archBlaster: 'Artillero de Ki',
      archSpeed: 'Rayo de Snacks',
      archChaos: 'Bromista del Caos',
      atkHeroTitle: '⚡ Rayo Kiko-Nevera',
      atkHeroDesc: 'Dispara un haz cegador que saquea todas las neveras en 500 metros.',
      atkSplitTitle: '⚡ Destello Final al 1 % de Batería',
      atkSplitDesc: 'Desata poder divino durante 4 segundos épicos antes de apagarse.',
      atkFailTitle: '⚡ Pum Estelar Accidental',
      atkFailDesc: 'Carga su Ki durante 3 episodios y solo suelta una nubecilla sospechosa.',
      weakHero: 'Totalmente indefenso ante una oferta de nuggets al 50 %.',
      weakFail: 'Pierde el 90 % de su Ki en cuanto alguien menciona «impuestos».',
      powerHero: 'PODER SCOUTER: ¡MÁS DE 9 000! (14 820)',
      powerSplit: 'PODER SCOUTER: 8 420 unidades de Ki',
      powerFail: 'PODER SCOUTER: 27 unidades (Menos que una tostadora)',
    },
    de: {
      pageTitle: 'Ki-Fusion — 100 % Lokales Shonen-Fotofusions-Studio',
      navHome: 'Start',
      navStudio: 'Live-Studio',
      navModes: '4 Modi',
      navHow: 'So geht’s',
      navPrivacy: 'Datenschutz',
      heroKicker: '⚡ 100 % Lokal auf deinem Gerät · Keine Server · 7 Sprachen',
      heroTitle: 'Verschmilz 2 Gesichter zur Shonen-Legende.',
      heroCopy: '468-Punkte-KI-Gesichts-Mesh, lokale Mehrbereichs-Beleuchtung, Anime-VFX-Auren, Manga-KI-Filter und taktische 3-Runden-Clash-Arena — ganz ohne Foto-Upload.',
      ctaPlay: 'Google Play (Android)',
      ctaTryStudio: 'Live-Studio testen',
      ctaPrivacy: 'Datenschutz',
      trustLocal: 'Kein Cloud-Upload',
      trustMesh: '468-Pkt. Face Mesh + Freistellung',
      trustLangs: 'FR · EN · ES · DE · IT · PT · JA',
      rarityUr: 'UR KOSMISCH',
      raritySsr: 'SSR LEGENDE',
      rarityFailed: 'FAIL LOL',
      heroSync: '96 % SYNCHRO',
      scouterLabel: 'SCOUTER-KRAFT',
      heroPower: 'ÜBER 9.000! (14.820)',
      studioTitle: 'Interaktives Vorher/Nachher-Studio',
      studioSub: 'Ziehe den Regler, um die Originalporträts direkt mit den echten v1.1-Renders von Ki-Fusion zu vergleichen.',
      tagOriginals: 'Originale A | B',
      tagFused: 'v1.1 Fusion',
      sliderLabel: 'Vergleich A|B ↔ Fusion',
      ctrlDuo: 'Studio-Duo',
      ctrlMode: 'Fusionsmodus',
      ctrlAura: 'Anime-VFX-Aura',
      ctrlFx: 'Spezialeffekte',
      modeChimera: 'Heilige Chimäre',
      modeSplit: '50/50 Split',
      modeChubby: 'Fail: Pummelig',
      modeSkinny: 'Fail: Spargel',
      auraGold: 'Krieger-Gold',
      auraUltra: 'Ultra-Blau',
      auraKaio: 'Kaio-Rot',
      auraEmerald: 'Legenden-Grün',
      fxManga: 'Manga KI-Filter',
      fxScouter: 'Manga + Cyber-Scouter',
      statCharisma: 'Charisma',
      statKi: 'Ki-Kontrolle',
      statHunger: 'Appetit',
      statNap: 'Nickerchen',
      weaknessLabel: 'Fatale Schwäche',
      modesTitle: '4 Echte Fusionsmodi',
      modesSub: 'Faltenfreies 42-Dreiecke-Mesh, geschützte YCbCr-Beleuchtung und silhouettengenaue Anime-Auren.',
      m1Badge: 'Perfekter Tanz',
      m2Badge: '50/50 Split',
      m3Badge: 'Synchro < 50 %',
      m4Badge: 'Synchro < 50 %',
      m1Desc: 'Verformt 42 Gesichtsdreiecke nahtlos mit natürlicher Hautbeleuchtung und epischer VFX-Aura.',
      m2Desc: 'Linke Hälfte A und rechte Hälfte B präzise an einem goldenen Energieriss vereint.',
      m3Desc: 'Pummelige Wangen, Manga-Erröten und Schweißtropfen bei verpatztem Timing.',
      m4Desc: 'Eingefallene Wangen und große Comic-Augen im komischen Pech-Rauch.',
      howTitle: 'In 3 Schritten zur Fusion',
      howSub: 'Gebaut für sofortige Lacher mit Freunden — offline und ohne Konto.',
      step1Title: '2 Kämpfer wählen',
      step1Desc: '2 Selfies knipsen, Galerie nutzen oder Studio-Porträts testen. Das 468-Punkte-Mesh erkennt Augen, Mund & Silhouette automatisch.',
      step2Title: '„FUUU... SION... HA!“ treffen',
      step2Desc: 'Sperre die Ki-Kugeln in 3 schneller werdenden Takten: 90 %+ bringt UR Kosmisch, darunter droht ein epischer Fail!',
      step3Title: 'Studio, 9:16-Karte & Clash',
      step3Desc: 'Auren wechseln, Manga-KI & Scouter aktivieren, 1080×1920-Karte exportieren und in der 3-Runden-Clash-Arena antreten.',
      techTitle: '100 % Lokale & Transparente Architektur',
      techSub: 'Jedes KI-Modell läuft direkt auf deinem Gerät.',
      tech1Title: '🔒 Keine Fotoserver & kein Cloud-Backup',
      tech1Desc: 'ML Kit Face Mesh (468 Pkt.), Selfie Segmentation und CartoonGAN TFLite laufen lokal. allowBackup ist deaktiviert und unnötige Berechtigungen entfernt.',
      tech2Title: '⚔️ Deterministische 7-Sprachen-Engine',
      tech2Desc: 'Monotone Seltenheitsstufen, 4 taktische Archetypen und animierte 3-Runden-Clash-Arena mit KP-Balken und S/N-Bilanz.',
      footerCopy: 'Ki-Fusion (com.kifusion.fusion_app) — 100 % lokales Fotofusions-Studio.',
      archBlaster: 'Ki-Schütze',
      archSpeed: 'Snack-Sprinter',
      archChaos: 'Chaos-Schelm',
      atkHeroTitle: '⚡ Kosmischer Kühlschrank-Strahl',
      atkHeroDesc: 'Feuert einen blendenden Strahl ab, der jeden Kühlschrank im Umkreis von 500 m plündert.',
      atkSplitTitle: '⚡ 1%-Akku-Final-Flash',
      atkSplitDesc: 'Entfesselt 4 dramatische Sekunden lang göttliche Power vor dem Abschalten.',
      atkFailTitle: '⚡ Versehentlicher Sternen-Pups',
      atkFailDesc: 'Lädt 3 Folgen lang Ki auf und erzeugt nur eine höchst verdächtige Wolke.',
      weakHero: 'Völlig wehrlos gegen 50 % Rabatt auf Chicken Nuggets.',
      weakFail: 'Verliert 90 % seines Ki, sobald das Wort „Steuern“ fällt.',
      powerHero: 'SCOUTER-KRAFT: ÜBER 9.000! (14.820)',
      powerSplit: 'SCOUTER-KRAFT: 8.420 Ki-Einheiten',
      powerFail: 'SCOUTER-KRAFT: 27 Einheiten (Schwächer als ein Toaster)',
    },
    it: {
      pageTitle: 'Ki-Fusion — Studio di Fusione Foto Shonen 100 % Locale',
      navHome: 'Home',
      navStudio: 'Studio Live',
      navModes: '4 Modalità',
      navHow: 'Come funziona',
      navPrivacy: 'Privacy',
      heroKicker: '⚡ 100 % Sul tuo dispositivo · Zero server · 7 lingue',
      heroTitle: 'Fondi 2 volti in una leggenda Shonen.',
      heroCopy: 'Mesh facciale IA a 468 punti, illuminazione locale, aure anime VFX, filtro Manga IA e Arena Clash tattica in 3 round — senza mai caricare una foto online.',
      ctaPlay: 'Google Play (Android)',
      ctaTryStudio: 'Prova Studio Live',
      ctaPrivacy: 'Privacy',
      trustLocal: 'Zero upload cloud',
      trustMesh: 'Face Mesh 468 pt + Scontorno',
      trustLangs: 'FR · EN · ES · DE · IT · PT · JA',
      rarityUr: 'UR COSMICO',
      raritySsr: 'SSR LEGGENDA',
      rarityFailed: 'FALLITA LOL',
      heroSync: 'SINCRO 96 %',
      scouterLabel: 'POTENZA SCOUTER',
      heroPower: 'OLTRE 9.000! (14.820)',
      studioTitle: 'Studio Interattivo Prima / Dopo',
      studioSub: 'Trascina il cursore per confrontare i ritratti originali con i veri render del motore v1.1 di Ki-Fusion.',
      tagOriginals: 'Originali A | B',
      tagFused: 'Fusione v1.1',
      sliderLabel: 'Confronta A|B ↔ Fusione',
      ctrlDuo: 'Duo Studio',
      ctrlMode: 'Modalità Fusione',
      ctrlAura: 'Aura VFX Anime',
      ctrlFx: 'Effetti Speciali',
      modeChimera: 'Chimera Sacra',
      modeSplit: 'Split 50/50',
      modeChubby: 'Fallita: Paffuto',
      modeSkinny: 'Fallita: Stecco',
      auraGold: 'Oro Guerriero',
      auraUltra: 'Blu Ultra',
      auraKaio: 'Rosso Kaio',
      auraEmerald: 'Verde Leggenda',
      fxManga: 'Filtro Manga (IA)',
      fxScouter: 'Manga + Visore Scouter',
      statCharisma: 'Carisma',
      statKi: 'Controllo Ki',
      statHunger: 'Appetito',
      statNap: 'Pisolino',
      weaknessLabel: 'Debolezza Fatale',
      modesTitle: '4 Vere Modalità di Fusione',
      modesSub: 'Mesh a 42 triangoli senza pieghe, illuminazione YCbCr protetta e aure anime adattate alla silhouette.',
      m1Badge: 'Danza perfetta',
      m2Badge: 'Split 50/50',
      m3Badge: 'Sincro < 50 %',
      m4Badge: 'Sincro < 50 %',
      m1Desc: 'Deforma 42 triangoli del volto per innestare occhi, naso e sorriso con luce naturale e aura VFX.',
      m2Desc: 'Metà sinistra A e metà destra B allineate lungo una fenditura di energia dorata.',
      m3Desc: 'Guance gonfie, rossore manga e goccia di sudore comica quando sbagli il ritmo.',
      m4Desc: 'Guance scavate e occhi sbarrati avvolti nel fumo del fallimento.',
      howTitle: 'Come funziona in 3 passi',
      howSub: 'Pensato per ridere subito con gli amici, offline e senza account.',
      step1Title: 'Scegli 2 combattenti',
      step1Desc: 'Scatta 2 selfie, carica dalla galleria o usa i ritratti studio. La mesh 468 punti rileva occhi, bocca e sagoma.',
      step2Title: 'Centra «FUUU... SION... HA!»',
      step2Desc: 'Blocca le sfere di Ki su 3 battiti accelerati: raggiungi 90 %+ per UR Cosmico o fallisci per una trasformazione esilarante!',
      step3Title: 'Studio, Carta 9:16 & Clash',
      step3Desc: 'Cambia aura, attiva Manga IA o Scouter, esporta la carta 1080×1920 e sfida gli amici nell’Arena Clash in 3 round!',
      techTitle: 'Architettura 100 % Locale e Trasparente',
      techSub: 'Ogni modello IA gira direttamente sul tuo dispositivo.',
      tech1Title: '🔒 Zero server foto e zero backup cloud',
      tech1Desc: 'ML Kit Face Mesh (468 pt), Selfie Segmentation e CartoonGAN TFLite lavorano in locale. allowBackup è disattivato e senza permessi superflui.',
      tech2Title: '⚔️ Motore deterministico in 7 lingue',
      tech2Desc: 'Rarità monotone, 4 archetipi tattici e Arena Clash animata in 3 round con barre PS e record V/S.',
      footerCopy: 'Ki-Fusion (com.kifusion.fusion_app) — Studio di fusione foto 100 % locale.',
      archBlaster: 'Cannoniere Ki',
      archSpeed: 'Lampo degli Snack',
      archChaos: 'Burlone del Caos',
      atkHeroTitle: '⚡ Raggio Kiko-Frigo',
      atkHeroDesc: 'Spara un raggio accecante che saccheggia ogni frigorifero entro 500 metri.',
      atkSplitTitle: '⚡ Final Flash all’1 % di Batteria',
      atkSplitDesc: 'Scatena un potere divino per 4 secondi epici prima di spegnersi.',
      atkFailTitle: '⚡ Sbuffo Stellare Accidentale',
      atkFailDesc: 'Carica il Ki per 3 episodi ma produce solo una nuvoletta sospetta.',
      weakHero: 'Completamente indifeso davanti a uno sconto del 50 % sui nuggets.',
      weakFail: 'Perde il 90 % del Ki appena qualcuno pronuncia la parola «tasse».',
      powerHero: 'POTENZA SCOUTER: OLTRE 9.000! (14.820)',
      powerSplit: 'POTENZA SCOUTER: 8.420 unità di Ki',
      powerFail: 'POTENZA SCOUTER: 27 unità (Meno di un tostapane)',
    },
    pt: {
      pageTitle: 'Ki-Fusion — Estúdio de Fusão de Fotos Shonen 100 % Local',
      navHome: 'Início',
      navStudio: 'Estúdio Vivo',
      navModes: '4 Modos',
      navHow: 'Como funciona',
      navPrivacy: 'Privacidade',
      heroKicker: '⚡ 100 % Local no seu aparelho · Zero servidor · 7 idiomas',
      heroTitle: 'Funda 2 rostos em uma lenda Shonen.',
      heroCopy: 'Malha facial IA de 468 pontos, iluminação local, auras anime VFX, filtro Mangá IA e Arena Clash tática em 3 rounds — sem nunca enviar suas fotos para a nuvem.',
      ctaPlay: 'Google Play (Android)',
      ctaTryStudio: 'Testar Estúdio Vivo',
      ctaPrivacy: 'Privacidade',
      trustLocal: 'Zero upload na nuvem',
      trustMesh: 'Face Mesh 468 pts + Recorte',
      trustLangs: 'FR · EN · ES · DE · IT · PT · JA',
      rarityUr: 'UR CÓSMICO',
      raritySsr: 'SSR LENDA',
      rarityFailed: 'FALHOU LOL',
      heroSync: 'SINCRO 96 %',
      scouterLabel: 'PODER SCOUTER',
      heroPower: 'MAIS DE 9.000! (14.820)',
      studioTitle: 'Estúdio Interativo Antes / Depois',
      studioSub: 'Arraste o controle para comparar os retratos originais com os renders reais do motor v1.1 do Ki-Fusion.',
      tagOriginals: 'Originais A | B',
      tagFused: 'Fusão v1.1',
      sliderLabel: 'Comparar A|B ↔ Fusão',
      ctrlDuo: 'Dupla Estúdio',
      ctrlMode: 'Modo de Fusão',
      ctrlAura: 'Aura VFX Anime',
      ctrlFx: 'Efeitos Especiais',
      modeChimera: 'Quimera Sagrada',
      modeSplit: 'Split 50/50',
      modeChubby: 'Falhou: Gorducho',
      modeSkinny: 'Falhou: Palito',
      auraGold: 'Ouro Guerreiro',
      auraUltra: 'Azul Ultra',
      auraKaio: 'Vermelho Kaio',
      auraEmerald: 'Verde Lenda',
      fxManga: 'Filtro Mangá (IA)',
      fxScouter: 'Mangá + Visor Scouter',
      statCharisma: 'Carisma',
      statKi: 'Controle Ki',
      statHunger: 'Apetite',
      statNap: 'Soneca',
      weaknessLabel: 'Fraqueza Crítica',
      modesTitle: '4 Modos de Fusão Reais',
      modesSub: 'Malha de 42 triângulos sem dobras, iluminação YCbCr protegida e auras ajustadas à silhueta.',
      m1Badge: 'Dança perfeita',
      m2Badge: 'Split 50/50',
      m3Badge: 'Sincro < 50 %',
      m4Badge: 'Sincro < 50 %',
      m1Desc: 'Deforma 42 triângulos faciais para fundir olhos, nariz e sorriso com iluminação natural e aura VFX.',
      m2Desc: 'Metade esquerda A e metade direita B alinhadas ao longo de uma fenda de energia dourada.',
      m3Desc: 'Bochechas inchadas, rubor mangá e gota de suor cômica quando o ritmo escapa.',
      m4Desc: 'Bochechas fundas e olhos arregalados envoltos na fumaça da falha.',
      howTitle: 'Como funciona em 3 passos',
      howSub: 'Feito para dar risada na hora com amigos, offline e sem conta.',
      step1Title: 'Escolha 2 lutadores',
      step1Desc: 'Tire 2 selfies, escolha da galeria ou teste os retratos de estúdio. A malha de 468 pontos mapeia rosto e silhueta.',
      step2Title: 'Acerte "FUUU... SÃO... HA!"',
      step2Desc: 'Trave as esferas de Ki em 3 batidas aceleradas: alcance 90 %+ para UR Cósmico ou erre para uma fusão hilária!',
      step3Title: 'Estúdio, Carta 9:16 e Clash',
      step3Desc: 'Troque auras ao vivo, ative Mangá IA ou Scouter, exporte sua carta 1080×1920 e batalhe em 3 rounds na Arena Clash.',
      techTitle: 'Arquitetura 100 % Local e Transparente',
      techSub: 'Toda a IA roda diretamente no seu celular.',
      tech1Title: '🔒 Zero servidor de fotos e sem backup nuvem',
      tech1Desc: 'ML Kit Face Mesh (468 pts), Selfie Segmentation e CartoonGAN TFLite rodam localmente. allowBackup desativado e sem permissões extras.',
      tech2Title: '⚔️ Motor determinístico em 7 idiomas',
      tech2Desc: 'Raridades monotônicas, 4 arquétipos táticos e Arena Clash animada em 3 rounds com barras de HP e placar V/D.',
      footerCopy: 'Ki-Fusion (com.kifusion.fusion_app) — Estúdio de fusão de fotos 100 % local.',
      archBlaster: 'Atirador de Ki',
      archSpeed: 'Raio dos Lanches',
      archChaos: 'Malandro do Caos',
      atkHeroTitle: '⚡ Raio Kiko-Geladeira',
      atkHeroDesc: 'Dispara um feixe cegante que assalta todas as geladeiras num raio de 500 metros.',
      atkSplitTitle: '⚡ Final Flash de Bateria 1 %',
      atkSplitDesc: 'Libera poder divino por 4 segundos épicos antes de desligar sozinho.',
      atkFailTitle: '⚡ Pum Estelar Acidental',
      atkFailDesc: 'Carrega o Ki por 3 episódios e só solta uma nuvenzinha suspeita.',
      weakHero: 'Completamente indefeso contra promoção de 50 % em nuggets.',
      weakFail: 'Perde 90 % do Ki assim que alguém fala a palavra "boletos".',
      powerHero: 'PODER SCOUTER: MAIS DE 9.000! (14.820)',
      powerSplit: 'PODER SCOUTER: 8.420 unidades de Ki',
      powerFail: 'PODER SCOUTER: 27 unidades (Menor que uma torradeira)',
    },
    ja: {
      pageTitle: 'Ki-Fusion — 100%端末内処理 少年漫画風顔フュージョン・スタジオ',
      navHome: 'ホーム',
      navStudio: 'ライブスタジオ',
      navModes: '4つのモード',
      navHow: '遊び方',
      navPrivacy: 'プライバシー',
      heroKicker: '⚡ 100%端末内処理・サーバー送信ゼロ・7言語対応',
      heroTitle: '2人の顔を少年漫画の伝説戦士へ。',
      heroCopy: '468点AIフェイスメッシュ、自然なライティング補正、アニメ風オーラVFX、漫画風AIフィルター、3本勝負バトルアリーナまで完全オフラインで完結。',
      ctaPlay: 'Google Play（Android）',
      ctaTryStudio: 'ライブスタジオを試す',
      ctaPrivacy: 'プライバシーポリシー',
      trustLocal: 'クラウド送信ゼロ',
      trustMesh: '468点メッシュ＋人物切り抜き',
      trustLangs: 'FR · EN · ES · DE · IT · PT · JA',
      rarityUr: 'UR コスミック',
      raritySsr: 'SSR 伝説',
      rarityFailed: '大失敗ｗ',
      heroSync: 'シンクロ 96%',
      scouterLabel: 'スカウター戦闘力',
      heroPower: '戦闘力 9,000超え！（14,820）',
      studioTitle: 'インタラクティブ比較スタジオ',
      studioSub: 'スライダーを動かして元の顔写真とKi-Fusion v1.1エンジンの実際の合成結果を比較できます。',
      tagOriginals: '元画像 A | B',
      tagFused: 'v1.1 融合',
      sliderLabel: '比較 A|B ↔ 融合',
      ctrlDuo: 'スタジオ・ペア',
      ctrlMode: '融合モード',
      ctrlAura: 'アニメVFXオーラ',
      ctrlFx: '特殊エフェクト',
      modeChimera: '完璧キメラ',
      modeSplit: '50/50分割',
      modeChubby: '失敗：ぽっちゃり',
      modeSkinny: '失敗：ガリガリ',
      auraGold: '超ゴールド',
      auraUltra: '極ブルー',
      auraKaio: '界王レッド',
      auraEmerald: '伝説グリーン',
      fxManga: '漫画風AIフィルター',
      fxScouter: '漫画＋スカウター',
      statCharisma: 'カリスマ',
      statKi: '気コントロール',
      statHunger: '食欲',
      statNap: '昼寝本能',
      weaknessLabel: '致命的な弱点',
      modesTitle: '4つの本格フュージョン・モード',
      modesSub: '歪みのない42三角形メッシュ、保護YCbCr照明補正、シルエット密着オーラ合成。',
      m1Badge: 'ダンス成功',
      m2Badge: '50/50分割',
      m3Badge: 'シンクロ < 50%',
      m4Badge: 'シンクロ < 50%',
      m1Desc: '42の顔三角形を正確に変形し、目・鼻・笑顔を自然なライティングとオーラVFXで融合します。',
      m2Desc: '左半分Aと右半分Bを黄金のエネルギー亀裂に沿ってミリ単位で合成します。',
      m3Desc: 'タイミングがズレるとほっぺが膨らみ、漫画風の汗マークが出現する爆笑失敗形態！',
      m4Desc: '頬がこけて目が飛び出す、お約束のガリガリ失敗形態（失敗スモーク付き）。',
      howTitle: '3ステップで即フュージョン',
      howSub: 'アカウント登録なし・完全オフラインで友達とすぐ盛り上がれます。',
      step1Title: '戦士を2人選ぶ',
      step1Desc: '自撮り・写真フォルダ・内蔵スタジオ人物から2人を選択。468点メッシュが顔と輪郭を自動認識します。',
      step2Title: '「フュー…ジョン…ハッ！」',
      step2Desc: '加速する3拍子で気の玉を黄金の輪にロック！90%以上でURコスミック、失敗すると爆笑変化！',
      step3Title: 'スタジオ・9:16カード・バトル',
      step3Desc: 'オーラや漫画AI・スカウターを切替え、1080×1920カード出力や3本勝負バトルアリーナを楽しめます。',
      techTitle: '100%オンデバイス＆透明な設計',
      techSub: 'すべてのAIモデルがお使いの端末内で完結します。',
      tech1Title: '🔒 写真サーバー送信ゼロ＆クラウドバックアップ無効',
      tech1Desc: 'ML Kit 468点メッシュ、人物セグメンテーション、CartoonGAN TFLiteがすべてローカル動作。allowBackup無効化＆不要な権限を完全削除済み。',
      tech2Title: '⚔️ 7言語完全対応・決定論ゲームエンジン',
      tech2Desc: '一貫したレアリティ曲線、4つの属性タイプ相性、HPゲージ付き3本勝負アニメーション・バトルを搭載。',
      footerCopy: 'Ki-Fusion (com.kifusion.fusion_app) — 100%端末内フォトフュージョン。',
      archBlaster: '気弾アタッカー',
      archSpeed: 'おやつ音速ランナー',
      archChaos: 'カオス・トリックスター',
      atkHeroTitle: '⚡ 宇宙冷蔵庫ビーム',
      atkHeroDesc: '半径500m以内のすべての冷蔵庫を強制オープンする眩い気功波を放つ。',
      atkSplitTitle: '⚡ 充電1%ファイナルフラッシュ',
      atkSplitDesc: '電源が落ちる直前の4秒間だけ神レベルの閃光を解き放つ捨て身の技。',
      atkFailTitle: '⚡ うっかり星間ガス噴射',
      atkFailDesc: '3話かけて気を溜めた結果、非常に気まずい小さな煙しか出なかった。',
      weakHero: 'からあげ半額シールの前では一切の防御力を失う。',
      weakFail: '「確定申告」と聞いた瞬間に戦闘力の90%を失う。',
      powerHero: 'スカウター戦闘力：9,000超え！（14,820）',
      powerSplit: 'スカウター戦闘力：8,420 Ki',
      powerFail: 'スカウター戦闘力：27（トースター未満）',
    },
  };

  let currentLang = 'fr';
  const studioState = {
    duo: 'kenji_lucas',
    mode: 'chimera',
    aura: 'gold',
    manga: false,
    scouter: false,
    splitPct: 35,
  };

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get('lang') || '').toLowerCase().slice(0, 2);
    if (SUPPORTED_LANGS.includes(q)) return q;
    try {
      const saved = (localStorage.getItem('kifusion_site_lang') || '').slice(0, 2);
      if (SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (_) {}
    const nav = (navigator.language || 'fr').toLowerCase().slice(0, 2);
    return SUPPORTED_LANGS.includes(nav) ? nav : 'en';
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : 'en';
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem('kifusion_site_lang', currentLang);
    } catch (_) {}

    const dict = I18N[currentLang] || I18N.en;
    if (dict.pageTitle && document.getElementById('studio')) {
      document.title = dict.pageTitle;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.lang-bar button').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
    });

    // Privacy page language blocks (FR full text for FR, EN full text for others + localized notice)
    const frBlock = document.querySelector('[data-lang-block="fr"]');
    const enBlock = document.querySelector('[data-lang-block="en"]');
    if (frBlock && enBlock) {
      const showFr = currentLang === 'fr';
      frBlock.hidden = !showFr;
      enBlock.hidden = showFr;
    }

    renderStudio();
  }

  function resolveStudioImage() {
    if (studioState.duo === 'maya_enzo') {
      return './assets/fusion_maya_enzo.png';
    }
    if (studioState.scouter) {
      return './assets/fusion_manga_emerald.png';
    }
    if (studioState.manga) {
      return './assets/fusion_manga_gold.png';
    }
    if (studioState.mode === 'chubby') return './assets/fusion_chubby.png';
    if (studioState.mode === 'skinny') return './assets/fusion_skinny.png';
    if (studioState.mode === 'split') {
      return studioState.aura === 'gold'
        ? './assets/fusion_split_gold.png'
        : './assets/fusion_split.png';
    }
    switch (studioState.aura) {
      case 'ultra':
        return './assets/fusion_chimera_ultra.png';
      case 'kaio':
        return './assets/fusion_chimera_kaio.png';
      case 'emerald':
        return './assets/fusion_chimera_emerald.png';
      default:
        return './assets/fusion_chimera.png';
    }
  }

  function setSliderPercent(pct) {
    studioState.splitPct = Math.max(0, Math.min(100, pct));
    const before = document.getElementById('compareBefore');
    const divider = document.getElementById('compareDivider');
    const range = document.getElementById('compareRange');
    if (before) {
      before.style.clipPath = `inset(0 ${100 - studioState.splitPct}% 0 0)`;
    }
    if (divider) {
      divider.style.left = `${studioState.splitPct}%`;
    }
    if (range) {
      range.value = String(Math.round(studioState.splitPct));
    }
  }

  function renderStudio() {
    const afterImg = document.getElementById('studioAfterImg');
    if (!afterImg) return;

    const dict = I18N[currentLang] || I18N.en;
    const origA = document.getElementById('studioOrigA');
    const origB = document.getElementById('studioOrigB');
    if (studioState.duo === 'maya_enzo') {
      origA.src = './assets/demo_maya.jpg';
      origB.src = './assets/demo_enzo.jpg';
    } else {
      origA.src = './assets/demo_a.jpg';
      origB.src = './assets/demo_b.jpg';
    }

    afterImg.src = resolveStudioImage();

    const isKenji = studioState.duo === 'kenji_lucas';
    const isFailed = isKenji && !studioState.manga && !studioState.scouter &&
      (studioState.mode === 'chubby' || studioState.mode === 'skinny');
    const isSplit = isKenji && !studioState.manga && !studioState.scouter &&
      studioState.mode === 'split';

    document.querySelectorAll('#duoChips .chip').forEach((b) => {
      b.classList.toggle('active', b.dataset.duo === studioState.duo);
    });
    document.querySelectorAll('#modeChips .chip').forEach((b) => {
      b.disabled = !isKenji;
      b.classList.toggle('active', isKenji && b.dataset.mode === studioState.mode);
    });
    document.querySelectorAll('#auraChips .chip').forEach((b) => {
      const auraAllowed = isKenji && !isFailed &&
        (studioState.mode === 'chimera' ||
          (studioState.mode === 'split' && (b.dataset.aura === 'gold' || b.dataset.aura === 'kaio')));
      b.disabled = !auraAllowed;
      b.classList.toggle('active', auraAllowed && b.dataset.aura === studioState.aura);
    });

    const mangaBtn = document.getElementById('mangaToggle');
    const scouterBtn = document.getElementById('scouterToggle');
    if (mangaBtn) {
      mangaBtn.disabled = !isKenji;
      mangaBtn.classList.toggle('active', isKenji && studioState.manga);
    }
    if (scouterBtn) {
      scouterBtn.disabled = !isKenji;
      scouterBtn.classList.toggle('active', isKenji && studioState.scouter);
    }

    const nameEl = document.getElementById('studioName');
    const rarityEl = document.getElementById('studioRarity');
    const archEl = document.getElementById('studioArch');
    const powerEl = document.getElementById('studioPower');
    const atkTitleEl = document.getElementById('studioAttackTitle');
    const atkDescEl = document.getElementById('studioAttackDesc');
    const weakEl = document.getElementById('studioWeakness');

    const stats = isFailed
      ? [24, 14, 92, 95]
      : isSplit
      ? [85, 88, 79, 64]
      : isKenji
      ? [91, 96, 84, 58]
      : [95, 93, 76, 61];

    nameEl.textContent = isKenji
      ? (isFailed ? 'KENLOU' : isSplit ? 'LUCKEN' : 'KENLUC')
      : 'MAYZO';
    rarityEl.textContent = isFailed
      ? dict.rarityFailed
      : isSplit
      ? dict.raritySsr
      : dict.rarityUr;
    rarityEl.className = 'badge ' + (isFailed ? 'badge-pink' : isSplit ? 'badge-orange' : 'badge-gold');
    archEl.textContent = isFailed
      ? dict.archChaos
      : isSplit
      ? dict.archSpeed
      : dict.archBlaster;
    powerEl.textContent = isFailed
      ? dict.powerFail
      : isSplit
      ? dict.powerSplit
      : dict.powerHero;
    atkTitleEl.textContent = isFailed
      ? dict.atkFailTitle
      : isSplit
      ? dict.atkSplitTitle
      : dict.atkHeroTitle;
    atkDescEl.textContent = isFailed
      ? dict.atkFailDesc
      : isSplit
      ? dict.atkSplitDesc
      : dict.atkHeroDesc;
    weakEl.textContent = isFailed ? dict.weakFail : dict.weakHero;

    const pairs = [
      ['valChar', 'barChar', stats[0]],
      ['valKi', 'barKi', stats[1]],
      ['valHunger', 'barHunger', stats[2]],
      ['valNap', 'barNap', stats[3]],
    ];
    for (const [valId, barId, val] of pairs) {
      const vEl = document.getElementById(valId);
      const bEl = document.getElementById(barId);
      if (vEl) vEl.textContent = String(val);
      if (bEl) bEl.style.width = `${val}%`;
    }
  }

  function wireStudio() {
    document.querySelectorAll('.lang-bar button').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
    });

    document.querySelectorAll('#duoChips .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        studioState.duo = btn.dataset.duo;
        if (studioState.duo === 'maya_enzo') {
          studioState.manga = false;
          studioState.scouter = false;
        }
        renderStudio();
      });
    });

    document.querySelectorAll('#modeChips .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        studioState.mode = btn.dataset.mode;
        studioState.manga = false;
        studioState.scouter = false;
        if (studioState.mode === 'split' && studioState.aura !== 'gold' && studioState.aura !== 'kaio') {
          studioState.aura = 'kaio';
        }
        renderStudio();
      });
    });

    document.querySelectorAll('#auraChips .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        studioState.aura = btn.dataset.aura;
        studioState.manga = false;
        studioState.scouter = false;
        renderStudio();
      });
    });

    const mangaBtn = document.getElementById('mangaToggle');
    const scouterBtn = document.getElementById('scouterToggle');
    if (mangaBtn) {
      mangaBtn.addEventListener('click', () => {
        studioState.manga = !studioState.manga;
        if (studioState.manga) {
          studioState.scouter = false;
          studioState.mode = 'chimera';
          studioState.aura = 'gold';
        }
        renderStudio();
      });
    }
    if (scouterBtn) {
      scouterBtn.addEventListener('click', () => {
        studioState.scouter = !studioState.scouter;
        if (studioState.scouter) {
          studioState.manga = false;
          studioState.mode = 'chimera';
          studioState.aura = 'emerald';
        }
        renderStudio();
      });
    }

    const range = document.getElementById('compareRange');
    if (range) {
      range.addEventListener('input', (e) => setSliderPercent(Number(e.target.value)));
    }

    const stage = document.getElementById('compareStage');
    if (stage) {
      let dragging = false;
      const updateFromEvent = (clientX) => {
        const rect = stage.getBoundingClientRect();
        if (rect.width <= 0) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setSliderPercent(pct);
      };
      stage.addEventListener('pointerdown', (e) => {
        dragging = true;
        stage.setPointerCapture(e.pointerId);
        updateFromEvent(e.clientX);
      });
      stage.addEventListener('pointermove', (e) => {
        if (dragging) updateFromEvent(e.clientX);
      });
      stage.addEventListener('pointerup', () => {
        dragging = false;
      });
      stage.addEventListener('pointercancel', () => {
        dragging = false;
      });
    }

    setSliderPercent(studioState.splitPct);
  }

  document.addEventListener('DOMContentLoaded', () => {
    wireStudio();
    applyLanguage(detectInitialLang());
  });
})();
