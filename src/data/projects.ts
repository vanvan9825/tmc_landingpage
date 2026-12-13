import { IMAGES, type ServiceOption } from './site';

export type ProjectCategory =
  | 'Thí nghiệm nén tĩnh cọc'
  | 'Kiểm tra cọc động (PDA)'
  | 'Siêu âm cọc khoan nhồi (CHUM)'
  | 'Thí nghiệm biến dạng nhỏ (PIT)';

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
    slug: 'khu-nha-o-do-thi-kim-hoa-me-linh',
    title: 'Khu nhà ở đô thị Kim Hoa — Thí nghiệm nén tĩnh cọc BTLT D500',
    category: 'Thí nghiệm nén tĩnh cọc',
    serviceOption: 'Thí nghiệm nén tĩnh cọc',
    location: 'Xã Kim Hoa, huyện Mê Linh, Tp. Hà Nội',
    image: IMAGES.heroPileTesting,
    imageAlt: 'Thí nghiệm nén tĩnh cọc bê tông ly tâm D500 tải trọng 320T tại Khu nhà ở đô thị Kim Hoa',
    galleryImages: [
      {
        src: IMAGES.aboutTeamSite,
        alt: 'Kỹ sư TMC kiểm tra số liệu đồng hồ đo độ lún và biểu đồ nén tĩnh tại hiện trường',
        caption: 'Kỹ sư hiện trường kiểm tra độ lún và tải trọng giữ cấp theo TCVN 9393:2012',
      },
      {
        src: IMAGES.projectIndustrialPark,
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
  },
  {
    slug: 'truong-quay-s1-dai-truyen-hinh-viet-nam',
    title: 'Trường quay S1 và Quảng trường trung tâm Đài Truyền hình Việt Nam',
    category: 'Siêu âm cọc khoan nhồi (CHUM)',
    serviceOption: 'Siêu âm cọc khoan nhồi (CHUM)',
    location: '43 Nguyễn Chí Thanh, P. Ngọc Khánh, Q. Ba Đình, Tp. Hà Nội',
    image: IMAGES.aboutTeamSite,
    imageAlt: 'Kiểm tra chất lượng cọc đường kính D600 tại Trường quay S1 Đài Truyền hình Việt Nam',
    galleryImages: [
      {
        src: IMAGES.equipmentPdaChum,
        alt: 'Thiết bị siêu âm cọc khoan nhồi CHUM và máy kiểm tra cọc PDA-8G',
        caption: 'Thiết bị siêu âm cọc khoan nhồi CHUM (Israel, dải đo 0÷100m)',
      },
      {
        src: IMAGES.labLasxd1381,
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
  },
  {
    slug: 'nha-may-econyvina-kcn-yen-lu-bac-giang',
    title: 'Nhà máy Công ty TNHH ECONY VINA — KCN Yên Lư & VSIP Bắc Ninh II',
    category: 'Kiểm tra cọc động (PDA)',
    serviceOption: 'Kiểm tra cọc động (PDA)',
    location: 'KCN Yên Lư, huyện Yên Dũng, tỉnh Bắc Giang',
    image: IMAGES.projectIndustrialPark,
    imageAlt: 'Thí nghiệm kiểm tra cọc công trình nhà máy công nghiệp ECONY VINA tại KCN Yên Lư',
    galleryImages: [
      {
        src: IMAGES.equipmentPdaChum,
        alt: 'Thiết bị kiểm tra cọc động PDA-8G màn hình cảm ứng',
        caption: 'Phân tích sóng biến dạng lớn bằng thiết bị PDA-8G (Mỹ)',
      },
      {
        src: IMAGES.heroPileTesting,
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
  },
  {
    slug: 'tuyen-duong-dt325b-cau-ngoc-thap-phu-tho',
    title: 'Cải tạo, nâng cấp tuyến đường ĐT 325B nối đường Hồ Chí Minh đi cầu Ngọc Tháp',
    category: 'Thí nghiệm nén tĩnh cọc',
    serviceOption: 'Thí nghiệm nén tĩnh cọc',
    location: 'Thị xã Phú Thọ và huyện Lâm Thao, tỉnh Phú Thọ',
    image: IMAGES.projectBridgeInfra,
    imageAlt: 'Thí nghiệm nén tĩnh cọc BTCT 400x400 tại tuyến đường ĐT 325B đi cầu Ngọc Tháp',
    galleryImages: [
      {
        src: IMAGES.heroPileTesting,
        alt: 'Thí nghiệm nén tĩnh cọc BTCT 400x400 với tải trọng 138,36 tấn',
        caption: 'Thí nghiệm nén tĩnh cọc BTCT 400×400 (Ptn = 138,36T) tại tuyến ĐT 325B',
      },
      {
        src: IMAGES.labLasxd1381,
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
  },
  {
    slug: 'khu-do-thi-moi-trung-minh-a-hoa-binh',
    title: 'Khu đô thị mới Trung Minh A — Kiểm tra độ toàn vẹn 71 cọc D300',
    category: 'Thí nghiệm biến dạng nhỏ (PIT)',
    serviceOption: 'Thí nghiệm biến dạng nhỏ (PIT)',
    location: 'Phường Trung Minh, Tp. Hòa Bình, tỉnh Hòa Bình',
    image: IMAGES.equipmentPdaChum,
    imageAlt: 'Thí nghiệm kiểm tra độ toàn vẹn cọc bằng biến dạng nhỏ PIT tại Khu đô thị mới Trung Minh A',
    galleryImages: [
      {
        src: IMAGES.aboutTeamSite,
        alt: 'Đội thí nghiệm hiện trường TMC đo PIT trên mặt bằng cọc dự án',
        caption: 'Kiểm tra độ toàn vẹn và chiều dài cọc hàng loạt trên công trường',
      },
      {
        src: IMAGES.projectIndustrialPark,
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
  },
  {
    slug: 'truong-thcs-nguyen-truong-to-ha-noi',
    title: 'Trường THCS Nguyễn Trường Tộ & Hệ thống công trình giáo dục',
    category: 'Thí nghiệm nén tĩnh cọc',
    serviceOption: 'Thí nghiệm nén tĩnh cọc',
    location: 'Số 20, ngõ 5 Láng Hạ, Q. Đống Đa, Tp. Hà Nội',
    image: IMAGES.heroPileTesting,
    imageAlt: 'Thí nghiệm nén tĩnh cọc BTCT 300x300 tải trọng 140T tại Trường THCS Nguyễn Trường Tộ',
    galleryImages: [
      {
        src: IMAGES.aboutTeamSite,
        alt: 'Kỹ sư TMC kiểm định hệ thống kích thủy lực tại công trình trường học',
        caption: 'Công tác kiểm định nền móng các công trình giáo dục tại Hà Nội & lân cận',
      },
      {
        src: IMAGES.labLasxd1381,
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
  },
];

export const PROJECT_CATEGORIES: ReadonlyArray<'all' | ProjectCategory> = [
  'all',
  'Thí nghiệm nén tĩnh cọc',
  'Kiểm tra cọc động (PDA)',
  'Siêu âm cọc khoan nhồi (CHUM)',
  'Thí nghiệm biến dạng nhỏ (PIT)',
];
