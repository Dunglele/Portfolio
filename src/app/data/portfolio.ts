import avatarUrl from "../../assets/images/my-avatar.png";
import projectTraffic from "../../assets/images/traffic.jpg";
import project5Theway from "../../assets/images/5theway.jpg";
import projectCalo from "../../assets/images/calo.jpg";

export const PROFILE = {
  brand: "qdungdev",
  domain: "qdungdev.id.vn",
  fullName: "Lê Đỗ Quang Dũng",
  shortName: "Quang Dũng",
  nickname: "GnuD",
  role: "Builder · BA · UI/UX",
  location: "TP. Hồ Chí Minh, Việt Nam",
  university: "HUIT — ĐH Công Thương TP.HCM",
  email: "ldqdung@outlook.com",
  github: "https://github.com/Dunglele",
  githubRepos: "https://github.com/Dunglele?tab=repositories",
  linkedin: "https://www.linkedin.com/in/ldqquang-dung/",
  instagram: "https://instagram.com/_qdungg.39/",
  avatar: avatarUrl,
  publicReposCount: 15,
};

export type CaseStudyTheme = "dark" | "warm" | "light";

export type CaseStudySection = {
  id: string;
  label: string;
  title: string;
  blocks: {
    overline: string;
    body: string;
  }[];
  metric?: {
    value: string;
    caption: string;
  };
  highlights: string[];
};

export type FeaturedProject = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  image: string;
  imageAlt: string;
  repoUrl: string;
  liveUrl?: string;
  stack: string[];
  theme: CaseStudyTheme;
  heroHeadline: string;
  heroSummary: string;
  roleSummary: string;
  sections: CaseStudySection[];
};

