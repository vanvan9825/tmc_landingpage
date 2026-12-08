import { IMAGES } from './site';

export type NewsCategory =
  | 'Company Activities'
  | 'Construction Projects'
  | 'Construction Industry News'
  | 'Company Announcements';

export interface NewsArticle {
  slug: string;
  title: string;
  category: NewsCategory;
  date: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  summary: string;
  paragraphs: string[];
  subheading: string;
  secondaryParagraphs: string[];
  supportingImages: Array<{ src: string; alt: string }>;
  relatedSlugs: string[];
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'static-pile-load-testing-verification-standards',
    title: 'Static Pile Load Testing: Key Verification Standards for Deep Foundations',
    category: 'Company Activities',
    date: '2026-11-24',
    featured: true,
    image: IMAGES.heroPileTesting,
    imageAlt: 'Static Pile Load Testing setup with kentledge reaction blocks',
    summary:
      'Direct axial compression load testing remains the benchmark for verifying pile bearing capacity. Explore how TMC executes kentledge and reaction-pile tests with calibrated hydraulic instrumentation.',
    paragraphs: [
      'Static Pile Load Testing is the most direct and reliable method for verifying the actual axial bearing capacity and settlement behavior of foundation piles prior to superstructure construction.',
      'At TMC – Construction Testing and Inspection Consulting Joint Stock Company, our engineering teams execute static load tests using calibrated hydraulic jacks, reaction beams, and kentledge or anchor pile systems under strict quality supervision in accordance with TCVN 9393:2012.',
    ],
    subheading: 'Integrating Static Testing with PDA, CHUM & PIT',
    secondaryParagraphs: [
      'While Static Pile Load Testing confirms ultimate load-settlement performance on selected test piles, combining it with PDA Dynamic Pile Testing, Crosshole Sonic Logging (CHUM), and Pile Integrity Testing (PIT) enables comprehensive quality assurance across the entire foundation grid.',
      'Every test report issued by TMC undergoes independent technical review and calibration traceability through our LAS-XD 1381 accredited laboratory, giving project owners and supervision consultants audit-ready documentation.',
    ],
    supportingImages: [
      {
        src: IMAGES.aboutTeamSite,
        alt: 'TMC engineers inspecting pile gauges on site',
      },
      {
        src: IMAGES.labLasxd1381,
        alt: 'LAS-XD 1381 laboratory calibration and concrete testing',
      },
    ],
    relatedSlugs: [
      'combining-pda-chum-pit-pile-quality-control',
      'las-xd-1381-annual-calibration-audit',
    ],
  },
  {
    slug: 'combining-pda-chum-pit-pile-quality-control',
    title: 'Combining PDA, CHUM & PIT for Comprehensive Pile Quality Control',
    category: 'Construction Projects',
    date: '2026-11-12',
    image: IMAGES.equipmentPdaChum,
    imageAlt: 'PDA dynamic testing analyzer and CHUM ultrasonic reels',
    summary:
      'How non-destructive sonic logging and dynamic testing complement static load verification on large sites.',
    paragraphs: [
      'Large industrial parks and high-rise developments frequently involve hundreds of deep piles spanning varying geological layers. Relying solely on a small percentage of static load tests can leave blind spots in shaft concrete continuity.',
      'By pairing Crosshole Sonic Logging (CHUM) and low-strain Pile Integrity Testing (PIT) for rapid structural screening with PDA high-strain dynamic testing, engineers gain both full-grid integrity coverage and reliable capacity estimates.',
    ],
    subheading: 'Field Workflow & Turnaround Efficiency',
    secondaryParagraphs: [
      'TMC deploys synchronized field crews equipped with PDA-8G analyzers and multi-channel CHUM winches so testing proceeds in step with foundation construction without delaying pile cap excavation.',
    ],
    supportingImages: [
      {
        src: IMAGES.projectIndustrialPark,
        alt: 'Industrial foundation pile caps ready for structural inspection',
      },
      {
        src: IMAGES.aboutTeamSite,
        alt: 'Field engineers reviewing waveform traces on tablet',
      },
    ],
    relatedSlugs: [
      'static-pile-load-testing-verification-standards',
      'quality-assurance-trends-deep-foundation-bridge',
    ],
  },
  {
    slug: 'las-xd-1381-annual-calibration-audit',
    title: 'LAS-XD 1381 Laboratory Annual Equipment Calibration & Quality Audit',
    category: 'Company Announcements',
    date: '2026-10-30',
    image: IMAGES.labLasxd1381,
    imageAlt: 'LAS-XD 1381 laboratory compression machine and testing equipment',
    summary:
      'TMC completes scheduled calibration of compression frames and field sensors to maintain testing accuracy.',
    paragraphs: [
      'TMC has successfully completed its annual metrological calibration and internal quality management audit for Laboratory LAS-XD 1381, covering hydraulic load cells, 2000 kN concrete compression frames, and high-precision displacement transducers.',
      'All field instruments used in Static Pile Load Testing, PDA, CHUM, and PIT now carry updated national calibration certificates valid through 2027.',
    ],
    subheading: 'Commitment to Measurement Traceability',
    secondaryParagraphs: [
      'Strict calibration discipline ensures every load-settlement curve, ultrasonic pulse velocity log, and material strength certificate meets Vietnam Ministry of Construction and ISO/IEC 17025 traceability requirements.',
    ],
    supportingImages: [
      {
        src: IMAGES.equipmentPdaChum,
        alt: 'Calibrated pressure gauges and PDA sensors',
      },
      {
        src: IMAGES.heroPileTesting,
        alt: 'Calibrated hydraulic jacks deployed on test pile',
      },
    ],
    relatedSlugs: [
      'static-pile-load-testing-verification-standards',
      'combining-pda-chum-pit-pile-quality-control',
    ],
  },
  {
    slug: 'quality-assurance-trends-deep-foundation-bridge',
    title: 'Quality Assurance Trends in Deep Foundation & Bridge Inspection',
    category: 'Construction Industry News',
    date: '2026-10-14',
    image: IMAGES.projectBridgeInfra,
    imageAlt: 'Highway viaduct and bridge pier foundation construction',
    summary:
      'Key takeaways for project owners specifying static and ultrasonic pile verification in transport infrastructure.',
    paragraphs: [
      'Major highway viaducts and river-crossing bridges demand rigorous deep foundation verification to withstand heavy dynamic axle loads and scour conditions over a 100-year design life.',
      'Updated project specifications increasingly combine 100% Crosshole Sonic Logging on primary pier shafts with high-load Static Pile Load Testing or bi-directional verification prior to pier cap concreting.',
    ],
    subheading: 'Practical Guidelines for Project Specifications',
    secondaryParagraphs: [
      'Early coordination between geotechnical designers, piling contractors, and independent testing consultants like TMC prevents access-tube blockages and ensures smooth test execution on tight riverfront schedules.',
    ],
    supportingImages: [
      {
        src: IMAGES.aboutTeamSite,
        alt: 'Bored pile reinforcement cage inspection',
      },
      {
        src: IMAGES.labLasxd1381,
        alt: 'Material quality verification in laboratory',
      },
    ],
    relatedSlugs: [
      'static-pile-load-testing-verification-standards',
      'las-xd-1381-annual-calibration-audit',
    ],
  },
  {
    slug: 'tmc-expands-kentledge-reaction-capacity-northern-vietnam',
    title: 'TMC Expands Kentledge Counterweight Fleet to 1,200 Tons for Industrial Parks',
    category: 'Company Activities',
    date: '2026-09-22',
    image: IMAGES.projectIndustrialPark,
    imageAlt: 'Industrial park foundation testing mobilization',
    summary:
      'New modular steel reaction beams and concrete counterweight blocks shorten mobilization time for mega-factory sites.',
    paragraphs: [
      'To meet surging demand across northern Vietnam industrial zones, TMC has added modular heavy-duty box girders and 1,200 tons of certified concrete kentledge blocks to its field fleet.',
      'The upgraded rigging system allows simultaneous Static Pile Load Testing across multiple factory zones, cutting testing turnaround by up to 30% for general contractors.',
    ],
    subheading: 'Rapid Mobilization Across Key Provinces',
    secondaryParagraphs: [
      'Dedicated flatbed transport from our Hanoi equipment yard supports rapid deployment to Bac Ninh, Hai Phong, Hung Yen, Thai Nguyen, and Quang Ninh industrial corridors.',
    ],
    supportingImages: [
      {
        src: IMAGES.heroPileTesting,
        alt: 'Heavy kentledge counterweight stack during load test',
      },
      {
        src: IMAGES.aboutTeamSite,
        alt: 'TMC field crew on site',
      },
    ],
    relatedSlugs: [
      'static-pile-load-testing-verification-standards',
      'combining-pda-chum-pit-pile-quality-control',
    ],
  },
  {
    slug: 'completion-of-pile-testing-phase-westgate-tower',
    title: 'Completion of Foundation Verification Phase at Westgate Mixed-Use Tower',
    category: 'Construction Projects',
    date: '2026-09-05',
    image: IMAGES.aboutTeamSite,
    imageAlt: 'TMC engineers completing bored pile testing phase',
    summary:
      'Full CHUM sonic logging and 18,500 kN anchor-frame static load verification delivered ahead of basement excavation.',
    paragraphs: [
      'TMC has completed all preliminary and working pile verification packages for the 38-story Westgate Tower project in Cau Giay District, Hanoi, clearing the path for top-down diaphragm wall and basement slab construction.',
      'All tested D1500 bored piles satisfied settlement limits well within allowable thresholds under 250% design load.',
    ],
    subheading: 'Zero Non-Conformities Across 84 Bored Shafts',
    secondaryParagraphs: [
      'Detailed ultrasonic tomography confirmed uniform concrete quality from pile toe to cut-off elevation, earning commendation from the project supervision board.',
    ],
    supportingImages: [
      {
        src: IMAGES.equipmentPdaChum,
        alt: 'Ultrasonic logging instrumentation',
      },
      {
        src: IMAGES.labLasxd1381,
        alt: 'Concrete core laboratory test',
      },
    ],
    relatedSlugs: [
      'combining-pda-chum-pit-pile-quality-control',
      'quality-assurance-trends-deep-foundation-bridge',
    ],
  },
];

export const NEWS_CATEGORIES: ReadonlyArray<'all' | NewsCategory> = [
  'all',
  'Company Activities',
  'Construction Projects',
  'Construction Industry News',
  'Company Announcements',
];
