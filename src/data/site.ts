export const IMAGES = {
  heroPileTesting: '/src/assets/images/hero_pile_testing_1796744357631.jpg',
  aboutTeamSite: '/src/assets/images/about_team_site_1796744357215.jpg',
  equipmentPdaChum: '/src/assets/images/equipment_pda_chum_1796744358593.jpg',
  labLasxd1381: '/src/assets/images/lab_lasxd_1381_1796744359728.jpg',
  projectIndustrialPark: '/src/assets/images/project_industrial_park_1796744358857.jpg',
  projectBridgeInfra: '/src/assets/images/project_bridge_infra_1796744358589.jpg',
} as const;

export const COMPANY_INFO = {
  shortName: 'TMC',
  fullName: 'TMC – Construction Testing and Inspection Consulting Joint Stock Company',
  labCode: 'LAS-XD 1381',
  address: 'Lot 18, Yen Hoa New Urban Area, Cau Giay District, Hanoi, Vietnam',
  hotline: '+84 (024) 3789 1381',
  zaloUrl: 'https://zalo.me/02437891381',
  email: 'contact@tmc-testing.vn',
  workingHours: 'Mon – Sat: 08:00 – 17:30',
  mapsUrl: 'https://maps.google.com/?q=Cau+Giay+District+Hanoi+Vietnam',
  coordinatesLabel: '21.0218° N, 105.7924° E · Cau Giay District, Hanoi',
} as const;

export const SERVICE_OPTIONS = [
  'Static Pile Load Testing',
  'PDA Dynamic Pile Testing',
  'Crosshole Sonic Logging (CHUM)',
  'Pile Integrity Testing (PIT)',
  'LAS-XD 1381 Laboratory Testing',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];