export const FEATURED_WORK: FeaturedProject[] = [
  {
    id: "ai-traffic",
    slug: "ai-traffic",
    title: "AI Traffic HCMC",
    subtitle:
      "Hệ thống phân tích & cảnh báo mật độ giao thông TP.HCM bằng YOLOv11 huấn luyện trên bộ dữ liệu tự thu thập.",
    category: "AI / Computer Vision",
    year: "2025",
    image: projectTraffic,
    imageAlt: "Hệ thống phân tích giao thông TP.HCM sử dụng YOLOv11",
    repoUrl: "https://github.com/Dunglele/Model_AITRAFFIC",
    stack: ["Python", "YOLOv11", "Deep Learning", "OpenCV", "Data Pipeline"],
    theme: "dark",
    heroHeadline: "Từ dữ liệu camera thực tế đến nhận diện mật độ giao thông TP.HCM.",
    heroSummary:
      "Xây dựng trọn gói pipeline từ cào dữ liệu camera (Crawl_DataTFHCM), gán nhãn phương tiện (Annonate_DataTrafficHCM) đến huấn luyện mô hình YOLOv11 phân loại trạng thái ùn tắc theo thời gian thực.",
    roleSummary: "Data Pipeline · Annotation Tooling · YOLOv11 Model Training",
    sections: [
      {
        id: "problem",
        label: "Bối cảnh",
        title: "Dữ liệu giao thông Việt Nam có mật độ xe máy cực cao",
        blocks: [
          {
            overline: "Vấn đề cốt lõi",
            body: "Các bộ dữ liệu giao thông phổ thông nước ngoài chủ yếu xoay quanh ô tô với làn đường rộng, nên độ chính xác giảm mạnh khi đưa vào bối cảnh xe máy dày đặc và góc quay camera tại TP. Hồ Chí Minh.",
          },
          {
            overline: "Hướng tiếp cận",
            body: "Tự xây dựng quy trình thu thập ảnh thực tế từ nhiều tuyến đường trọng điểm, chuẩn hóa bước lọc khung hình và gán nhãn tập trung cho phương tiện đặc thù tại Việt Nam.",
          },
        ],
        metric: { value: "3 Repos", caption: "Crawl → Annotate → Train YOLOv11" },
        highlights: [
          "Crawl_DataTFHCM: tự động thu thập khung hình theo khung giờ cao điểm",
          "Annonate_DataTrafficHCM: chuẩn hóa nhãn phương tiện & trạng thái tuyến đường",
          "Model_AITRAFFIC: huấn luyện & đánh giá mô hình YOLOv11 trên Jupyter Notebook",
        ],
      },
      {
        id: "pipeline",
        label: "Kiến trúc",
        title: "Tách bạch 3 module để dễ mở rộng và tái huấn luyện",
        blocks: [
          {
            overline: "Tổ chức hệ thống",
            body: "Thay vì gom toàn bộ script vào một notebook khó bảo trì, dự án được tách thành 3 kho mã nguồn độc lập giúp cập nhật dữ liệu mới mà không ảnh hưởng pipeline huấn luyện.",
          },
          {
            overline: "Kết quả đạt được",
            body: "Hệ thống nhận diện ổn định các nhóm phương tiện chủ đạo trong điều kiện ánh sáng thay đổi, làm nền tảng cho bài toán cảnh báo ùn tắc sớm theo khu vực.",
          },
        ],
        metric: { value: "YOLOv11", caption: "Tối ưu cân bằng tốc độ suy luận & độ chính xác" },
        highlights: [
          "Tái sử dụng bộ script cào dữ liệu cho nhiều điểm camera mới",
          "Đánh giá trực quan bằng confusion matrix & confidence threshold",
          "Sẵn sàng tích hợp lớp API cảnh báo thời gian thực",
        ],
      },
    ],
  },
  {
    id: "5theway",
    slug: "5theway",
    title: "5Theway Remake",
    subtitle:
      "Thiết kế hệ thống, trải nghiệm UI/UX và lập trình web thương hiệu streetwear bằng Java Spring Boot.",
    category: "Backend & UI/UX",
    year: "2025",
    image: project5Theway,
    imageAlt: "Remake website thương hiệu thời trang streetwear 5Theway",
    repoUrl: "https://github.com/Dunglele/5Theway",
    liveUrl: "https://5theway-production.up.railway.app/",
    stack: ["Java", "Spring Boot", "UI/UX Design", "HTML/CSS", "JavaScript", "Bootstrap 5"],
    theme: "warm",
    heroHeadline: "Thiết kế lại trải nghiệm mua sắm streetwear rõ ràng từ kiến trúc tới giao diện.",
    heroSummary:
      "Tái cấu trúc hệ thống cửa hàng thời trang 5Theway từ sơ đồ nghiệp vụ, luồng giỏ hàng & danh mục sản phẩm cho tới triển khai backend Java Spring Boot và giao diện responsive trực tuyến trên Railway.",
    roleSummary: "System Design · UI/UX Design · Java Spring Boot Implementation",
    sections: [
      {
        id: "audit",
        label: "Phân tích",
        title: "Cân bằng cá tính thương hiệu với tốc độ chọn mua",
        blocks: [
          {
            overline: "Bài toán thiết kế",
            body: "Trang thương mại điện tử thời trang streetwear cần giữ được sự mạnh mẽ về thị giác, nhưng vẫn đảm bảo người dùng lọc kích cỡ, xem bộ sưu tập và hoàn tất đơn hàng chỉ trong vài bước.",
          },
          {
            overline: "Phân tích nghiệp vụ (BA)",
            body: "Phân rã rõ các thực thể sản phẩm, biến thể size/màu, giỏ hàng, đơn hàng và phân quyền quản trị trước khi bước vào bước dựng màn hình và viết code.",
          },
        ],
        metric: { value: "End-to-End", caption: "Từ đặc tả hệ thống đến deploy live Railway" },
        highlights: [
          "Thiết kế cấu trúc danh mục & bộ lọc sản phẩm trực quan",
          "Kiến trúc MVC mạch lạc trên nền Java & Spring Boot",
          "Triển khai bản live thực tế trên Railway để kiểm thử trực tiếp",
        ],
      },
      {
        id: "delivery",
        label: "Triển khai",
        title: "Kết nối chặt chẽ giữa UI/UX và tầng Spring Boot",
        blocks: [
          {
            overline: "Thiết kế & Lập trình",
            body: "Trực tiếp dựng layout responsive kết hợp HTML/CSS, JavaScript và Bootstrap 5 song song với các endpoint xử lý nghiệp vụ ở Spring Boot, hạn chế hoàn toàn độ vênh khi bàn giao.",
          },
          {
            overline: "Bài học đúc kết",
            body: "Nắm đồng thời tư duy phân tích hệ thống, thiết kế giao diện và backend giúp rút ngắn đáng kể thời gian hoàn thiện và kiểm soát tốt các edge-case trong giỏ hàng.",
          },
        ],
        metric: { value: "Spring Boot", caption: "Java Backend + Responsive Storefront" },
        highlights: [
          "Luồng duyệt sản phẩm → chọn size → giỏ hàng mượt trên desktop & mobile",
          "Tổ chức mã nguồn theo tầng Controller / Service / Repository rõ ràng",
          "Mã nguồn mở công khai tại github.com/Dunglele/5Theway",
        ],
      },
    ],
  },
  {
    id: "caloviet",
    slug: "caloviet",
    title: "CaloViet AI",
    subtitle:
      "Ứng dụng học sâu nhận diện món ăn Việt Nam giúp người dùng theo dõi dinh dưỡng và kế hoạch cân nặng.",
    category: "AI Product & UX",
    year: "2025",
    image: projectCalo,
    imageAlt: "Ứng dụng theo dõi cân nặng và nhận diện món ăn CaloViet",
    repoUrl: "https://github.com/Dunglele",
    stack: ["Deep Learning", "Food Recognition", "UX Flow", "Mobile Concept"],
    theme: "light",
    heroHeadline: "Ghi nhận bữa ăn Việt chỉ bằng một chạm thay vì nhập liệu thủ công.",
    heroSummary:
      "Kết hợp mô hình học sâu nhận diện món ăn với trải nghiệm theo dõi mục tiêu tăng/giảm cân đơn giản, giúp giảm ma sát ghi chép calo hằng ngày cho người dùng Việt.",
    roleSummary: "Product Concept · UX Architecture · Applied Deep Learning",
    sections: [
      {
        id: "insight",
        label: "Nghiên cứu",
        title: "Rào cản lớn nhất của app calo là thao tác nhập liệu lặp lại",
        blocks: [
          {
            overline: "Vấn đề người dùng",
            body: "Người dùng thường bỏ cuộc sau tuần đầu tiên vì các món ăn Việt Nam (phở, cơm tấm, bún bò...) khó ước lượng nguyên liệu và mất quá nhiều bước tìm kiếm trong app nước ngoài.",
          },
          {
            overline: "Giải pháp sản phẩm",
            body: "Đưa nhận diện hình ảnh món ăn bằng Deep Learning làm luồng nhập chính, tự gợi ý khẩu phần ước lượng và cập nhật ngay tiến độ calo trong ngày.",
          },
        ],
        metric: { value: "1 Tap", caption: "Chụp món ăn → Nhận diện → Cập nhật tiến độ" },
        highlights: [
          "Tập trung bộ món ăn phổ biến tại Việt Nam",
          "Luồng ghi nhận bữa ăn rút gọn tối đa thao tác gõ phím",
          "Hiển thị trực quan mức thâm hụt / dư thừa calo theo mục tiêu cá nhân",
        ],
      },
      {
        id: "ux",
        label: "Trải nghiệm",
        title: "Thiết kế tối giản để duy trì thói quen mỗi ngày",
        blocks: [
          {
            overline: "Thiết kế luồng",
            body: "Mỗi màn hình chỉ tập trung vào một câu hỏi chính: hôm nay đã nạp bao nhiêu, còn lại bao nhiêu và bữa tiếp theo nên chọn gì — tránh bảng biểu gây quá tải.",
          },
          {
            overline: "Hướng mở rộng",
            body: "Kết hợp FastAPI backend để phục vụ suy luận mô hình và đồng bộ lịch sử dinh dưỡng đa thiết bị.",
          },
        ],
        metric: { value: "Health + AI", caption: "Giao điểm giữa Deep Learning và UX đời thường" },
        highlights: [
          "Cấu trúc thông tin phân cấp rõ cho người mới bắt đầu theo dõi cân nặng",
          "Thiết kế sẵn lộ trình kết nối API suy luận từ FastAPI",
          "Định hướng phát triển sản phẩm thực tế 0 → 1",
        ],
      },
    ],
  },
];

