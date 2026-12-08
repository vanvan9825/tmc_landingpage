import { IMAGES, type ServiceOption } from './site';

export type ProjectCategory =
  | 'Static Pile Load Testing'
  | 'PDA Dynamic Pile Testing'
  | 'Crosshole Sonic Logging (CHUM)'
  | 'Pile Integrity Testing (PIT)';

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  serviceOption: ServiceOption;
  location: string;
  image: string;
  imageAlt: string;
  galleryImages: Array<{ src: string; alt: string; caption: string }>;
  summary: string;
  overview: string;
  scopeOfWork: string[];
  methodsUsed: string;
  pileSpec: string;
  maxTestLoad: string;
  standardRef: string;
  relatedSlugs: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'industrial-manufacturing-complex-bac-ninh',
    title: 'VSIP Industrial Manufacturing Complex — Foundation Pile Verification',
    category: 'Static Pile Load Testing',
    serviceOption: 'Static Pile Load Testing',
    location: 'Tu Son, Bac Ninh Province',
    image: IMAGES.heroPileTesting,
    imageAlt: 'Static pile load testing rig on industrial manufacturing site',
    galleryImages: [
      {
        src: IMAGES.aboutTeamSite,
        alt: 'TMC engineers inspecting gauges and settlement charts on site',
        caption: 'Field engineers verifying dial gauge settlement logs',
      },
      {
        src: IMAGES.projectIndustrialPark,
        alt: 'Industrial complex foundation pile grid',
        caption: 'Precast foundation pile caps across production hall bays',
      },
    ],
    summary:
      'Axial compression static pile load verification using calibrated hydraulic jacks and kentledge reaction system.',
    overview:
      'TMC – Construction Testing and Inspection Consulting Joint Stock Company was commissioned to conduct independent foundation pile bearing capacity verification prior to structural steel erection for a 14-hectare precision manufacturing facility.',
    scopeOfWork: [
      'Mobilization and setup of calibrated steel reaction beams, concrete kentledge counterweight blocks, and 800-ton hydraulic jacking assembly.',
      'Execution of Static Pile Load Testing under axial compression with multi-stage load-settlement monitoring per TCVN 9393:2012.',
      'Complementary low-strain integrity verification (PIT) and LAS-XD 1381 concrete core compressive strength testing.',
    ],
    methodsUsed: 'Static Pile Load Testing, PDA, PIT',
    pileSpec: 'PHC D600 Precast Spun Concrete Piles · 32 m Length',
    maxTestLoad: '4,800 kN Axial Compression (200% Design Load)',
    standardRef: 'TCVN 9393:2012 · LAS-XD 1381',
    relatedSlugs: ['logistics-warehouse-hub-hai-phong', 'commercial-residential-tower-hanoi'],
  },
  {
    slug: 'logistics-warehouse-hub-hai-phong',
    title: 'Dinh Vu Logistics & Cold Storage Hub',
    category: 'PDA Dynamic Pile Testing',
    serviceOption: 'PDA Dynamic Pile Testing',
    location: 'Hai An District, Hai Phong City',
    image: IMAGES.projectIndustrialPark,
    imageAlt: 'Logistics and warehouse hub pile foundation grid',
    galleryImages: [
      {
        src: IMAGES.equipmentPdaChum,
        alt: 'PDA analyzer and dynamic strain transducers',
        caption: 'PDA-8G waveform acquisition during driving verification',
      },
      {
        src: IMAGES.heroPileTesting,
        alt: 'Verification load setup on site',
        caption: 'Cross-correlation check with static reference pile',
      },
    ],
    summary:
      'High-strain dynamic pile testing (PDA) to evaluate bearing capacity and driving energy on precast concrete piles.',
    overview:
      'For the high-bay automated logistics center in Dinh Vu Economic Zone, TMC deployed high-strain dynamic pile testing (PDA) to validate hammer energy transfer, driving stresses, and mobilized soil resistance across 42 production piles.',
    scopeOfWork: [
      'Installation of calibrated strain transducers and piezoelectric accelerometers 1.5 diameters below pile head.',
      'Real-time force-velocity waveform capture and CAPWAP signal matching analysis under diesel hammer impact.',
      'Correlation of dynamic capacity estimates against project geotechnical borehole logs.',
    ],
    methodsUsed: 'PDA Dynamic Pile Testing, CAPWAP Analysis',
    pileSpec: 'Square Precast RC Piles 400×400 mm · 28 m Length',
    maxTestLoad: '3,200 kN Mobilized Capacity',
    standardRef: 'ASTM D4945 · TCVN 11321:2016',
    relatedSlugs: ['industrial-manufacturing-complex-bac-ninh', 'energy-substation-quang-ninh'],
  },
  {
    slug: 'commercial-residential-tower-hanoi',
    title: 'Westgate Commercial & Residential Tower',
    category: 'Crosshole Sonic Logging (CHUM)',
    serviceOption: 'Crosshole Sonic Logging (CHUM)',
    location: 'Cau Giay District, Hanoi',
    image: IMAGES.aboutTeamSite,
    imageAlt: 'Deep bored pile reinforcement cages and CHUM testing review',
    galleryImages: [
      {
        src: IMAGES.equipmentPdaChum,
        alt: 'CHUM ultrasonic winch reels and transducers',
        caption: 'Crosshole ultrasonic transducer reels prepared for logging',
      },
      {
        src: IMAGES.labLasxd1381,
        alt: 'LAS-XD 1381 concrete cylinder verification',
        caption: 'Concrete grade verification at LAS-XD 1381 laboratory',
      },
    ],
    summary:
      'Ultrasonic crosshole sonic logging (CHUM) across deep bored piles to verify concrete homogeneity and shaft quality.',
    overview:
      'Supporting a 38-story mixed-use tower with three basement levels in western Hanoi, TMC performed Crosshole Sonic Logging (CHUM) and deep static compression testing on large-diameter bored cast-in-situ piles socketed into dense gravel.',
    scopeOfWork: [
      'Multi-profile ultrasonic pulse velocity scanning across 4 to 6 steel access tubes per bored pile.',
      'Identification and 3D tomographic mapping of concrete arrival time and energy attenuation along 58 m shafts.',
      'Full-scale Static Pile Load Testing on sacrificial test piles up to 250% working load.',
    ],
    methodsUsed: 'Crosshole Sonic Logging (CHUM), Static Pile Load Testing',
    pileSpec: 'Bored Cast-in-Situ Piles D1200–D1500 · 58 m Depth',
    maxTestLoad: '18,500 kN (Anchor Reaction Frame)',
    standardRef: 'TCVN 9396:2012 · LAS-XD 1381',
    relatedSlugs: ['transport-infrastructure-bridge-pier', 'industrial-manufacturing-complex-bac-ninh'],
  },
  {
    slug: 'transport-infrastructure-bridge-pier',
    title: 'Red River Corridor Viaduct & Bridge Pier Foundations',
    category: 'Pile Integrity Testing (PIT)',
    serviceOption: 'Pile Integrity Testing (PIT)',
    location: 'Long Bien – Gia Lam, Hanoi',
    image: IMAGES.projectBridgeInfra,
    imageAlt: 'Transport infrastructure viaduct and bridge pier foundations',
    galleryImages: [
      {
        src: IMAGES.equipmentPdaChum,
        alt: 'Field integrity testing instruments',
        caption: 'Low-strain sonic echo and ultrasonic logging instruments',
      },
      {
        src: IMAGES.labLasxd1381,
        alt: 'Concrete core compression testing in LAS-XD 1381 lab',
        caption: 'Laboratory compression testing of bridge pier concrete cores',
      },
    ],
    summary:
      'Low-strain sonic echo integrity testing (PIT) combined with LAS-XD 1381 concrete quality inspection.',
    overview:
      'TMC executed rapid non-destructive Pile Integrity Testing (PIT) and LAS-XD 1381 structural materials compliance testing across 18 river-crossing bridge piers and approach viaduct abutments.',
    scopeOfWork: [
      'Pile head surface grinding and low-strain impact wave reflection analysis on 160 abutment and approach piles.',
      'Crosshole sonic logging on primary river pier bored shafts prior to pile cap pouring.',
      'LAS-XD 1381 tensile testing of reinforcing steel couplers and flexural strength verification of bridge deck concrete.',
    ],
    methodsUsed: 'Pile Integrity Testing (PIT), CHUM, Lab Testing',
    pileSpec: 'Bored Piles D1000 & D1500 · 45–62 m Depth',
    maxTestLoad: '14,000 kN Design Verification',
    standardRef: 'TCVN 9397:2012 · ASTM D5882',
    relatedSlugs: ['commercial-residential-tower-hanoi', 'public-facility-civic-center'],
  },
  {
    slug: 'public-facility-civic-center',
    title: 'Provincial Civic & Exhibition Center Foundation',
    category: 'Static Pile Load Testing',
    serviceOption: 'Static Pile Load Testing',
    location: 'Ha Long City, Quang Ninh Province',
    image: IMAGES.heroPileTesting,
    imageAlt: 'Static pile load testing reaction frame setup',
    galleryImages: [
      {
        src: IMAGES.aboutTeamSite,
        alt: 'Engineers monitoring digital settlement sensors',
        caption: 'Continuous automated settlement monitoring during 24-hour hold stage',
      },
      {
        src: IMAGES.labLasxd1381,
        alt: 'LAS-XD 1381 laboratory testing',
        caption: 'Accredited soil and concrete verification',
      },
    ],
    summary:
      'Static load testing on foundation piles using reaction pile anchor frames and digital settlement monitoring.',
    overview:
      'Commissioned for a coastal civic exhibition complex situated over variable marine clay and weathered sandstone strata, TMC delivered precision static axial compression and tension uplift load tests.',
    scopeOfWork: [
      'Design and assembly of 4-pile anchor reaction beam truss capable of 9,000 kN reaction resistance.',
      'Automated displacement transducer logging at 4 orthogonal reference beams to eliminate thermal drift.',
      'Compilation of load-settlement curves and residual rebound analysis for final foundation acceptance.',
    ],
    methodsUsed: 'Static Pile Load Testing (Compression & Tension)',
    pileSpec: 'Bored Piles D1000 · 38 m Depth',
    maxTestLoad: '8,400 kN Axial Compression',
    standardRef: 'TCVN 9393:2012 · LAS-XD 1381',
    relatedSlugs: ['industrial-manufacturing-complex-bac-ninh', 'energy-substation-quang-ninh'],
  },
  {
    slug: 'energy-substation-quang-ninh',
    title: '220kV Coastal Substation & Heavy Transformer Pads',
    category: 'Crosshole Sonic Logging (CHUM)',
    serviceOption: 'Crosshole Sonic Logging (CHUM)',
    location: 'Cam Pha, Quang Ninh Province',
    image: IMAGES.equipmentPdaChum,
    imageAlt: 'CHUM and PDA field diagnostic equipment',
    galleryImages: [
      {
        src: IMAGES.projectIndustrialPark,
        alt: 'Substation foundation civil works',
        caption: 'Transformer pad pile grid under inspection',
      },
      {
        src: IMAGES.aboutTeamSite,
        alt: 'Site engineering team checking logs',
        caption: 'QA review with supervision consultant',
      },
    ],
    summary:
      'Combined CHUM sonic logging and PIT verification for heavy equipment foundation bored piles.',
    overview:
      'To guarantee zero differential settlement beneath high-voltage transformer pads and transmission gantries, TMC conducted full ultrasonic shaft logging and dynamic verification.',
    scopeOfWork: [
      '100% Crosshole Sonic Logging (CHUM) coverage on transformer foundation bored piles.',
      'Low-strain PIT screening across auxiliary control building and perimeter gantry foundations.',
      'Soil compaction, aggregate sieve, and concrete strength certification via LAS-XD 1381.',
    ],
    methodsUsed: 'Crosshole Sonic Logging (CHUM), PIT, Lab Testing',
    pileSpec: 'Bored Piles D800 · 30 m Depth',
    maxTestLoad: '5,200 kN Design Load Verification',
    standardRef: 'TCVN 9396:2012 · TCVN 9397:2012',
    relatedSlugs: ['logistics-warehouse-hub-hai-phong', 'transport-infrastructure-bridge-pier'],
  },
];

export const PROJECT_CATEGORIES: ReadonlyArray<'all' | ProjectCategory> = [
  'all',
  'Static Pile Load Testing',
  'PDA Dynamic Pile Testing',
  'Crosshole Sonic Logging (CHUM)',
  'Pile Integrity Testing (PIT)',
];
