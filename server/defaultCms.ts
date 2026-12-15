import type { PublicCmsData } from '../src/types/cms.ts';

export const DEFAULT_IMAGES = {
  // Real field static load testing photos provided by TMC
  staticCraneFull: '/assets/aistudio/2aOboRJQOKS5IsD0nM7wvA1KZb5KYblAF9xLw8CO_7d58c5f3.jpg',
  staticRigDualStack: '/assets/aistudio/2aOboRJQN4KsicGyskOpMRAtyoaHLUkOYNTYpT7o_77619029.jpg',
  staticRigCraneLoad: '/assets/aistudio/2aOboRJQOKMkT89SL7Fy7JvUTE5ll5Dl3u5BKiQK_3e1c0e34.jpg',
  staticDualJacks: '/assets/aistudio/2aOboRJQB0eZW24vnaBZBHTCJoKT6qAPdqqnS72u_4d4ee445.jpg',
  staticDialGaugeClose: '/assets/aistudio/2aOboRJQN4E5sTNOnpBmK7qUHmz47bIv5IPGijJo_ceb61f74.jpg',
  staticRigYard:
    '/assets/aistudio/1WUpukyzevX9ZwFyvrwTLh9p6j5pJBoYDJtEe2Dhm0i08JFzS13g6v43H8Itjdf0U1A_08f5531a.jpg',
  staticJackGreenBeam: '/assets/aistudio/2aOboRJQB0TtqXxot6RbZbLlIMIOqGMJ1A0qgh5k_931ec2a8.jpg',
  staticJackBoredPile: '/assets/aistudio/2aOboRJQB1V4LNw9HPfAeH3LojVed30NT9VuDMJM_2c8b4a56.jpg',
  staticJackSquarePile: '/assets/aistudio/2aOboRJQB3yb8SPVsvognCqBWwPUlhipF5Uim9ho_41177670.jpg',
  staticJackBlueBeam: '/assets/aistudio/2aOboRJQB2ncUD2Pei5MgGVdETQxebPM6a0LBqkK_71a1183d.jpg',
  staticEngineerCalib: '/assets/aistudio/2aOboRJQB3gd099tLpVCApRC1WhWCfXEWK8ZogRk_09c671b0.jpg',
  staticHeavyBeamJack: '/assets/aistudio/2aOboRJQB4hxEGtjkyDWcqpkBQKXuA6n95DUujXE_bfcf5731.jpg',
  staticHydraulicPump: '/assets/aistudio/2aOboRJQB3tNbBB5wJZHWNMYtKDzqpuZxT1n9eKW_7ae9485d.jpg',
  staticTechDialCheck: '/assets/aistudio/2aOboRJQB4pZ9fZHPFmaOFByXw5gqoS0OTeA2GC8_6433ca67.jpg',
  staticEngineerLog: '/assets/aistudio/2aOboRJQB5XQoGH69OyA95J4HKst0aKlhGOw4msi_900347fd.jpg',
  // Non-static-load visuals (PDA, CHUM, PIT, site infra)
  aboutTeamSite: '/src/assets/images/about_team_site_1796744357215.jpg',
  equipmentPdaChum: '/src/assets/images/equipment_pda_chum_1796744358593.jpg',
  projectIndustrialPark: '/src/assets/images/project_industrial_park_1796744358857.jpg',
  projectBridgeInfra: '/src/assets/images/project_bridge_infra_1796744358589.jpg',
} as const;