export type SideQuestItem = {
  id: string;
  title: string;
  repo: string;
  badge: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryHref?: string;
  device: "macbook" | "iphone";
  accent: string;
  screenLines: { label: string; value: string; tag?: string }[];
  screenTitle: string;
  screenSubtitle: string;
};

export const SIDE_QUESTS: SideQuestItem[] = [
  {
    id: "axist-phone-store",
    title: "Axist Phone Store",
    repo: "Dunglele/AxistPhoneStore",
    badge: "TypeScript · NoSQL",
    description:
      "Cửa hàng điện thoại xây dựng với TypeScript & cơ sở dữ liệu NoSQL — đồ án công nghệ tại HUIT, triển khai live trên Vercel.",
    ctaLabel: "Mở bản Live",
    ctaHref: "https://axist-phone-store.vercel.app",
    secondaryHref: "https://github.com/Dunglele/AxistPhoneStore",
    device: "macbook",
    accent: "#38bdf8",
    screenTitle: "AXIST STORE",
    screenSubtitle: "TypeScript · NoSQL Commerce · Vercel",
    screenLines: [
      { label: "Catalog Engine", value: "Document-based NoSQL", tag: "LIVE" },
      { label: "Frontend", value: "TypeScript Modular UI", tag: "TS" },
      { label: "Deployment", value: "axist-phone-store.vercel.app", tag: "200 OK" },
    ],
  },
  {
    id: "face-detect-mern",
    title: "Face Detect MERN",
    repo: "Dunglele/Face-Detect-MERN-Stack",
    badge: "AI · MERN Stack",
    description:
      "Module nhận diện khuôn mặt phục vụ hệ thống AI Detect Employee, kết nối mượt giữa mô hình nhận diện và nền tảng MERN Stack.",
    ctaLabel: "Xem trên GitHub",
    ctaHref: "https://github.com/Dunglele/Face-Detect-MERN-Stack",
    device: "macbook",
    accent: "#34d399",
    screenTitle: "AI DETECT EMPLOYEE",
    screenSubtitle: "Face Recognition · MongoDB · Express · React · Node",
    screenLines: [
      { label: "Detection Status", value: "Real-time Face Match", tag: "99.1%" },
      { label: "Check-in Log", value: "Automated Attendance", tag: "MERN" },
      { label: "Repository", value: "Face-Detect-MERN-Stack", tag: "★ 1" },
    ],
  },
  {
    id: "fastapi-django-suite",
    title: "FastAPI × Django",
    repo: "Dunglele/backend_api",
    badge: "Python · API & Admin",
    description:
      "Cặp hệ thống backend FastAPI phục vụ ứng dụng di động kết hợp Django Admin Dashboard quản lý CRUD API trực quan.",
    ctaLabel: "Xem Admin Live",
    ctaHref: "https://admin-dashboard-gnud1.vercel.app",
    secondaryHref: "https://github.com/Dunglele/backend_api",
    device: "iphone",
    accent: "#a78bfa",
    screenTitle: "GNUD API SUITE",
    screenSubtitle: "FastAPI Mobile Backend + Django CRUD",
    screenLines: [
      { label: "GET /api/products", value: "FastAPI · 24ms", tag: "200" },
      { label: "POST /api/orders", value: "Validated Schema", tag: "201" },
      { label: "Admin Panel", value: "Django Dashboard", tag: "LIVE" },
    ],
  },
  {
    id: "alphahome-smarts",
    title: "AlphaHome & More",
    repo: "Dunglele/AlphaHome",
    badge: "Systems · .NET · PHP · C++",
    description:
      "Từ nền tảng quản lý phòng trọ AlphaHome, web thương mại .NET SmartS, Laravel ElecWeb đến game C-Snake — 15 repo thực hành đa nền tảng.",
    ctaLabel: "Xem 15 Repos",
    ctaHref: "https://github.com/Dunglele?tab=repositories",
    device: "iphone",
    accent: "#fbbf24",
    screenTitle: "15 PUBLIC REPOS",
    screenSubtitle: "AlphaHome · SmartS · ElecWeb · C-Snake",
    screenLines: [
      { label: "AlphaHome", value: "Quản lý phòng trọ nội bộ", tag: "WEB" },
      { label: "SmartS", value: ".NET + Entity Framework", tag: "C#" },
      { label: "ElecWeb & C-Snake", value: "Laravel · C++ Game", tag: "BUILD" },
    ],
  },
];

