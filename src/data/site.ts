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
  fullName: 'Công ty Cổ phần Tư vấn Kiểm định Xây dựng TMC',
  englishName: 'TMC Construction Accreditation Consulting Joint Stock Company',
  slogan: 'Uy tín tạo dựng thành công',
  taxCode: '0110372226',
  foundedDate: '31/05/2023',
  legalRepresentative: 'Lê Hùng Trường (Giám đốc)',
  labCode: 'LAS-XD 1381',
  labName: 'Phòng thí nghiệm VLXD và kiểm định công trình (LAS-XD 1381)',
  labCert: 'Số 265/GCN-BXD ngày 30/06/2023 của Bộ Xây dựng',
  address: 'Số 20, ngách 9/28 Trần Quốc Hoàn, P. Dịch Vọng Hậu, Q. Cầu Giấy, Tp. Hà Nội',
  labAddress: 'Số 5, xóm 4, thôn Ngọc Chi, xã Vĩnh Ngọc, huyện Đông Anh, Tp. Hà Nội',
  bankAccount: '112603729666 — VietinBank CN Nam Thăng Long – PGD Tố Hữu',
  hotline: '0986.799.254',
  zaloUrl: 'https://zalo.me/0986799254',
  email: 'tmc.congtytmc@gmail.com',
  workingHours: 'Thứ 2 – Thứ 7: 08:00 – 17:30',
  mapsUrl:
    'https://maps.google.com/?q=20+ngach+9/28+Tran+Quoc+Hoan,+Dich+Vong+Hau,+Cau+Giay,+Ha+Noi',
  coordinatesLabel: 'Số 20, ngách 9/28 Trần Quốc Hoàn, Dịch Vọng Hậu, Cầu Giấy, Hà Nội',
  profilePdfUrl: '/assets/aistudio/H__s__n_ng_l_c_TMC__g_i_mail__8ce263be.pdf',
} as const;

export const SERVICE_OPTIONS = [
  'Thí nghiệm nén tĩnh cọc',
  'Kiểm tra cọc động (PDA)',
  'Siêu âm cọc khoan nhồi (CHUM)',
  'Thí nghiệm biến dạng nhỏ (PIT)',
  'Thí nghiệm VLXD phòng LAS-XD 1381',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];
