import type { PublicCmsData } from '../src/types/cms.ts';

export const DEFAULT_IMAGES = {
  heroPileTesting: '/src/assets/images/hero_pile_testing_1796744357631.jpg',
  aboutTeamSite: '/src/assets/images/about_team_site_1796744357215.jpg',
  equipmentPdaChum: '/src/assets/images/equipment_pda_chum_1796744358593.jpg',
  labLasxd1381: '/src/assets/images/lab_lasxd_1381_1796744359728.jpg',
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
          role: 'Giám đốc · Người đại diện theo pháp luật',
          bio: 'Điều hành hoạt động tư vấn kiểm định xây dựng và quản lý chất lượng dự án TMC.',
          accent: false,
        },
        {
          id: 'tm-2',
          name: 'Vũ Duy Tiến',
          initials: 'VT',
          role: 'Kỹ sư Địa chất công trình – Địa kỹ thuật (Hạng II)',
          bio: 'Chủ trì kỹ thuật khảo sát địa chất công trình & kiểm định nền móng.',
          accent: true,
        },
        {
          id: 'tm-3',
          name: 'Phạm Đức Minh',
          initials: 'PM',
          role: 'Chuyên gia thí nghiệm hiện trường cọc (IBST)',
          bio: 'Phụ trách thí nghiệm kiểm tra độ toàn vẹn và sức chịu tải của cọc.',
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
        image: DEFAULT_IMAGES.heroPileTesting,
        imageAlt: 'Thí nghiệm nén tĩnh cọc bằng tải trọng tĩnh',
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
        image: DEFAULT_IMAGES.labLasxd1381,
        imageAlt: 'Thí nghiệm vật liệu xây dựng tại phòng LAS-XD 1381',
        shortDesc:
          'Thực hiện 50 phép thử cơ lý xi măng, hỗn hợp bê tông, cát đá dăm, thép xây dựng, mối hàn và phân tích hóa nước xây dựng tại phòng thí nghiệm chuẩn Bộ Xây dựng.',
        highlights: [
          'Máy kéo nén vạn năng KN1000 (0÷1000kN) đã kiểm định',
          'Đầy đủ 50 phép thử vật liệu xây dựng hợp chuẩn Bộ Xây dựng',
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
        image: DEFAULT_IMAGES.heroPileTesting,
        imageAlt:
          'Thí nghiệm nén tĩnh cọc bê tông ly tâm D500 tải trọng 320T tại Khu nhà ở đô thị Kim Hoa',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.aboutTeamSite,
            alt: 'Kỹ sư TMC kiểm tra số liệu đồng hồ đo độ lún và biểu đồ nén tĩnh tại hiện trường',
            caption: 'Kỹ sư hiện trường kiểm tra độ lún và tải trọng giữ cấp theo TCVN 9393:2012',
          },
          {
            src: DEFAULT_IMAGES.projectIndustrialPark,
            alt: 'Mặt bằng đài cọc dự án khu đô thị',
            caption: 'Hệ cọc nền móng phục vụ công tác kiểm định sức chịu tải',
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
          'truong-quay-s1-dai-truyen-hinh-viet-nam',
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
            src: DEFAULT_IMAGES.labLasxd1381,
            alt: 'Phòng thí nghiệm LAS-XD 1381 kiểm tra chỉ tiêu cơ lý vật liệu',
            caption: 'Kiểm tra mẫu bê tông và cốt thép tại phòng LAS-XD 1381',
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
            src: DEFAULT_IMAGES.heroPileTesting,
            alt: 'Hệ kích thủy lực đối chứng tại công trường công nghiệp',
            caption: 'Phối hợp kiểm tra sức chịu tải cọc nhà máy công nghiệp',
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
        image: DEFAULT_IMAGES.projectBridgeInfra,
        imageAlt:
          'Thí nghiệm nén tĩnh cọc BTCT 400x400 tại tuyến đường ĐT 325B đi cầu Ngọc Tháp',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.heroPileTesting,
            alt: 'Thí nghiệm nén tĩnh cọc BTCT 400x400 với tải trọng 138,36 tấn',
            caption: 'Thí nghiệm nén tĩnh cọc BTCT 400×400 (Ptn = 138,36T) tại tuyến ĐT 325B',
          },
          {
            src: DEFAULT_IMAGES.labLasxd1381,
            alt: 'Kiểm định cốt liệu, bê tông công trình giao thông tại LAS-XD 1381',
            caption: 'Thí nghiệm cường độ bê tông, độ mài mòn Los Angeles cốt liệu đá dăm',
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
        featuredOnHome: true,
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
        title: 'Trường THCS Nguyễn Trường Tộ & Hệ thống công trình giáo dục',
        category: 'Thí nghiệm nén tĩnh cọc',
        serviceOption: 'Thí nghiệm nén tĩnh cọc',
        location: 'Số 20, ngõ 5 Láng Hạ, Q. Đống Đa, Tp. Hà Nội',
        image: DEFAULT_IMAGES.heroPileTesting,
        imageAlt:
          'Thí nghiệm nén tĩnh cọc BTCT 300x300 tải trọng 140T tại Trường THCS Nguyễn Trường Tộ',
        galleryImages: [
          {
            src: DEFAULT_IMAGES.aboutTeamSite,
            alt: 'Kỹ sư TMC kiểm định hệ thống kích thủy lực tại công trình trường học',
            caption: 'Công tác kiểm định nền móng các công trình giáo dục tại Hà Nội & lân cận',
          },
          {
            src: DEFAULT_IMAGES.labLasxd1381,
            alt: 'Thí nghiệm nén mẫu bê tông và kéo thép tại phòng LAS-XD 1381',
            caption: 'Thí nghiệm đối chứng mẫu bê tông và thép xây dựng tại LAS-XD 1381',
          },
        ],
        summary:
          'Thí nghiệm nén tĩnh cọc BTCT 300×300 (Ptn = 140T) tại Trường THCS Nguyễn Trường Tộ cùng chuỗi công trình trường học Mai Đình – Tiên Dược, Edison Ecopark, Tô Hiệu.',
        overview:
          'TMC là đối tác tin cậy trong công tác thí nghiệm nén tĩnh cọc và kiểm định chất lượng nền móng cho nhiều dự án giáo dục trọng điểm như Trường THCS Nguyễn Trường Tộ (Đống Đa), Trường THCS Mai Đình – Tiên Dược (Sóc Sơn, cọc 250×250 Ptn = 60T), Trường Tiểu học Trung Giã, Trường Edison Ecopark (D400) và Trường THCS Tô Hiệu Vĩnh Yên (D350).',
        scopeOfWork: [
          'Bố trí hệ chất tải đối trọng gọn gàng, an toàn tuyệt đối trong khu vực trường học và khu dân cư hiện hữu.',
          'Thực hiện nén tĩnh cọc BTCT 300×300 tới cấp tải 140 tấn và kiểm tra lún ổn định theo TCVN 9393:2012.',
          'Thí nghiệm đồng bộ vật liệu xây dựng (xi măng, cát, đá, bê tông, thép) theo danh mục LAS-XD 1381.',
        ],
        methodsUsed: 'Thí nghiệm nén tĩnh cọc (TCVN 9393:2012), Thí nghiệm LAS-XD 1381',
        pileSpec: 'Cọc BTCT 300×300 mm (cùng chuỗi dự án 250×250, D350, D400)',
        maxTestLoad: 'Ptn = 140 tấn (Nguyễn Trường Tộ) · 60–100 tấn (các điểm trường)',
        standardRef: 'TCVN 9393:2012 · 265/GCN-BXD',
        relatedSlugs: [
          'khu-nha-o-do-thi-kim-hoa-me-linh',
          'tuyen-duong-dt325b-cau-ngoc-thap-phu-tho',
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
        image: DEFAULT_IMAGES.heroPileTesting,
        imageAlt:
          'Hệ kích thủy lực và đối trọng thí nghiệm nén tĩnh cọc của TMC tại hiện trường',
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
            src: DEFAULT_IMAGES.aboutTeamSite,
            alt: 'Kỹ sư TMC kiểm tra thông số thí nghiệm cọc trên công trường',
          },
          {
            src: DEFAULT_IMAGES.labLasxd1381,
            alt: 'Phòng thí nghiệm LAS-XD 1381 tại Đông Anh, Hà Nội',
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
        image: DEFAULT_IMAGES.labLasxd1381,
        imageAlt: 'Phòng thí nghiệm VLXD và kiểm định công trình LAS-XD 1381',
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
            src: DEFAULT_IMAGES.equipmentPdaChum,
            alt: 'Đồng hồ áp suất và thiết bị đo đạc đã hiệu chuẩn',
          },
          {
            src: DEFAULT_IMAGES.heroPileTesting,
            alt: 'Kích thủy lực thí nghiệm nén tĩnh cọc hoạt động tại công trường',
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
        image: DEFAULT_IMAGES.projectBridgeInfra,
        imageAlt: 'Công trình giao thông và cầu đường sử dụng dịch vụ kiểm định của TMC',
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
            src: DEFAULT_IMAGES.aboutTeamSite,
            alt: 'Kiểm tra kỹ thuật hiện trường công trình cầu đường',
          },
          {
            src: DEFAULT_IMAGES.labLasxd1381,
            alt: 'Thí nghiệm nén mẫu bê tông và đá dăm tại phòng LAS-XD',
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
            src: DEFAULT_IMAGES.heroPileTesting,
            alt: 'Thiết bị thí nghiệm hiện trường của TMC',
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
        image: DEFAULT_IMAGES.aboutTeamSite,
        imageAlt: 'Đội ngũ kỹ sư TMC kiểm định cọc công trình trường học',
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
            src: DEFAULT_IMAGES.equipmentPdaChum,
            alt: 'Thiết bị kiểm định cọc của TMC',
          },
          {
            src: DEFAULT_IMAGES.labLasxd1381,
            alt: 'Phòng thí nghiệm VLXD LAS-XD 1381',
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
        title: 'Giàn nén tĩnh cọc hiện trường',
        alt: 'Thí nghiệm nén tĩnh cọc bằng tải trọng tĩnh tại công trường',
        caption: 'Thí nghiệm nén tĩnh cọc BTLT D500 (Ptn = 320T) — TCVN 9393:2012',
        url: DEFAULT_IMAGES.heroPileTesting,
        category: 'Hiện trường',
        showInGallery: true,
        createdAt: '2026-10-01T08:00:00.000Z',
      },
      {
        id: 'img-2',
        title: 'Phòng thí nghiệm LAS-XD 1381',
        alt: 'Phòng thí nghiệm VLXD và kiểm định công trình LAS-XD 1381',
        caption: 'Phòng thí nghiệm LAS-XD 1381 — Máy kéo nén vạn năng KN1000 & thử nghiệm VLXD',
        url: DEFAULT_IMAGES.labLasxd1381,
        category: 'Phòng thí nghiệm',
        showInGallery: true,
        createdAt: '2026-10-01T08:05:00.000Z',
      },
      {
        id: 'img-3',
        title: 'Đội ngũ kỹ sư kiểm định tại công trường',
        alt: 'Kỹ sư địa kỹ thuật TMC kiểm tra số liệu cọc tại công trường',
        caption: 'Đội ngũ kỹ sư ĐCCT – Địa kỹ thuật kiểm soát số liệu hiện trường',
        url: DEFAULT_IMAGES.aboutTeamSite,
        category: 'Hiện trường',
        showInGallery: true,
        createdAt: '2026-10-01T08:10:00.000Z',
      },
      {
        id: 'img-4',
        title: 'Công trình giao thông & cầu đường',
        alt: 'Kiểm định nền móng công trình giao thông và cầu đường',
        caption: 'Kiểm định cọc công trình giao thông — Tuyến ĐT 325B đi cầu Ngọc Tháp',
        url: DEFAULT_IMAGES.projectBridgeInfra,
        category: 'Dự án',
        showInGallery: true,
        createdAt: '2026-10-01T08:15:00.000Z',
      },
      {
        id: 'img-5',
        title: 'Thiết bị PDA-8G, CHUM & PIT',
        alt: 'Thiết bị thử động PDA-8G và siêu âm CHUM của TMC',
        caption: 'Hệ thiết bị kiểm tra biến dạng lớn PDA-8G, siêu âm CHUM và PIT',
        url: DEFAULT_IMAGES.equipmentPdaChum,
        category: 'Thiết bị',
        showInGallery: false,
        createdAt: '2026-10-01T08:20:00.000Z',
      },
      {
        id: 'img-6',
        title: 'Mặt bằng dự án khu công nghiệp',
        alt: 'Các dự án thí nghiệm và kiểm định xây dựng TMC đã thực hiện',
        caption: 'Thi công kiểm định nền móng tại dự án nhà máy & khu đô thị',
        url: DEFAULT_IMAGES.projectIndustrialPark,
        category: 'Dự án',
        showInGallery: false,
        createdAt: '2026-10-01T08:25:00.000Z',
      },
    ],
    siteSlots: {
      heroBanner: DEFAULT_IMAGES.heroPileTesting,
      aboutBanner: DEFAULT_IMAGES.labLasxd1381,
      aboutCompanyPhoto: DEFAULT_IMAGES.aboutTeamSite,
      projectsBanner: DEFAULT_IMAGES.projectIndustrialPark,
      newsBanner: DEFAULT_IMAGES.projectIndustrialPark,
      contactBanner: DEFAULT_IMAGES.aboutTeamSite,
      competencyTeam: DEFAULT_IMAGES.aboutTeamSite,
      competencyEquipment: DEFAULT_IMAGES.equipmentPdaChum,
      competencyLab: DEFAULT_IMAGES.labLasxd1381,
      competencyStaticLoad: DEFAULT_IMAGES.heroPileTesting,
      equipmentFieldCard: DEFAULT_IMAGES.equipmentPdaChum,
      equipmentLabCard: DEFAULT_IMAGES.labLasxd1381,
    },
  };
}