export type NotificationNote = {
  id: string;
  monogram: string;
  gradient: string;
  sender: string;
  designation: string;
  time: string;
  preview: string;
  fullMessage: string;
  tags: string[];
  actionLabel: string;
  actionType: "resume-ba" | "resume-backend" | "resume-uiux" | "github" | "email";
};

export const WORK_NOTIFICATIONS: NotificationNote[] = [
  {
    id: "note-ba",
    monogram: "BA",
    gradient: "linear-gradient(135deg, #38bdf8, #2563eb)",
    sender: "Hiểu bài toán trước khi code",
    designation: "Business Analysis",
    time: "ngay lúc này",
    preview:
      "Luôn bắt đầu từ mục tiêu người dùng, luồng nghiệp vụ và tài liệu SRS rõ ràng trước khi chọn công nghệ.",
    fullMessage:
      "Lợi thế lớn nhất của mình là tư duy cầu nối giữa nghiệp vụ và kỹ thuật: biết cách phân rã yêu cầu, vẽ sơ đồ hệ thống & SRS trên Notion/Figma, đồng thời tự đánh giá tính khả thi kỹ thuật ở tầng API và cơ sở dữ liệu.",
    tags: ["SRS", "Luồng nghiệp vụ", "System Design", "Notion"],
    actionLabel: "Xem CV Business Analyst",
    actionType: "resume-ba",
  },
  {
    id: "note-backend",
    monogram: "BE",
    gradient: "linear-gradient(135deg, #34d399, #059669)",
    sender: "Đa nền tảng Backend thực chiến",
    designation: "Java · Python · .NET · Node",
    time: "2 phút trước",
    preview:
      "Tự tay dựng API & hệ thống từ Spring Boot, FastAPI, Django, .NET đến MERN Stack và deploy live.",
    fullMessage:
      "Thay vì chỉ dừng ở lý thuyết, mình rèn tư duy kiến trúc qua việc tự xây dựng và triển khai sản phẩm thực: 5Theway (Java Spring Boot), backend_api (FastAPI), admin_dashboard (Django), SmartS (.NET) và Face-Detect (MERN).",
    tags: ["Java / Spring Boot", "Python / FastAPI", "C# / .NET", "Node.js"],
    actionLabel: "Xem CV Backend Developer",
    actionType: "resume-backend",
  },
  {
    id: "note-uiux",
    monogram: "UX",
    gradient: "linear-gradient(135deg, #f472b6, #db2777)",
    sender: "Thiết kế sát thực tế lập trình",
    designation: "UI/UX & Frontend",
    time: "10 phút trước",
    preview:
      "Dựng wireframe trên Figma và tự tay hiện thực hóa bằng React, TypeScript & Tailwind CSS mượt mà.",
    fullMessage:
      "Chú trọng phân cấp thị giác, độ dễ đọc và cảm giác tương tác tự nhiên. Hiểu rõ HTML/CSS, React, TypeScript và Tailwind giúp mọi bản thiết kế đều khả thi, sắc nét và nhất quán khi lên production.",
    tags: ["Figma", "React", "TypeScript", "Tailwind CSS"],
    actionLabel: "Xem CV UI/UX Designer",
    actionType: "resume-uiux",
  },
  {
    id: "note-ai",
    monogram: "AI",
    gradient: "linear-gradient(135deg, #a78bfa, #6d28d9)",
    sender: "Ứng dụng Deep Learning vào đời thực",
    designation: "Computer Vision",
    time: "32 phút trước",
    preview:
      "Tự cào dữ liệu, gán nhãn và huấn luyện YOLOv11 cho bài toán giao thông TP.HCM và nhận diện món ăn.",
    fullMessage:
      "Quan tâm sâu đến việc biến AI thành công cụ hữu ích ngoài đời thực — từ pipeline thu thập & phân tích giao thông TP. Hồ Chí Minh đến nhận diện món ăn Việt trong CaloViet và chấm công khuôn mặt MERN.",
    tags: ["YOLOv11", "Computer Vision", "Python", "Data Pipeline"],
    actionLabel: "Mở GitHub @Dunglele",
    actionType: "github",
  },
  {
    id: "note-connect",
    monogram: "GD",
    gradient: "linear-gradient(135deg, #fbbf24, #ea580c)",
    sender: "Sẵn sàng cho cơ hội mới tại TP.HCM",
    designation: "qdungdev · GnuD",
    time: "1 giờ trước",
    preview:
      "Tìm kiếm cơ hội Intern / Fresher ở mảng Backend, Business Analysis, UI/UX hoặc IT Business Development.",
    fullMessage:
      "Chào bạn, cứ gọi mình là GnuD! Mình là sinh viên công nghệ tại TP.HCM, yêu thích xây dựng sản phẩm từ 0 → 1, học nhanh công nghệ mới và luôn cởi mở kết nối cho các cơ hội công việc lẫn hợp tác dự án.",
    tags: ["TP. Hồ Chí Minh", "Open to Work", "Fast Learner"],
    actionLabel: "Gửi Email ngay",
    actionType: "email",
  },
];

