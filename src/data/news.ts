import { IMAGES } from './site';

export type NewsCategory =
  | 'Hoạt động công ty'
  | 'Dự án thi công'
  | 'Tiêu chuẩn & Kỹ thuật'
  | 'Thông báo công ty';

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
    slug: 'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
    title: 'Thí nghiệm nén tĩnh cọc theo TCVN 9393:2012: Chuẩn mực kiểm định sức chịu tải nền móng',
    category: 'Hoạt động công ty',
    date: '2026-11-24',
    featured: true,
    image: IMAGES.heroPileTesting,
    imageAlt: 'Hệ kích thủy lực và đối trọng thí nghiệm nén tĩnh cọc của TMC tại hiện trường',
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
        src: IMAGES.aboutTeamSite,
        alt: 'Kỹ sư TMC kiểm tra thông số thí nghiệm cọc trên công trường',
      },
      {
        src: IMAGES.labLasxd1381,
        alt: 'Phòng thí nghiệm LAS-XD 1381 tại Đông Anh, Hà Nội',
      },
    ],
    relatedSlugs: [
      'ket-hop-pda-chum-pit-kiem-soat-chat-luong-coc',
      'phong-thi-nghiem-las-xd-1381-kiem-dinh-thiet-bi',
    ],
  },
  {
    slug: 'ket-hop-pda-chum-pit-kiem-soat-chat-luong-coc',
    title: 'Ứng dụng đồng bộ PDA-8G, Siêu âm CHUM & PIT trong kiểm soát chất lượng cọc đại trà',
    category: 'Dự án thi công',
    date: '2026-11-12',
    image: IMAGES.equipmentPdaChum,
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
        src: IMAGES.projectIndustrialPark,
        alt: 'Mặt bằng đài móng nhà máy công nghiệp',
      },
      {
        src: IMAGES.aboutTeamSite,
        alt: 'Kỹ sư phân tích số liệu sóng ứng suất tại hiện trường',
      },
    ],
    relatedSlugs: [
      'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
      'luu-y-ky-thuat-kiem-dinh-nen-mong-giao-thong',
    ],
  },
  {
    slug: 'phong-thi-nghiem-las-xd-1381-kiem-dinh-thiet-bi',
    title: 'Phòng thí nghiệm LAS-XD 1381 hoàn thành kiểm định định kỳ hệ thống kích thủy lực & máy kéo nén',
    category: 'Thông báo công ty',
    date: '2026-10-30',
    image: IMAGES.labLasxd1381,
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
        src: IMAGES.equipmentPdaChum,
        alt: 'Đồng hồ áp suất và thiết bị đo đạc đã hiệu chuẩn',
      },
      {
        src: IMAGES.heroPileTesting,
        alt: 'Kích thủy lực thí nghiệm nén tĩnh cọc hoạt động tại công trường',
      },
    ],
    relatedSlugs: [
      'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
      'ket-hop-pda-chum-pit-kiem-soat-chat-luong-coc',
    ],
  },
  {
    slug: 'luu-y-ky-thuat-kiem-dinh-nen-mong-giao-thong',
    title: 'Lưu ý kỹ thuật khi thí nghiệm nén tĩnh và kiểm tra cốt liệu công trình giao thông',
    category: 'Tiêu chuẩn & Kỹ thuật',
    date: '2026-10-14',
    image: IMAGES.projectBridgeInfra,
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
        src: IMAGES.aboutTeamSite,
        alt: 'Kiểm tra kỹ thuật hiện trường công trình cầu đường',
      },
      {
        src: IMAGES.labLasxd1381,
        alt: 'Thí nghiệm nén mẫu bê tông và đá dăm tại phòng LAS-XD',
      },
    ],
    relatedSlugs: [
      'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
      'phong-thi-nghiem-las-xd-1381-kiem-dinh-thiet-bi',
    ],
  },
  {
    slug: 'hoan-thanh-thi-nghiem-71-coc-khu-do-thi-trung-minh-a',
    title: 'TMC hoàn thành kiểm tra chất lượng 71 cọc D300 tại Khu đô thị mới Trung Minh A',
    category: 'Dự án thi công',
    date: '2026-09-22',
    image: IMAGES.projectIndustrialPark,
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
        src: IMAGES.heroPileTesting,
        alt: 'Thiết bị thí nghiệm hiện trường của TMC',
      },
      {
        src: IMAGES.aboutTeamSite,
        alt: 'Tổ kỹ thuật TMC kiểm tra số liệu tại hiện trường',
      },
    ],
    relatedSlugs: [
      'ket-hop-pda-chum-pit-kiem-soat-chat-luong-coc',
      'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
    ],
  },
  {
    slug: 'tmc-dong-hanh-cung-cac-du-an-giao-duc-va-y-te-xa-hoi',
    title: 'TMC đồng hành kiểm định nền móng tại nhiều công trình trường học và trung tâm công cộng',
    category: 'Hoạt động công ty',
    date: '2026-09-05',
    image: IMAGES.aboutTeamSite,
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
        src: IMAGES.equipmentPdaChum,
        alt: 'Thiết bị kiểm định cọc của TMC',
      },
      {
        src: IMAGES.labLasxd1381,
        alt: 'Phòng thí nghiệm VLXD LAS-XD 1381',
      },
    ],
    relatedSlugs: [
      'thi-nghiem-nen-tinh-coc-tcvn-9393-2012',
      'phong-thi-nghiem-las-xd-1381-kiem-dinh-thiet-bi',
    ],
  },
];

export const NEWS_CATEGORIES: ReadonlyArray<'all' | NewsCategory> = [
  'all',
  'Hoạt động công ty',
  'Dự án thi công',
  'Tiêu chuẩn & Kỹ thuật',
  'Thông báo công ty',
];