export function createDefaultPublicCmsData(): PublicCmsData {
  return {
    companyInfo: {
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
      capabilityDisclosurePdfUrl:
        '/assets/aistudio/C_ng_b__n_ng_l_c_ho_t___ng_TN_chuy_n_ng_nh_x_y_d_ng_f79f5c69.pdf',
      lasDecisionPdfUrl: '/assets/aistudio/Quy_t___nh_ph_ng_LAS-XD_d329bdce.pdf',
      heroBadge:
        'Phòng thí nghiệm chuyên ngành xây dựng LAS-XD 1381 · Uy tín tạo dựng thành công',
      heroTitle: 'Giải pháp Thí nghiệm & Kiểm định Xây dựng Chuyên nghiệp',
      heroSubtitle:
        'Công ty Cổ phần Tư vấn Kiểm định Xây dựng TMC chuyên cung cấp dịch vụ Thí nghiệm nén tĩnh cọc, Kiểm tra cọc động (PDA), Siêu âm cọc khoan nhồi (CHUM), Biến dạng nhỏ (PIT) và thí nghiệm vật liệu xây dựng đạt chuẩn Bộ Xây dựng.',
      aboutIntroParagraph1:
        'Công ty TMC được thành lập ngày 31/05/2023 bởi đội ngũ cán bộ có nhiều năm kinh nghiệm trong lĩnh vực địa chất, thí nghiệm xây dựng và thi công nền móng công trình, cùng đội ngũ công nhân kỹ thuật lành nghề và cộng tác viên chuyên môn cao.',
      aboutIntroParagraph2:
        'Ngành nghề chính của công ty là Kiểm tra và phân tích kỹ thuật trong phòng thí nghiệm và tại hiện trường (mã ngành 7120), hoạt động tư vấn kỹ thuật liên quan (7110) và thi công nền móng công trình (4390). TMC luôn đổi mới, cập nhật công nghệ mới vào mọi hoạt động thi công, kiểm định.',
      visionText:
        'Trở thành đơn vị tư vấn kiểm định xây dựng và thí nghiệm nền móng uy tín hàng đầu, được khách hàng tín nhiệm nhờ độ chuẩn xác kỹ thuật và tính khách quan.',
      missionText:
        'Cung cấp những sản phẩm kiểm định và số liệu thí nghiệm chất lượng tốt nhất, đúng tiến độ, góp phần bảo đảm an toàn kết cấu và tối ưu giải pháp nền móng công trình.',
      coreValuesText:
        'Uy tín tạo dựng thành công — Khách quan trong từng phép thử, chuẩn xác trong hiệu chuẩn thiết bị, an toàn tại hiện trường và không ngừng đổi mới công nghệ.',
      teamMembers: [
        {
          id: 'tm-1',
          name: 'Lê Hùng Trường',
          initials: 'LT',
          role: 'Giám đốc · 17 năm kinh nghiệm',
          bio: 'Bằng tốt nghiệp ĐH số A324138 (ĐH Mỏ - Địa chất, cấp 20/08/2009). Điều hành mọi công việc liên quan đến phòng thí nghiệm và chịu trách nhiệm chung về quản lý chất lượng, công tác thí nghiệm.',
          accent: false,
        },
        {
          id: 'tm-2',
          name: 'Nguyễn Văn Cương',
          initials: 'NC',
          role: 'Trưởng phòng thí nghiệm · 16 năm kinh nghiệm',
          bio: 'Bằng tốt nghiệp ĐH số 000861 (ĐH Khoa học - ĐH Huế, cấp 08/07/2010); Chứng chỉ nghiệp vụ QLCL phòng thí nghiệm ISO/IEC 17025:2017 (cấp 16/03/2023). Quản lý chuyên môn và thực hiện công tác phòng thí nghiệm.',
          accent: true,
        },
        {
          id: 'tm-3',
          name: 'Nguyễn Hồng Phi',
          initials: 'NP',
          role: 'Nhân viên phòng thí nghiệm · 29 năm kinh nghiệm',
          bio: 'Bằng tốt nghiệp ĐH số A127096 (ĐH Xây dựng Hà Nội, cấp 20/06/1997); Chứng chỉ hành nghề hoạt động xây dựng số HNT-00186512 (cấp 02/05/2024). Thực hiện, quản lý các công việc thí nghiệm tại hiện trường.',
          accent: false,
        },
        {
          id: 'tm-4',
          name: 'Đặng Văn Kỳ',
          initials: 'ĐK',
          role: 'Nhân viên phòng thí nghiệm · 15 năm kinh nghiệm',
          bio: 'Bằng tốt nghiệp CĐ số 4598 (CĐ Xây dựng số 1, cấp 16/03/2011); Chứng chỉ hành nghề hoạt động xây dựng số HNT-00211796 (cấp 23/01/2026). Thực hiện, quản lý các công việc thí nghiệm tại hiện trường.',
          accent: false,
        },
        {
          id: 'tm-5',
          name: 'Hà Quang Minh',
          initials: 'HM',
          role: 'Nhân viên phòng thí nghiệm · 10 năm kinh nghiệm',
          bio: 'Chứng chỉ Thí nghiệm hiện trường kiểm tra độ toàn vẹn cọc BTCT số 220109/VKHCN (cấp 22/01/2016, Viện KHCN về Đầu tư & Xây dựng). Thực hiện các công việc thí nghiệm tại hiện trường.',
          accent: false,
        },
        {
          id: 'tm-6',
          name: 'Phạm Khắc Zin',
          initials: 'PZ',
          role: 'Nhân viên phòng thí nghiệm · 06 năm kinh nghiệm',
          bio: 'Chứng chỉ Thí nghiệm hiện trường kiểm tra độ toàn vẹn và sức chịu tải cọc số 16218-A16220B/VNĐ-TNV (cấp 25/03/2020, Viện NC&ƯD VLXD Nhiệt đới). Thực hiện các công việc thí nghiệm tại hiện trường.',
          accent: false,
        },
        {
          id: 'tm-7',
          name: 'Bùi Đình Thiềng',
          initials: 'BT',
          role: 'Nhân viên phòng thí nghiệm',
          bio: 'Chứng chỉ Thí nghiệm hiện trường kiểm tra độ toàn vẹn và sức chịu tải cọc (cấp 07/07/2009, Trung tâm KĐ chuẩn đoán KTCT&TB - Viện Cơ học). Thực hiện các công việc thí nghiệm tại hiện trường.',
          accent: false,
        },
        {
          id: 'tm-8',
          name: 'Nguyễn Văn Tiến',
          initials: 'NT',
          role: 'Nhân viên phòng thí nghiệm · 01 năm kinh nghiệm',
          bio: 'Chứng chỉ Thí nghiệm hiện trường kiểm tra độ toàn vẹn và sức chịu tải cọc (cấp 28/04/2026, Viện KHCN Xây dựng - IBST). Thực hiện các công việc thí nghiệm tại hiện trường.',
          accent: false,
        },
      ],
      fieldEquipmentSummary:
        'Kích thủy lực KN800 (800T), KN500, KN350, KN300, KN100; siêu âm CHUM (Israel, 0÷100m); PDA-8G & PIT (Mỹ); máy toàn đạc Thụy Sĩ.',
      labEquipmentSummary:
        'Máy kéo nén vạn năng KN1000 (0÷1000kN), máy mài mòn Los Angeles, máy đo bọt khí bê tông 7L, tủ sấy 300°C, cân điện tử Nhật Bản & bộ thí nghiệm xi măng – cốt liệu.',
      lasTestsSummary:
        'Thử nghiệm cơ lý xi măng · Hỗn hợp bê tông & bê tông nặng · Vật liệu cát, đá dăm, cấp phối · Kiểm tra thép xây dựng & mối hàn · Thử nghiệm cọc hiện trường (Nén tĩnh, CHUM, PDA, PIT) · Phân tích hóa nước xây dựng.',
    },
    services: [
      {
        id: 'svc-static-load',
        code: '01',
        name: 'Thí nghiệm nén tĩnh cọc',
        standardRef: 'TCVN 9393:2012',
        featured: true,
        image: DEFAULT_IMAGES.staticCraneFull,
        imageAlt: 'Giàn đối trọng, cẩu lắp và đội ngũ kỹ sư TMC thực hiện thí nghiệm nén tĩnh cọc tại hiện trường',
        shortDesc:
          'Dịch vụ mũi nhọn của TMC giúp xác định trực tiếp sức chịu tải giới hạn và biểu đồ quan hệ tải trọng – độ lún của cọc BTCT, cọc BTLT và cọc khoan nhồi bằng tải trọng tĩnh ép dọc trục.',
        highlights: [
          'Hệ kích thủy lực KN800 (800T), KN500, KN350, KN300',
          'Bộ dầm chính I & hệ đối trọng, cọc neo tiêu chuẩn',
          '10 đồng hồ đo lún 0÷50mm & đồng hồ áp 0÷60MPa',
          'Hồ sơ kết quả chuẩn phòng thí nghiệm LAS-XD 1381',
        ],
        order: 1,
      },
      {
        id: 'svc-pda',
        code: '02',
        name: 'Kiểm tra cọc động (PDA)',
        standardRef: 'TCVN 11321:2016 · ASTM D4945',
        featured: false,
        image: DEFAULT_IMAGES.equipmentPdaChum,
        imageAlt: 'Thí nghiệm cọc bằng phương pháp biến dạng lớn PDA-8G',
        shortDesc:
          'Thí nghiệm cọc bằng phương pháp biến dạng lớn với thiết bị PDA-8G màn hình cảm ứng (Mỹ) theo TCVN 11321:2016 & ASTM D4945, đánh giá nhanh sức chịu tải và ứng suất đóng cọc.',
        highlights: [
          'Thiết bị PDA-8G (Hoa Kỳ) màn hình cảm ứng độ nhạy cao',
          'Đánh giá tức thời sức chịu tải cực hạn & năng lượng búa',
        ],
        order: 2,
      },
      {
        id: 'svc-chum',
        code: '03',
        name: 'Siêu âm cọc khoan nhồi (CHUM)',
        standardRef: 'TCVN 9396:2012',
        featured: false,
        image: DEFAULT_IMAGES.aboutTeamSite,
        imageAlt: 'Siêu âm cọc khoan nhồi bằng thiết bị CHUM',
        shortDesc:
          'Thí nghiệm cọc khoan nhồi bằng thiết bị siêu âm CHUM (Israel, tầm đo 0÷100m) theo TCVN 9396:2012, phát hiện khuyết tật rỗ bê tông, phân tầng hay co thắt thân cọc.',
        highlights: [
          'Thiết bị siêu âm CHUM (Israel), tầm đo sâu 0÷100m',
          'Phát hiện sớm khuyết tật bê tông dọc suốt thân cọc',
        ],
        order: 3,
      },
      {
        id: 'svc-pit',
        code: '04',
        name: 'Thí nghiệm biến dạng nhỏ (PIT)',
        standardRef: 'TCVN 9397:2012 · ASTM D5882',
        featured: false,
        image: DEFAULT_IMAGES.projectBridgeInfra,
        imageAlt: 'Thí nghiệm cọc bằng phương pháp biến dạng nhỏ PIT',
        shortDesc:
          'Kiểm tra tính liên tục, chiều dài thực tế và độ toàn vẹn thân cọc đại trà bằng thiết bị PIT (Mỹ) theo tiêu chuẩn TCVN 9397:2012, triển khai nhanh gọn tại hiện trường.',
        highlights: [
          'Thiết bị đo PIT (Hoa Kỳ) kiểm tra nhanh cọc đại trà',
          'Xác định chiều dài cọc & phát hiện nứt gãy, thay đổi tiết diện',
        ],
        order: 4,
      },
      {
        id: 'svc-lasxd',
        code: '05',
        name: 'Thí nghiệm VLXD phòng LAS-XD 1381',
        standardRef: '265/GCN-BXD · 50 chỉ tiêu',
        featured: false,
        image: DEFAULT_IMAGES.projectIndustrialPark,
        imageAlt: 'Kiểm định vật liệu và kết cấu công trình theo tiêu chuẩn LAS-XD 1381',
        shortDesc:
          'Thực hiện 50 phép thử cơ lý xi măng, hỗn hợp bê tông, cát đá dăm, thép xây dựng, mối hàn và phân tích hóa nước xây dựng phục vụ nghiệm thu công trình.',
        highlights: [
          'Đầy đủ 50 phép thử vật liệu xây dựng hợp chuẩn Bộ Xây dựng',
          'Hồ sơ chứng nhận kiểm định theo mã số LAS-XD 1381',
        ],
        order: 5,
      },
    ],
    projects: [
      {
        id: 'prj-1',
        slug: 'khu-nha-o-do-thi-kim-hoa-me-linh',
        title: 'Khu nhà ở đô thị Kim Hoa — Thí nghiệm nén tĩnh cọc BTLT D500',
        category: 'Thí nghiệm nén tĩnh cọc',
        serviceOption: 'Thí nghiệm nén tĩnh cọc',
        location: 'Xã Kim Hoa, huyện Mê Linh, Tp. Hà Nội',
        image: DEFAULT_IMAGES.staticCraneFull,
        imageAlt:
          'Giàn đối trọng bê tông, cẩu KATO và kỹ sư TMC thí nghiệm nén tĩnh cọc D500 tải trọng 320T tại Kim Hoa',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.staticEngineerLog,
            alt: 'Kỹ sư TMC ghi chép số liệu đồng hồ đo độ lún dưới giàn nén tĩnh',
            caption: 'Kỹ sư TMC kiểm tra và ghi nhận số liệu độ lún từng cấp tải theo TCVN 9393:2012',
          },
          {
            src: DEFAULT_IMAGES.staticDualJacks,
            alt: 'Cụm kích thủy lực song song, bơm áp và đồng hồ so dưới dầm phản lực',
            caption: 'Hệ kích thủy lực đồng bộ bơm áp và đồng hồ đo chuyển vị dưới dầm chính',
          },
          {
            src: DEFAULT_IMAGES.staticJackBoredPile,
            alt: 'Kích thủy lực tác dụng lực nén lên đầu cọc tròn BTLT D500',
            caption: 'Lắp đặt kích thủy lực và dầm chuẩn đo chuyển vị đầu cọc tròn D500',
          },
          {
            src: DEFAULT_IMAGES.staticHydraulicPump,
            alt: 'Máy bơm thủy lực điện DYB-63F1 kèm đồng hồ áp suất MPa tại hiện trường',
            caption: 'Trạm bơm thủy lực điện DYB-63F1 và đồng hồ áp suất đã kiểm định',
          },
        ],
        summary:
          'Thí nghiệm nén tĩnh cọc bê tông ly tâm D500 bằng tải trọng tĩnh ép dọc trục (Ptn = 320T), xác định chính xác sức chịu tải thực tế của cọc.',
        overview:
          'Công ty Cổ phần Tư vấn Kiểm định Xây dựng TMC thực hiện gói thầu thí nghiệm kiểm tra sức chịu tải cọc bê tông ly tâm D500 tại dự án Khu nhà ở đô thị Kim Hoa (Mê Linh, Hà Nội), cung cấp số liệu phục vụ nghiệm thu thiết kế và thi công đại trà.',
        scopeOfWork: [
          'Lắp đặt hệ dầm chính I, kích thủy lực KN500 đồng bộ bơm áp và đối trọng bê tông đạt tải trọng thí nghiệm 320 tấn.',
          'Theo dõi chuyển vị đầu cọc bằng 04 đồng hồ đo độ lún độ chính xác 0,01mm (0÷50mm) và đồng hồ áp suất 0÷60MPa đã kiểm định.',
          'Lập báo cáo kết quả thí nghiệm nén tĩnh cọc theo tiêu chuẩn TCVN 9393:2012 dưới dấu chứng nhận LAS-XD 1381.',
        ],
        methodsUsed: 'Thí nghiệm nén tĩnh cọc bằng tải trọng tĩnh ép dọc trục',
        pileSpec: 'Cọc bê tông ly tâm dự ứng lực D500',
        maxTestLoad: 'Ptn = 320 tấn (3.200 kN)',
        standardRef: 'TCVN 9393:2012 · LAS-XD 1381',
        relatedSlugs: [
          'tuyen-duong-dt325b-cau-ngoc-thap-phu-tho',
          'truong-edison-ecopark-hung-yen',
        ],
        featuredOnHome: true,
      },
      {
        id: 'prj-2',
        slug: 'truong-quay-s1-dai-truyen-hinh-viet-nam',
        title: 'Trường quay S1 và Quảng trường trung tâm Đài Truyền hình Việt Nam',
        category: 'Siêu âm cọc khoan nhồi (CHUM)',
        serviceOption: 'Siêu âm cọc khoan nhồi (CHUM)',
        location: '43 Nguyễn Chí Thanh, P. Ngọc Khánh, Q. Ba Đình, Tp. Hà Nội',
        image: DEFAULT_IMAGES.aboutTeamSite,
        imageAlt:
          'Kiểm tra chất lượng cọc đường kính D600 tại Trường quay S1 Đài Truyền hình Việt Nam',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.equipmentPdaChum,
            alt: 'Thiết bị siêu âm cọc khoan nhồi CHUM và máy kiểm tra cọc PDA-8G',
            caption: 'Thiết bị siêu âm cọc khoan nhồi CHUM (Israel, dải đo 0÷100m)',
          },
          {
            src: DEFAULT_IMAGES.projectIndustrialPark,
            alt: 'Kiểm tra chất lượng kết cấu và móng công trình trọng điểm',
            caption: 'Kiểm định vật liệu và chất lượng nền móng công trình trọng điểm',
          },
        ],
        summary:
          'Thí nghiệm kiểm tra chất lượng thân cọc và sức chịu tải cho hạng mục cọc đường kính D600 (03 cọc) tại công trình trọng điểm nội đô Hà Nội.',
        overview:
          'Tại công trình Trường quay S1 và Quảng trường trung tâm Đài Truyền hình Việt Nam (43 Nguyễn Chí Thanh, Ba Đình), TMC đảm nhận công tác thí nghiệm kiểm tra chất lượng và sức chịu tải cọc D600 đáp ứng yêu cầu kỹ thuật nghiêm ngặt về độ rung chấn và tiến độ thi công nội đô.',
        scopeOfWork: [
          'Đo siêu âm cọc khoan nhồi (CHUM) qua các ống đo nhằm đánh giá tính đồng nhất bê tông dọc theo chiều dài thân cọc D600.',
          'Phân tích xung siêu âm phát hiện sớm khuyết tật rỗ tổ ong, co thắt hoặc tạp chất mũi cọc nếu có.',
          'Tổng hợp hồ sơ kiểm định chất lượng cọc phục vụ tư vấn giám sát và chủ đầu tư nghiệm thu chuyển bước.',
        ],
        methodsUsed: 'Siêu âm cọc khoan nhồi (CHUM), Thí nghiệm hiện trường',
        pileSpec: 'Cọc đường kính D600 · Số lượng 03 cọc',
        maxTestLoad: 'Kiểm tra theo tải trọng thiết kế dự án',
        standardRef: 'TCVN 9396:2012 · LAS-XD 1381',
        relatedSlugs: [
          'khu-do-thi-moi-trung-minh-a-hoa-binh',
          'nha-may-econyvina-kcn-yen-lu-bac-giang',
        ],
        featuredOnHome: true,
      },
      {
        id: 'prj-3',
        slug: 'nha-may-econyvina-kcn-yen-lu-bac-giang',
        title: 'Nhà máy Công ty TNHH ECONY VINA — KCN Yên Lư & VSIP Bắc Ninh II',
        category: 'Kiểm tra cọc động (PDA)',
        serviceOption: 'Kiểm tra cọc động (PDA)',
        location: 'KCN Yên Lư, huyện Yên Dũng, tỉnh Bắc Giang',
        image: DEFAULT_IMAGES.projectIndustrialPark,
        imageAlt:
          'Thí nghiệm kiểm tra cọc công trình nhà máy công nghiệp ECONY VINA tại KCN Yên Lư',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.equipmentPdaChum,
            alt: 'Thiết bị kiểm tra cọc động PDA-8G màn hình cảm ứng',
            caption: 'Phân tích sóng biến dạng lớn bằng thiết bị PDA-8G (Mỹ)',
          },
          {
            src: DEFAULT_IMAGES.staticRigDualStack,
            alt: 'Hệ đối trọng và dầm phản lực đối chứng tại công trường công nghiệp',
            caption: 'Phối hợp kiểm tra sức chịu tải tĩnh và động cho cọc nhà máy công nghiệp',
          },
        ],
        summary:
          'Thí nghiệm kiểm tra sức chịu tải và tính toàn vẹn cọc D300 (15 cọc tại KCN Yên Lư và 06 cọc tại Nhà máy nước sạch VSIP Bắc Ninh II).',
        overview:
          'Đáp ứng tiến độ xây dựng nhanh của các dự án nhà máy công nghiệp FDI và hạ tầng khu công nghiệp tại Bắc Giang, Bắc Ninh, TMC triển khai thử nghiệm biến dạng lớn (PDA) kết hợp kiểm tra chất lượng cọc D300 phục vụ nghiệm thu móng xưởng sản xuất và cụm bể xử lý.',
        scopeOfWork: [
          'Gắn đầu đo biến dạng và gia tốc kế lên thân cọc D300 bằng thiết bị PDA-8G (USA) màn hình cảm ứng.',
          'Đo đạc năng lượng đóng/ép búa, ứng suất nén kéo trong cọc và phân tích sức chịu tải tức thời theo TCVN 11321:2016.',
          'Thí nghiệm vật liệu xây dựng đầu vào (bê tông, cốt thép, cát đá) tại phòng thí nghiệm LAS-XD 1381.',
        ],
        methodsUsed: 'Kiểm tra cọc động biến dạng lớn (PDA-8G), PIT, LAS-XD 1381',
        pileSpec: 'Cọc tròn D300 · Quy mô 15 cọc (ECONY VINA) & 06 cọc (VSIP Bắc Ninh II)',
        maxTestLoad: 'Kiểm tra sức chịu tải động & tĩnh theo hồ sơ thiết kế',
        standardRef: 'TCVN 11321:2016 · ASTM D4945 · TCVN 9393:2012',
        relatedSlugs: [
          'khu-nha-o-do-thi-kim-hoa-me-linh',
          'khu-do-thi-moi-trung-minh-a-hoa-binh',
        ],
        featuredOnHome: false,
      },
      {
        id: 'prj-4',
        slug: 'tuyen-duong-dt325b-cau-ngoc-thap-phu-tho',
        title: 'Cải tạo, nâng cấp tuyến đường ĐT 325B nối đường Hồ Chí Minh đi cầu Ngọc Tháp',
        category: 'Thí nghiệm nén tĩnh cọc',
        serviceOption: 'Thí nghiệm nén tĩnh cọc',
        location: 'Thị xã Phú Thọ và huyện Lâm Thao, tỉnh Phú Thọ',
        image: DEFAULT_IMAGES.staticHeavyBeamJack,
        imageAlt:
          'Hệ dầm phản lực thép hạng nặng, kích thủy lực và đồng hồ đo lún nén tĩnh cọc BTCT 400x400 tại tuyến ĐT 325B',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.staticJackSquarePile,
            alt: 'Thí nghiệm nén tĩnh cọc BTCT 400x400 với tải trọng 138,36 tấn',
            caption: 'Bố trí kích thủy lực và dầm chuẩn đo lún trên đầu cọc BTCT 400×400 (Ptn = 138,36T)',
          },
          {
            src: DEFAULT_IMAGES.staticDialGaugeClose,
            alt: 'Đồng hồ đo độ lún 0,01mm và đồng hồ áp suất dầu thủy lực tại hiện trường',
            caption: 'Theo dõi đồng thời đồng hồ đo độ lún và áp suất kích thủy lực từng cấp tải',
          },
          {
            src: DEFAULT_IMAGES.projectBridgeInfra,
            alt: 'Kiểm định nền móng và kết cấu công trình giao thông cầu đường',
            caption: 'Kiểm tra độ toàn vẹn và chất lượng nền móng công trình giao thông',
          },
        ],
        summary:
          'Thí nghiệm nén tĩnh cọc BTCT 350×350 và 400×400 (Ptn = 138,36T, 04 cọc) phục vụ công trình giao thông trọng điểm giai đoạn 1 tại Phú Thọ.',
        overview:
          'Dự án Cải tạo, nâng cấp tuyến đường nối ĐT 325B nối đường Hồ Chí Minh đi cầu Ngọc Tháp và tuyến cứu hộ cứu nạn (giai đoạn 1) đòi hỏi kiểm soát chặt chẽ chất lượng nền móng cống và mố trụ cầu trên địa hình phức tạp.',
        scopeOfWork: [
          'Thi công lắp đặt hệ dầm phản lực và kích thủy lực KN300/KN350 phục vụ nén tĩnh cọc BTCT 350×350 và 400×400.',
          'Ghi nhận biểu đồ quan hệ Tải trọng – Độ lún (P-S) và Độ lún – Thời gian (S-t) qua từng cấp tải đến Ptn = 138,36 tấn.',
          'Thí nghiệm kiểm tra cơ lý vật liệu đất, đá dăm, bê tông và thép xây dựng theo quy trình phòng LAS-XD 1381.',
        ],
        methodsUsed: 'Thí nghiệm nén tĩnh cọc (TCVN 9393:2012), Thí nghiệm VLXD',
        pileSpec: 'Cọc BTCT 350×350 mm và 400×400 mm · 04 cọc',
        maxTestLoad: 'Ptn = 138,36 tấn',
        standardRef: 'TCVN 9393:2012 · TCVN 7572 · LAS-XD 1381',
        relatedSlugs: [
          'khu-nha-o-do-thi-kim-hoa-me-linh',
          'truong-thcs-nguyen-truong-to-ha-noi',
        ],
        featuredOnHome: false,
      },
      {
        id: 'prj-5',
        slug: 'khu-do-thi-moi-trung-minh-a-hoa-binh',
        title: 'Khu đô thị mới Trung Minh A — Kiểm tra độ toàn vẹn 71 cọc D300',
        category: 'Thí nghiệm biến dạng nhỏ (PIT)',
        serviceOption: 'Thí nghiệm biến dạng nhỏ (PIT)',
        location: 'Phường Trung Minh, Tp. Hòa Bình, tỉnh Hòa Bình',
        image: DEFAULT_IMAGES.equipmentPdaChum,
        imageAlt:
          'Thí nghiệm kiểm tra độ toàn vẹn cọc bằng biến dạng nhỏ PIT tại Khu đô thị mới Trung Minh A',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.aboutTeamSite,
            alt: 'Đội thí nghiệm hiện trường TMC đo PIT trên mặt bằng cọc dự án',
            caption: 'Kiểm tra độ toàn vẹn và chiều dài cọc hàng loạt trên công trường',
          },
          {
            src: DEFAULT_IMAGES.projectIndustrialPark,
            alt: 'Hệ thống móng cọc khu đô thị mới Trung Minh A',
            caption: 'Mặt bằng thi công cọc D300 quy mô 71 cọc đã kiểm định',
          },
        ],
        summary:
          'Thí nghiệm kiểm tra chất lượng và độ toàn vẹn thân cọc cho 71 cọc D300 tại dự án Khu đô thị mới Trung Minh A, Tp. Hòa Bình.',
        overview:
          'Với quy mô kiểm tra lên tới 71 cọc đường kính D300 tại Khu đô thị mới Trung Minh A, TMC đã huy động đội ngũ thí nghiệm viên giàu kinh nghiệm và thiết bị đo biến dạng nhỏ (PIT) chuyên dụng từ Hoa Kỳ để đánh giá nhanh tính liên tục thân cọc.',
        scopeOfWork: [
          'Làm sạch và xử lý phẳng đầu cọc trước khi gắn cảm biến gia tốc độ nhạy cao.',
          'Thực hiện thí nghiệm đo biến dạng nhỏ PIT (TCVN 9397:2012) phân tích sóng phản xạ ứng suất dọc thân cọc.',
          'Phối hợp nén tĩnh đối chứng và cấp báo cáo đánh giá tổng thể cho 71 cọc đúng tiến độ bàn giao móng.',
        ],
        methodsUsed: 'Thí nghiệm biến dạng nhỏ (PIT), Thí nghiệm hiện trường',
        pileSpec: 'Cọc D300 · Số lượng 71 cọc',
        maxTestLoad: 'Kiểm tra tính toàn vẹn 100% nhóm cọc nghiệm thu',
        standardRef: 'TCVN 9397:2012 · ASTM D5882 · LAS-XD 1381',
        relatedSlugs: [
          'nha-may-econyvina-kcn-yen-lu-bac-giang',
          'truong-quay-s1-dai-truyen-hinh-viet-nam',
        ],
        featuredOnHome: false,
      },
      {
        id: 'prj-6',
        slug: 'truong-thcs-nguyen-truong-to-ha-noi',
        title: 'Trường THCS Nguyễn Trường Tộ & Hệ thống công trình giáo dục Hà Nội',
        category: 'Thí nghiệm nén tĩnh cọc',
        serviceOption: 'Thí nghiệm nén tĩnh cọc',
        location: 'Số 20, ngõ 5 Láng Hạ, Q. Đống Đa, Tp. Hà Nội',
        image: DEFAULT_IMAGES.staticRigDualStack,
        imageAlt:
          'Hệ dầm thép phản lực và đối trọng bê tông thí nghiệm nén tĩnh cọc tại Trường THCS Nguyễn Trường Tộ',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.staticJackGreenBeam,
            alt: 'Kích thủy lực nén tĩnh đầu cọc vuông BTCT 300x300 dưới dầm thép',
            caption: 'Lắp đặt kích thủy lực và dầm chuẩn thí nghiệm nén tĩnh cọc 300×300 (Ptn = 140T)',
          },
          {
            src: DEFAULT_IMAGES.staticEngineerCalib,
            alt: 'Kỹ sư TMC cầm hồ sơ Giấy chứng nhận hiệu chuẩn và kiểm tra đồng hồ đo độ lún',
            caption: 'Đối chiếu Giấy chứng nhận hiệu chuẩn kích thủy lực và đồng hồ đo tại hố thử',
          },
          {
            src: DEFAULT_IMAGES.staticTechDialCheck,
            alt: 'Kỹ thuật viên trực tiếp căn chỉnh đồng hồ đo độ lún tại đầu cọc',
            caption: 'Kiểm tra ổn định đồng hồ so và áp lực kích trước khi tăng cấp tải',
          },
        ],
        summary:
          'Thí nghiệm nén tĩnh cọc BTCT 300×300 (Ptn = 140T) tại Trường THCS Nguyễn Trường Tộ cùng Trường THCS Mai Đình – Tiên Dược (Sóc Sơn) và Trường Tiểu học Trung Giã.',
        overview:
          'TMC là đối tác tin cậy trong công tác thí nghiệm nén tĩnh cọc và kiểm định chất lượng nền móng cho các dự án giáo dục trọng điểm tại Hà Nội như Trường THCS Nguyễn Trường Tộ (Đống Đa, cọc 300×300 Ptn = 140T), Trường THCS Mai Đình – Tiên Dược (Sóc Sơn, cọc 250×250 Ptn = 60T) và Trường Tiểu học Trung Giã.',
        scopeOfWork: [
          'Bố trí hệ chất tải đối trọng gọn gàng, an toàn tuyệt đối trong khu vực trường học và khu dân cư hiện hữu.',
          'Thực hiện nén tĩnh cọc BTCT 300×300 tới cấp tải 140 tấn và kiểm tra lún ổn định theo TCVN 9393:2012.',
          'Thí nghiệm đồng bộ vật liệu xây dựng (xi măng, cát, đá, bê tông, thép) theo danh mục LAS-XD 1381.',
        ],
        methodsUsed: 'Thí nghiệm nén tĩnh cọc (TCVN 9393:2012), Thí nghiệm LAS-XD 1381',
        pileSpec: 'Cọc BTCT 300×300 mm (cùng điểm trường 250×250 mm)',
        maxTestLoad: 'Ptn = 140 tấn (Nguyễn Trường Tộ) · 60 tấn (Mai Đình – Tiên Dược)',
        standardRef: 'TCVN 9393:2012 · 265/GCN-BXD',
        relatedSlugs: [
          'truong-edison-ecopark-hung-yen',
          'truong-thcs-to-hieu-vinh-yen-vinh-phuc',
        ],
        featuredOnHome: false,
      },
      {
        id: 'prj-7',
        slug: 'truong-edison-ecopark-hung-yen',
        title: 'Trường Phổ thông liên cấp Edison Ecopark — Thí nghiệm nén tĩnh cọc D400',
        category: 'Thí nghiệm nén tĩnh cọc',
        serviceOption: 'Thí nghiệm nén tĩnh cọc',
        location: 'Khu đô thị Ecopark, huyện Văn Giang, tỉnh Hưng Yên',
        image: DEFAULT_IMAGES.staticRigCraneLoad,
        imageAlt:
          'Cẩu KATO chất tải hệ đối trọng bê tông thí nghiệm nén tĩnh cọc D400 tại Trường Edison Ecopark',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.staticJackBlueBeam,
            alt: 'Kích thủy lực nén tĩnh đầu cọc tròn D400 dưới dầm phản lực xanh',
            caption: 'Hệ kích thủy lực trên đầu cọc tròn D400 cùng bộ điều khiển áp suất hiện trường',
          },
          {
            src: DEFAULT_IMAGES.staticDualJacks,
            alt: 'Hệ hai kích thủy lực, đồng hồ áp suất và dầm chuẩn thí nghiệm nén tĩnh',
            caption: 'Kiểm soát đồng đều tải trọng ép và độ lún qua từng chu kỳ tăng – giảm tải',
          },
          {
            src: DEFAULT_IMAGES.staticHydraulicPump,
            alt: 'Trạm bơm thủy lực điện DYB-63F1 cấp áp ổn định trong suốt thời gian giữ tải',
            caption: 'Bơm thủy lực điện DYB-63F1 duy trì áp lực chính xác theo quy trình TCVN 9393:2012',
          },
        ],
        summary:
          'Thí nghiệm nén tĩnh cọc bê tông ly tâm D400 xác định sức chịu tải cực hạn và độ lún ổn định nền móng khối giảng đường Trường Edison Ecopark.',
        overview:
          'Tại Khu đô thị Ecopark (Văn Giang, Hưng Yên), TMC đảm nhận công tác lắp đặt giàn đối trọng, kích thủy lực và đo đạc thí nghiệm nén tĩnh cọc D400 phục vụ nghiệm thu móng khối nhà học tập và nhà đa năng đạt tiêu chuẩn kỹ thuật nghiêm ngặt.',
        scopeOfWork: [
          'Cẩu lắp đặt đối trọng bê tông từng tầng cân bằng tải trọng, bảo đảm an toàn lao động công trường đô thị.',
          'Vận hành bơm thủy lực điện DYB-63F1, gia tải từng cấp theo đúng quy trình giữ tải và đo độ lún quy định.',
          'Tổng hợp biểu đồ P-S, S-t và phát hành chứng chỉ kết quả thí nghiệm chuẩn phòng LAS-XD 1381.',
        ],
        methodsUsed: 'Thí nghiệm nén tĩnh cọc bằng tải trọng tĩnh ép dọc trục',
        pileSpec: 'Cọc bê tông ly tâm D400',
        maxTestLoad: 'Theo cấp tải thiết kế công trình giáo dục (Ptn = 160–200 tấn)',
        standardRef: 'TCVN 9393:2012 · LAS-XD 1381',
        relatedSlugs: [
          'khu-nha-o-do-thi-kim-hoa-me-linh',
          'truong-thcs-to-hieu-vinh-yen-vinh-phuc',
        ],
        featuredOnHome: true,
      },
      {
        id: 'prj-8',
        slug: 'truong-thcs-to-hieu-vinh-yen-vinh-phuc',
        title: 'Trường THCS Tô Hiệu Vĩnh Yên — Thí nghiệm nén tĩnh cọc D350',
        category: 'Thí nghiệm nén tĩnh cọc',
        serviceOption: 'Thí nghiệm nén tĩnh cọc',
        location: 'Thành phố Vĩnh Yên, tỉnh Vĩnh Phúc',
        image: DEFAULT_IMAGES.staticJackSquarePile,
        imageAlt:
          'Lắp đặt kích thủy lực và hệ dầm chuẩn thí nghiệm nén tĩnh cọc tại Trường THCS Tô Hiệu Vĩnh Yên',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.staticRigYard,
            alt: 'Bố trí giàn đối trọng bê tông và phương tiện cẩu tải tại công trường Vĩnh Yên',
            caption: 'Tập kết và lắp dựng hệ dầm chính I cùng khối đối trọng bê tông tại hiện trường',
          },
          {
            src: DEFAULT_IMAGES.staticDialGaugeClose,
            alt: 'Kiểm tra chỉ số đồng hồ so đo độ lún và đồng hồ áp suất',
            caption: 'Ghi nhận chuyển vị đầu cọc và áp suất kích thủy lực ở độ chính xác 0,01mm',
          },
          {
            src: DEFAULT_IMAGES.staticEngineerLog,
            alt: 'Kỹ sư TMC trực tiếp kiểm tra số liệu dưới gầm giàn nén tĩnh',
            caption: 'Cán bộ thí nghiệm viên túc trực theo dõi ổn định độ lún trong suốt ca thử tải',
          },
        ],
        summary:
          'Triển khai thí nghiệm nén tĩnh cọc D350 và kiểm định vật liệu đầu vào phục vụ xây dựng công trình Trường THCS Tô Hiệu tại Tp. Vĩnh Yên.',
        overview:
          'Nhằm bảo đảm độ tin cậy tuyệt đối cho kết cấu móng công trình giáo dục tại thành phố Vĩnh Yên, TMC đã thực hiện thí nghiệm nén tĩnh cọc D350 với quy trình kiểm soát chặt chẽ từ khâu hiệu chuẩn thiết bị đến bàn giao báo cáo.',
        scopeOfWork: [
          'Chuẩn bị đầu cọc phẳng vuông góc trục cọc, hàn bản mã phân bố tải và lắp đặt dầm chuẩn độc lập.',
          'Thực hiện thí nghiệm nén tĩnh theo các cấp tải tiêu chuẩn, kiểm tra hồi phục đàn hồi sau khi dỡ tải.',
          'Kiểm định song song mẫu bê tông và cốt thép tại Phòng thí nghiệm LAS-XD 1381.',
        ],
        methodsUsed: 'Thí nghiệm nén tĩnh cọc ép dọc trục (TCVN 9393:2012)',
        pileSpec: 'Cọc D350',
        maxTestLoad: 'Đạt 200% tải trọng thiết kế cọc',
        standardRef: 'TCVN 9393:2012 · LAS-XD 1381',
        relatedSlugs: [
          'truong-thcs-nguyen-truong-to-ha-noi',
          'trung-tam-bao-tro-xa-hoi-tinh-yen-bai',
        ],
        featuredOnHome: false,
      },
      {
        id: 'prj-9',
        slug: 'trung-tam-bao-tro-xa-hoi-tinh-yen-bai',
        title: 'Trung tâm Bảo trợ xã hội tỉnh Yên Bái — Thí nghiệm nén tĩnh & kiểm định cọc',
        category: 'Thí nghiệm nén tĩnh cọc',
        serviceOption: 'Thí nghiệm nén tĩnh cọc',
        location: 'Thành phố Yên Bái, tỉnh Yên Bái',
        image: DEFAULT_IMAGES.staticJackBlueBeam,
        imageAlt:
          'Kích thủy lực nén tĩnh đầu cọc và thiết bị điều khiển tại dự án Trung tâm Bảo trợ xã hội tỉnh Yên Bái',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.staticEngineerCalib,
            alt: 'Kỹ sư TMC xuất trình Giấy chứng nhận hiệu chuẩn thiết bị trước khi nén tĩnh',
            caption: 'Kiểm tra tem và Giấy chứng nhận hiệu chuẩn thiết bị đo trước sự chứng kiến của TVGS',
          },
          {
            src: DEFAULT_IMAGES.staticTechDialCheck,
            alt: 'Kỹ thuật viên cân chỉnh bộ gá đồng hồ đo lún và kích thủy lực',
            caption: 'Căn chỉnh thẳng hàng đồng hồ so trên thanh chuẩn trước khi tăng tải',
          },
          {
            src: DEFAULT_IMAGES.staticJackBoredPile,
            alt: 'Hệ kích thủy lực ép dọc trục trên đầu cọc thử tải',
            caption: 'Kích thủy lực tác dụng lực dọc trục truyền qua dầm phụ và dầm chính phản lực',
          },
        ],
        summary:
          'Thực hiện thí nghiệm nén tĩnh kiểm tra sức chịu tải cọc nền móng cho dự án Trung tâm Bảo trợ xã hội tỉnh Yên Bái, đáp ứng điều kiện địa hình trung du miền núi.',
        overview:
          'Tại tỉnh Yên Bái, đội thí nghiệm hiện trường của TMC vượt điều kiện địa hình và thời tiết để vận chuyển hệ dầm thép, đối trọng và kích thủy lực công suất lớn hoàn thành thí nghiệm nén tĩnh cọc đúng tiến độ cam kết với Chủ đầu tư.',
        scopeOfWork: [
          'Vận chuyển, lắp đặt giàn chất tải đối trọng và cân chỉnh kích thủy lực đồng tâm với đầu cọc thử.',
          'Xuất trình đầy đủ hồ sơ hiệu chuẩn thiết bị đo, phối hợp tư vấn giám sát ghi chép số liệu công khai, minh bạch.',
          'Lập báo cáo tổng hợp đánh giá khả năng chịu tải nền móng làm cơ sở nghiệm thu phần móng công trình.',
        ],
        methodsUsed: 'Thí nghiệm nén tĩnh cọc đối trọng bê tông · Kiểm định LAS-XD 1381',
        pileSpec: 'Cọc BTCT nền móng công trình dân dụng',
        maxTestLoad: 'Thí nghiệm đạt 100% quy trình cấp tải thiết kế',
        standardRef: 'TCVN 9393:2012 · 265/GCN-BXD',
        relatedSlugs: [
          'tuyen-duong-dt325b-cau-ngoc-thap-phu-tho',
          'truong-thcs-to-hieu-vinh-yen-vinh-phuc',
        ],
        featuredOnHome: false,
      },
    ],
    news: [
      {
        id: 'news-1',
        slug: 'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
        title:
          'Thí nghiệm nén tĩnh cọc theo TCVN 9393:2012: Chuẩn mực kiểm định sức chịu tải nền móng',
        category: 'Hoạt động công ty',
        date: '2026-11-24',
        featured: true,
        image: DEFAULT_IMAGES.staticCraneFull,
        imageAlt:
          'Hệ kích thủy lực, cẩu KATO và giàn đối trọng thí nghiệm nén tĩnh cọc của TMC tại hiện trường',
        summary:
          'Thí nghiệm nén tĩnh cọc bằng tải trọng ép dọc trục là phương pháp trực tiếp và tin cậy nhất để xác định sức chịu tải thực tế của cọc trước khi thi công phần thân.',
        paragraphs: [
          'Trong công tác quản lý chất lượng nền móng công trình dân dụng, công nghiệp và giao thông, thí nghiệm nén tĩnh cọc bằng tải trọng tĩnh ép dọc trục (TCVN 9393:2012) giữ vai trò thước đo chuẩn xác nhất để kiểm chứng sức chịu tải thiết kế và độ lún ổn định của cọc.',
          'Tại Công ty Cổ phần Tư vấn Kiểm định Xây dựng TMC, đội ngũ kỹ sư Địa chất công trình – Địa kỹ thuật cùng tổ vận hành máy, cẩu trực tiếp triển khai hệ thống dầm chính I, kích thủy lực công suất từ 100T đến 800T và đồng hồ đo chuyển vị đã qua kiểm định nghiêm ngặt.',
        ],
        subheading: 'Kết hợp đồng bộ Nén tĩnh với PDA-8G, Siêu âm CHUM và PIT',
        secondaryParagraphs: [
          'Bên cạnh các cọc thí nghiệm nén tĩnh đại diện, TMC triển khai kết hợp phương pháp biến dạng lớn PDA (TCVN 11321:2016; ASTM D4945), siêu âm cọc khoan nhồi CHUM (TCVN 9396:2012) và đo biến dạng nhỏ PIT (TCVN 9397:2012) để bao phủ toàn bộ lưới cọc công trình.',
          'Mọi kết quả thí nghiệm hiện trường đều được đối chiếu, kiểm soát chất lượng theo hệ thống Phòng thí nghiệm VLXD và kiểm định công trình LAS-XD 1381 (Giấy chứng nhận 265/GCN-BXD), bảo đảm hồ sơ nghiệm thu minh bạch và đúng tiến độ cho Chủ đầu tư.',
        ],
        supportingImages: [
          {
            src: DEFAULT_IMAGES.staticEngineerLog,
            alt: 'Kỹ sư TMC kiểm tra thông số đồng hồ độ lún dưới giàn nén tĩnh trên công trường',
          },
          {
            src: DEFAULT_IMAGES.staticDualJacks,
            alt: 'Cụm kích thủy lực và hệ dầm chuẩn đo chuyển vị thí nghiệm nén tĩnh cọc',
          },
        ],
        relatedSlugs: [
          'ket-hop-pda-chum-pit-kiem-soat-chat-luong-coc',
          'phong-thi-nghiem-las-xd-1381-kiem-dinh-thiet-bi',
        ],
      },
      {
        id: 'news-2',
        slug: 'ket-hop-pda-chum-pit-kiem-soat-chat-luong-coc',
        title:
          'Ứng dụng đồng bộ PDA-8G, Siêu âm CHUM & PIT trong kiểm soát chất lượng cọc đại trà',
        category: 'Dự án thi công',
        date: '2026-11-12',
        featured: false,
        image: DEFAULT_IMAGES.equipmentPdaChum,
        imageAlt: 'Thiết bị kiểm tra cọc động PDA-8G và bộ đầu đo siêu âm CHUM',
        summary:
          'Giải pháp kết hợp thử nghiệm không phá hủy siêu âm CHUM, biến dạng nhỏ PIT và biến dạng lớn PDA giúp phát hiện sớm khuyết tật thân cọc trên các đại công trường.',
        paragraphs: [
          'Đối với các dự án khu đô thị và nhà máy khu công nghiệp có số lượng hàng trăm cọc như Khu đô thị mới Trung Minh A (71 cọc kiểm tra) hay Nhà máy ECONY VINA Bắc Giang, việc chỉ nén tĩnh một số lượng cọc giới hạn không đủ để đánh giá toàn diện tính liên tục của từng thân cọc.',
          'Sử dụng thiết bị siêu âm cọc khoan nhồi CHUM (Israel, tầm đo 0÷100m), thiết bị đo biến dạng nhỏ PIT (Mỹ) và thiết bị thử động biến dạng lớn PDA-8G màn hình cảm ứng giúp rút ngắn thời gian kiểm tra tại hiện trường mà vẫn kiểm soát chặt chẽ rủi ro gãy cọc, co thắt hay rỗ bê tông.',
        ],
        subheading: 'Tối ưu tiến độ bàn giao mặt bằng thi công',
        secondaryParagraphs: [
          'Đội thí nghiệm hiện trường của TMC có thể triển khai song song nhiều tổ máy ngay sau khi cọc đạt tuổi bê tông hoặc sau khi kết thúc ép/đóng cọc, giúp nhà thầu kịp thời xử lý kỹ thuật và chuyển bước đổ bê tông đài móng đúng kế hoạch.',
        ],
        supportingImages: [
          {
            src: DEFAULT_IMAGES.projectIndustrialPark,
            alt: 'Mặt bằng đài móng nhà máy công nghiệp',
          },
          {
            src: DEFAULT_IMAGES.aboutTeamSite,
            alt: 'Kỹ sư phân tích số liệu sóng ứng suất tại hiện trường',
          },
        ],
        relatedSlugs: [
          'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
          'luu-y-ky-thuat-kiem-dinh-nen-mong-giao-thong',
        ],
      },
      {
        id: 'news-3',
        slug: 'phong-thi-nghiem-las-xd-1381-kiem-dinh-thiet-bi',
        title:
          'Phòng thí nghiệm LAS-XD 1381 hoàn thành kiểm định định kỳ hệ thống kích thủy lực & máy kéo nén',
        category: 'Thông báo công ty',
        date: '2026-10-30',
        featured: false,
        image: DEFAULT_IMAGES.staticDualJacks,
        imageAlt: 'Hệ thống kích thủy lực, bơm áp và đồng hồ đo của TMC đã hiệu chuẩn tại hiện trường',
        summary:
          'TMC hoàn tất hiệu chuẩn toàn bộ hệ thống kích thủy lực đến 800 tấn, máy kéo nén vạn năng 1000kN và các thiết bị đo đạc phục vụ 50 phép thử chuyên ngành.',
        paragraphs: [
          'Phòng thí nghiệm VLXD và kiểm định công trình LAS-XD 1381 (đặt tại Số 5, xóm 4, thôn Ngọc Chi, xã Vĩnh Ngọc, huyện Đông Anh, Hà Nội) vừa hoàn thành đợt kiểm định, hiệu chuẩn định kỳ toàn bộ trang thiết bị đo lường chủ yếu.',
          'Các thiết bị được hiệu chuẩn gồm: kích thủy lực KN800 (800T), KN500 (500T), KN350 (350T), KN300, KN100, đồng hồ áp suất 0÷60MPa, đồng hồ đo độ lún 0÷50mm, máy kéo nén vạn năng KN1000, máy toàn đạc điện tử Thụy Sĩ và cân kỹ thuật Nhật Bản.',
        ],
        subheading: 'Đáp ứng 50 chỉ tiêu theo Giấy chứng nhận 265/GCN-BXD',
        secondaryParagraphs: [
          'Việc duy trì tem kiểm định hợp chuẩn bảo đảm tính pháp lý và độ chính xác cao nhất cho tất cả 50 phép thử được Bộ Xây dựng chứng nhận: từ xi măng, bê tông, cốt liệu, thép xây dựng đến thử nghiệm cọc tại hiện trường và phân tích hóa nước xây dựng.',
        ],
        supportingImages: [
          {
            src: DEFAULT_IMAGES.staticHydraulicPump,
            alt: 'Máy bơm thủy lực điện DYB-63F1 và đồng hồ áp suất MPa đã hiệu chuẩn',
          },
          {
            src: DEFAULT_IMAGES.staticEngineerCalib,
            alt: 'Kỹ sư TMC kiểm tra Giấy chứng nhận hiệu chuẩn kích thủy lực và đồng hồ so tại hiện trường',
          },
        ],
        relatedSlugs: [
          'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
          'ket-hop-pda-chum-pit-kiem-soat-chat-luong-coc',
        ],
      },
      {
        id: 'news-4',
        slug: 'luu-y-ky-thuat-kiem-dinh-nen-mong-giao-thong',
        title:
          'Lưu ý kỹ thuật khi thí nghiệm nén tĩnh và kiểm tra cốt liệu công trình giao thông',
        category: 'Tiêu chuẩn & Kỹ thuật',
        date: '2026-10-14',
        featured: false,
        image: DEFAULT_IMAGES.staticHeavyBeamJack,
        imageAlt: 'Hệ dầm phản lực thép hạng nặng và kích thủy lực thí nghiệm nén tĩnh cọc công trình giao thông',
        summary:
          'Kinh nghiệm thực tiễn từ dự án tuyến đường ĐT 325B đi cầu Ngọc Tháp về phối hợp thí nghiệm nén tĩnh cọc BTCT 400×400 và kiểm soát vật liệu nền đường.',
        paragraphs: [
          'Các công trình cầu đường và tuyến cứu hộ cứu nạn thường thi công trải dài qua nhiều vùng địa chất thay đổi liên tục, chịu tải trọng động lớn của phương tiện giao thông trong suốt vòng đời khai thác.',
          'Từ thực tế triển khai thí nghiệm nén tĩnh cọc BTCT 350×350 và 400×400 (Ptn = 138,36T) tại tuyến ĐT 325B (Phú Thọ), đội ngũ kỹ sư TMC nhấn mạnh tầm quan trọng của việc chuẩn bị mặt bằng kê kích vững chắc và kiểm soát chặt chất lượng cốt liệu đá dăm, bê tông theo TCVN 7572 và TCVN 3118.',
        ],
        subheading: 'Chuẩn bị hiện trường giúp rút ngắn 30% thời gian thử tải',
        secondaryParagraphs: [
          'Việc phối hợp sớm giữa Chủ đầu tư, Tư vấn giám sát và đơn vị kiểm định LAS-XD 1381 ngay từ khâu chọn cọc thí nghiệm, san gạt mặt bằng vận chuyển đối trọng giúp quá trình chất tải diễn ra an toàn, liên tục và đạt độ tin cậy cao.',
        ],
        supportingImages: [
          {
            src: DEFAULT_IMAGES.staticJackSquarePile,
            alt: 'Bố trí kích thủy lực và dầm chuẩn trên đầu cọc vuông BTCT 400x400',
          },
          {
            src: DEFAULT_IMAGES.projectBridgeInfra,
            alt: 'Công trình giao thông và mố trụ cầu kiểm định nền móng',
          },
        ],
        relatedSlugs: [
          'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
          'phong-thi-nghiem-las-xd-1381-kiem-dinh-thiet-bi',
        ],
      },
      {
        id: 'news-5',
        slug: 'hoan-thanh-thi-nghiem-71-coc-khu-do-thi-trung-minh-a',
        title:
          'TMC hoàn thành kiểm tra chất lượng 71 cọc D300 tại Khu đô thị mới Trung Minh A',
        category: 'Dự án thi công',
        date: '2026-09-22',
        featured: false,
        image: DEFAULT_IMAGES.projectIndustrialPark,
        imageAlt: 'Mặt bằng thi công nền móng dự án khu đô thị quy mô lớn',
        summary:
          'Đội thí nghiệm hiện trường TMC bàn giao đầy đủ hồ sơ kiểm định nhóm 71 cọc D300 tại Tp. Hòa Bình đúng tiến độ cam kết với chủ đầu tư.',
        paragraphs: [
          'Sau thời gian triển khai liên tục tại phường Trung Minh, Tp. Hòa Bình, đội thí nghiệm hiện trường TMC đã hoàn tất công tác kiểm tra chất lượng và độ toàn vẹn cho toàn bộ 71 cọc D300 thuộc dự án Khu đô thị mới Trung Minh A.',
          'Quá trình đo đạc được thực hiện tuân thủ chặt chẽ quy trình kỹ thuật TCVN 9397:2012, có sự chứng kiến trực tiếp của đại diện Chủ đầu tư và Tư vấn giám sát.',
        ],
        subheading: 'Khẳng định năng lực triển khai dự án quy mô lớn tại các tỉnh phía Bắc',
        secondaryParagraphs: [
          'Bên cạnh Hà Nội, TMC liên tục mở rộng phạm vi phục vụ tới Hòa Bình, Phú Thọ, Yên Bái, Vĩnh Phúc, Bắc Giang, Bắc Ninh và Hưng Yên với phương châm "Uy tín tạo dựng thành công".',
        ],
        supportingImages: [
          {
            src: DEFAULT_IMAGES.staticRigDualStack,
            alt: 'Giàn đối trọng nén tĩnh đối chứng tại công trường khu đô thị',
          },
          {
            src: DEFAULT_IMAGES.aboutTeamSite,
            alt: 'Tổ kỹ thuật TMC kiểm tra số liệu tại hiện trường',
          },
        ],
        relatedSlugs: [
          'ket-hop-pda-chum-pit-kiem-soat-chat-luong-coc',
          'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
        ],
      },
      {
        id: 'news-6',
        slug: 'tmc-dong-hanh-cung-cac-du-an-giao-duc-va-y-te-xa-hoi',
        title:
          'TMC đồng hành kiểm định nền móng tại nhiều công trình trường học và trung tâm công cộng',
        category: 'Hoạt động công ty',
        date: '2026-09-05',
        featured: false,
        image: DEFAULT_IMAGES.staticEngineerLog,
        imageAlt: 'Kỹ sư TMC thực hiện đo đạc thí nghiệm nén tĩnh cọc công trình trường học',
        summary:
          'Từ Trường THCS Nguyễn Trường Tộ, Trường Tiểu học Trung Giã đến Trường Edison Ecopark và Trung tâm Bảo trợ xã hội Yên Bái, TMC luôn đặt an toàn lên hàng đầu.',
        paragraphs: [
          'Các công trình trường học, cơ sở y tế và trung tâm hoạt động thanh thiếu niên đòi hỏi mức độ an toàn kết cấu và chất lượng vật liệu cao nhất nhằm bảo vệ cộng đồng lâu dài.',
          'Trong thời gian qua, TMC vinh dự được tin tưởng giao thực hiện thí nghiệm nén tĩnh cọc và kiểm định chất lượng tại hàng loạt dự án giáo dục – công cộng: Trường THCS Mai Đình – Tiên Dược (Sóc Sơn), Trường THCS Nguyễn Trường Tộ (Đống Đa), Trường Edison Ecopark (Hưng Yên), Trường THCS Tô Hiệu (Vĩnh Yên) và Trung tâm Bảo trợ xã hội tỉnh Yên Bái.',
        ],
        subheading: 'Cam kết chất lượng tốt nhất và đúng tiến độ',
        secondaryParagraphs: [
          'Với đội ngũ kỹ sư, thí nghiệm viên lành nghề cùng quy trình kiểm soát phòng LAS-XD 1381, TMC cam kết tiếp tục mang đến những kết quả thí nghiệm khách quan, chuẩn xác cho mọi công trình.',
        ],
        supportingImages: [
          {
            src: DEFAULT_IMAGES.staticRigCraneLoad,
            alt: 'Cẩu lắp đặt hệ đối trọng bê tông tại công trường trường học',
          },
          {
            src: DEFAULT_IMAGES.staticTechDialCheck,
            alt: 'Kỹ thuật viên TMC kiểm tra đồng hồ đo độ lún dưới giàn nén tĩnh',
          },
        ],
        relatedSlugs: [
          'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
          'phong-thi-nghiem-las-xd-1381-kiem-dinh-thiet-bi',
        ],
      },
    ],
    mediaLibrary: [
      {
        id: 'img-1',
        title: 'Cẩu KATO & giàn đối trọng nén tĩnh cọc',
        alt: 'Giàn đối trọng bê tông, cẩu KATO và kỹ sư TMC tại hiện trường thí nghiệm nén tĩnh',
        caption: 'Toàn cảnh giàn đối trọng bê tông và cẩu lắp đặt thí nghiệm nén tĩnh cọc',
        url: DEFAULT_IMAGES.staticCraneFull,
        category: 'Hiện trường',
        showInGallery: true,
        createdAt: '2026-10-01T08:00:00.000Z',
      },
      {
        id: 'img-static-2',
        title: 'Giàn dầm thép chữ I & hai khối đối trọng',
        alt: 'Hệ dầm chính thép chữ I và đối trọng hai bên giàn nén tĩnh cọc',
        caption: 'Hệ dầm phản lực thép chữ I và đối trọng bê tông tiêu chuẩn',
        url: DEFAULT_IMAGES.staticRigDualStack,
        category: 'Hiện trường',
        showInGallery: true,
        createdAt: '2026-10-01T08:02:00.000Z',
      },
      {
        id: 'img-static-3',
        title: 'Cẩu chất tải khối đối trọng bê tông',
        alt: 'Cẩu KATO chất tải hoàn thiện giàn đối trọng bê tông nén tĩnh cọc',
        caption: 'Chất tải đối trọng bê tông đáp ứng thí nghiệm cọc tải trọng lớn',
        url: DEFAULT_IMAGES.staticRigCraneLoad,
        category: 'Dự án',
        showInGallery: true,
        createdAt: '2026-10-01T08:04:00.000Z',
      },
      {
        id: 'img-static-4',
        title: 'Cụm 2 kích thủy lực song song & bơm áp',
        alt: 'Hai kích thủy lực song song, bơm áp và đồng hồ đo lún dưới dầm phản lực',
        caption: 'Cụm 2 kích thủy lực đồng bộ bơm áp và đồng hồ so dưới dầm chính',
        url: DEFAULT_IMAGES.staticDualJacks,
        category: 'Thiết bị',
        showInGallery: true,
        createdAt: '2026-10-01T08:06:00.000Z',
      },
      {
        id: 'img-static-5',
        title: 'Đồng hồ đo độ lún & đồng hồ áp suất',
        alt: 'Đồng hồ so đo độ lún 0,01mm trên dầm chuẩn và đồng hồ áp suất kích thủy lực',
        caption: 'Đọc đồng thời đồng hồ đo độ lún trên dầm chuẩn và áp suất kích',
        url: DEFAULT_IMAGES.staticDialGaugeClose,
        category: 'Thiết bị',
        showInGallery: true,
        createdAt: '2026-10-01T08:08:00.000Z',
      },
      {
        id: 'img-static-6',
        title: 'Bố trí giàn đối trọng tại công trường',
        alt: 'Giàn đối trọng bê tông và phương tiện cẩu lắp tại bãi thử tải cọc',
        caption: 'Thi công lắp dựng hệ giàn đối trọng nén tĩnh tại công trường',
        url: DEFAULT_IMAGES.staticRigYard,
        category: 'Dự án',
        showInGallery: true,
        createdAt: '2026-10-01T08:10:00.000Z',
      },
      {
        id: 'img-static-7',
        title: 'Kích thủy lực dưới dầm phản lực xanh',
        alt: 'Kích thủy lực đặt đồng tâm trên đầu cọc dưới dầm phản lực thép',
        caption: 'Kích thủy lực truyền tải trọng dọc trục lên đầu cọc thí nghiệm',
        url: DEFAULT_IMAGES.staticJackGreenBeam,
        category: 'Hiện trường',
        showInGallery: true,
        createdAt: '2026-10-01T08:12:00.000Z',
      },
      {
        id: 'img-static-8',
        title: 'Nén tĩnh đầu cọc tròn BTLT D500',
        alt: 'Kích thủy lực và dầm chuẩn gắn đồng hồ so trên đầu cọc tròn bê tông',
        caption: 'Thí nghiệm nén tĩnh cọc tròn bê tông ly tâm và cọc khoan nhồi',
        url: DEFAULT_IMAGES.staticJackBoredPile,
        category: 'Hiện trường',
        showInGallery: true,
        createdAt: '2026-10-01T08:14:00.000Z',
      },
      {
        id: 'img-static-9',
        title: 'Kích thủy lực trên đầu cọc vuông BTCT',
        alt: 'Bố trí kích thủy lực, dầm phụ và thiết bị điều khiển tại hố thử cọc vuông',
        caption: 'Lắp đặt hoàn chỉnh hệ kích và dầm chuẩn trên đầu cọc BTCT vuông',
        url: DEFAULT_IMAGES.staticJackSquarePile,
        category: 'Dự án',
        showInGallery: true,
        createdAt: '2026-10-01T08:16:00.000Z',
      },
      {
        id: 'img-static-10',
        title: 'Hệ kích nén tĩnh & tủ điều khiển công trường',
        alt: 'Hệ kích thủy lực dưới dầm phản lực xanh cùng thiết bị cấp tải',
        caption: 'Cụm kích thủy lực và thiết bị cấp áp kiểm tra sức chịu tải cọc',
        url: DEFAULT_IMAGES.staticJackBlueBeam,
        category: 'Thiết bị',
        showInGallery: true,
        createdAt: '2026-10-01T08:18:00.000Z',
      },
      {
        id: 'img-static-11',
        title: 'Kiểm tra Giấy chứng nhận hiệu chuẩn thiết bị',
        alt: 'Kỹ sư TMC cầm Giấy chứng nhận hiệu chuẩn kích thủy lực và kiểm tra đồng hồ so',
        caption: 'Đối chiếu Giấy chứng nhận hiệu chuẩn thiết bị trước khi gia tải thử cọc',
        url: DEFAULT_IMAGES.staticEngineerCalib,
        category: 'Hiện trường',
        showInGallery: true,
        createdAt: '2026-10-01T08:20:00.000Z',
      },
      {
        id: 'img-static-12',
        title: 'Dầm phản lực hạng nặng & kích thủy lực',
        alt: 'Dầm thép phản lực cỡ lớn, kích thủy lực và thanh chuẩn đo chuyển vị đầu cọc',
        caption: 'Hệ dầm phản lực tải trọng lớn phục vụ thí nghiệm cọc cầu đường & nhà cao tầng',
        url: DEFAULT_IMAGES.staticHeavyBeamJack,
        category: 'Dự án',
        showInGallery: true,
        createdAt: '2026-10-01T08:22:00.000Z',
      },
      {
        id: 'img-static-13',
        title: 'Bơm thủy lực điện DYB-63F1 & đồng hồ MPa',
        alt: 'Máy bơm thủy lực điện DYB-63F1 kèm đồng hồ đo áp suất 0-60 MPa đã hiệu chuẩn',
        caption: 'Trạm bơm thủy lực điện DYB-63F1 đồng bộ đồng hồ áp suất chuẩn xác',
        url: DEFAULT_IMAGES.staticHydraulicPump,
        category: 'Thiết bị',
        showInGallery: true,
        createdAt: '2026-10-01T08:24:00.000Z',
      },
      {
        id: 'img-static-14',
        title: 'Căn chỉnh đồng hồ đo độ lún tại hố thử',
        alt: 'Kỹ thuật viên căn chỉnh đồng hồ đo độ lún và hệ kích thủy lực dưới dầm',
        caption: 'Căn chỉnh đồng hồ so độ chính xác 0,01mm trước các cấp gia tải',
        url: DEFAULT_IMAGES.staticTechDialCheck,
        category: 'Hiện trường',
        showInGallery: true,
        createdAt: '2026-10-01T08:26:00.000Z',
      },
      {
        id: 'img-static-15',
        title: 'Kỹ sư TMC ghi chép số liệu nén tĩnh cọc',
        alt: 'Cán bộ kỹ thuật TMC mặc đồng phục ghi nhận số liệu đồng hồ đo dưới giàn nén tĩnh',
        caption: 'Kỹ sư TMC túc trực ghi chép biểu đồ tải trọng – độ lún tại hiện trường',
        url: DEFAULT_IMAGES.staticEngineerLog,
        category: 'Hiện trường',
        showInGallery: true,
        createdAt: '2026-10-01T08:28:00.000Z',
      },
      {
        id: 'img-5',
        title: 'Thiết bị PDA-8G, CHUM & PIT',
        alt: 'Thiết bị thử động PDA-8G và siêu âm CHUM của TMC',
        caption: 'Hệ thiết bị kiểm tra biến dạng lớn PDA-8G, siêu âm CHUM và PIT',
        url: DEFAULT_IMAGES.equipmentPdaChum,
        category: 'Thiết bị',
        showInGallery: true,
        createdAt: '2026-10-01T08:30:00.000Z',
      },
      {
        id: 'img-3',
        title: 'Kiểm định siêu âm cọc khoan nhồi CHUM',
        alt: 'Đội ngũ kỹ sư kiểm tra chất lượng cọc khoan nhồi tại hiện trường',
        caption: 'Kiểm tra tính đồng nhất thân cọc khoan nhồi bằng siêu âm CHUM',
        url: DEFAULT_IMAGES.aboutTeamSite,
        category: 'Hiện trường',
        showInGallery: false,
        createdAt: '2026-10-01T08:35:00.000Z',
      },
      {
        id: 'img-4',
        title: 'Công trình giao thông & cầu đường',
        alt: 'Kiểm định nền móng công trình giao thông và cầu đường',
        caption: 'Kiểm định cọc công trình giao thông — Tuyến ĐT 325B đi cầu Ngọc Tháp',
        url: DEFAULT_IMAGES.projectBridgeInfra,
        category: 'Dự án',
        showInGallery: false,
        createdAt: '2026-10-01T08:40:00.000Z',
      },
      {
        id: 'img-6',
        title: 'Mặt bằng dự án khu công nghiệp',
        alt: 'Các dự án thí nghiệm và kiểm định xây dựng TMC đã thực hiện',
        caption: 'Thi công kiểm định nền móng tại dự án nhà máy & khu đô thị',
        url: DEFAULT_IMAGES.projectIndustrialPark,
        category: 'Dự án',
        showInGallery: false,
        createdAt: '2026-10-01T08:45:00.000Z',
      },
    ],
    siteSlots: {
      heroBanner: DEFAULT_IMAGES.staticCraneFull,
      aboutBanner: DEFAULT_IMAGES.staticRigDualStack,
      aboutCompanyPhoto: DEFAULT_IMAGES.staticEngineerLog,
      projectsBanner: DEFAULT_IMAGES.staticRigCraneLoad,
      newsBanner: DEFAULT_IMAGES.projectIndustrialPark,
      contactBanner: DEFAULT_IMAGES.staticEngineerLog,
      competencyTeam: DEFAULT_IMAGES.staticEngineerLog,
      competencyEquipment: DEFAULT_IMAGES.equipmentPdaChum,
      competencyStaticLoad: DEFAULT_IMAGES.staticHeavyBeamJack,
      equipmentFieldCard: DEFAULT_IMAGES.equipmentPdaChum,
    },
  };
}