export type ResumeRoleId = "ba" | "backend" | "uiux";

export type ResumeRoleProfile = {
  id: ResumeRoleId;
  tabLabel: string;
  roleTitle: string;
  subtitle: string;
  summary: string;
  focusAreas: string[];
  highlightedStack: string[];
  supportingStack: string[];
};

export const RESUME_ROLES: ResumeRoleProfile[] = [
  {
    id: "ba",
    tabLabel: "Business Analyst",
    roleTitle: "Business Analyst",
    subtitle: "Phân tích yêu cầu · Thiết kế hệ thống · Cầu nối nghiệp vụ & kỹ thuật",
    summary:
      "Định hướng phát triển ở vai trò Business Analyst với lợi thế nền tảng kỹ thuật phần mềm. Tập trung làm rõ yêu cầu sản phẩm, mô hình hóa luồng nghiệp vụ, thiết kế cấu trúc hệ thống và biên soạn tài liệu SRS trực quan để đội ngũ phát triển dễ tiếp nhận.",
    focusAreas: [
      "Hệ thống hóa yêu cầu chức năng và phân rã luồng xử lý rõ ràng cho sản phẩm web/ứng dụng.",
      "Thiết kế cấu trúc hệ thống và sơ đồ SRS trực quan làm cầu nối giữa nghiệp vụ và lập trình viên.",
      "Vận dụng nền tảng lập trình backend và giao diện để phối hợp đánh giá tính khả thi kỹ thuật.",
      "Tổ chức tài liệu và theo dõi đầu việc mạch lạc bằng Notion & Figma trong quá trình làm việc nhóm.",
    ],
    highlightedStack: ["Phân tích yêu cầu", "Tài liệu SRS", "Thiết kế hệ thống", "Luồng nghiệp vụ", "Notion", "Figma"],
    supportingStack: ["Java", "Spring Boot", "Python", "TypeScript", "SQL / NoSQL", "Git / GitHub"],
  },
  {
    id: "backend",
    tabLabel: "Backend Developer",
    roleTitle: "Backend Developer",
    subtitle: "Xây dựng API · Kết nối cơ sở dữ liệu · Hệ thống rõ ràng & dễ bảo trì",
    summary:
      "Định hướng phát triển ở vai trò Backend Developer với sự quan tâm sâu đến cấu trúc hệ thống mạch lạc và ổn định. Có kinh nghiệm thực hành với Java (Spring Boot), Python (FastAPI/Django), C# (.NET) và Node.js trong việc xây dựng API và kết nối dữ liệu.",
    focusAreas: [
      "Thiết kế và triển khai chức năng phía máy chủ, xây dựng REST API rõ ràng kết nối cơ sở dữ liệu và giao diện.",
      "Triển khai thực tế các hệ thống với Java/Spring Boot, Python/FastAPI & Django, C#/.NET và MERN Stack.",
      "Chú trọng tổ chức mã nguồn rõ ràng, dễ đọc và dễ bảo trì khi mở rộng tính năng.",
      "Làm việc quen thuộc trên môi trường Linux, quản lý mã nguồn bằng Git và triển khai lên Vercel/Railway.",
    ],
    highlightedStack: ["Java / Spring Boot", "Python / FastAPI", "Django", "C# / .NET", "Node.js", "NoSQL / SQL"],
    supportingStack: ["Git / GitHub", "Linux", "YOLOv11", "TypeScript", "REST API"],
  },
  {
    id: "uiux",
    tabLabel: "UI/UX Designer",
    roleTitle: "UI/UX Designer",
    subtitle: "Thiết kế giao diện · Trải nghiệm người dùng · Hiểu rõ triển khai Web",
    summary:
      "Định hướng phát triển ở vai trò UI/UX Designer kết hợp tư duy phân tích hệ thống và hiểu biết kỹ thuật triển khai giao diện. Tập trung xây dựng bố cục rõ ràng, luồng thao tác tự nhiên và bản thiết kế sát thực tế lập trình.",
    focusAreas: [
      "Thiết kế bố cục và giao diện trực quan bằng Figma, chú trọng phân cấp thông tin và khả năng đọc.",
      "Tối ưu trải nghiệm sử dụng nhất quán giữa màn hình máy tính và thiết bị di động.",
      "Nắm vững HTML/CSS, JavaScript, React, TypeScript, Tailwind CSS và Bootstrap 5 giúp bàn giao chính xác.",
      "Kết hợp tư duy phân tích luồng nghiệp vụ để đơn giản hóa thao tác người dùng cuối.",
    ],
    highlightedStack: ["Figma", "UI/UX Design", "React", "TypeScript", "Tailwind CSS", "Bootstrap 5"],
    supportingStack: ["HTML / CSS / JS", "Phân tích yêu cầu", "SRS", "Notion", "Git / GitHub"],
  },
];
