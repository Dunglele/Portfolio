# Design System & Architecture Specification

> **Nguồn phân tích:** [Wall of Portfolios — Ansh Bhatia](https://www.wallofportfolios.in/portfolios/ansh-bhatia/) → Portfolio gốc tại [anshbhatia.com](https://anshbhatia.com)  
> **Phong cách:** Atmospheric Minimalism · Tactile Liquid Glass (iOS 26 inspired) · Full-Viewport Scroll Storytelling  
> **Tech Stack tham chiếu:** Next.js · Tailwind CSS v4 · Framer Motion (WAAPI + Spring physics) · SVG Chromatic Filters · WebGL/GLB 3D accents

---

## 1. Triết lý thiết kế (Design Philosophy)

Portfolio được xây dựng như một **hành trình thị giác liền mạch từ không gian đêm xuống bầu trời ban ngày và hạ cánh trên ngọn đồi cỏ xanh**, thay vì các section rời rạc truyền thống:

1. **Atmospheric Storytelling (Kể chuyện bằng bầu khí quyển):** Nền trang chuyển màu mượt từ đêm sâu (`#04060e`) có sao lấp lánh ở đầu trang, sang bầu trời xanh sáng (`#53a4ff`) có mây trôi parallax ở thân trang, và kết thúc bằng đồi cỏ + bướm bay + wordmark khổng lồ ở footer.
2. **Tactile Minimalism (Tối giản nhưng giàu xúc giác):** Bố cục thoáng, ít chữ, tập trung vào điểm nhấn lớn — kết hợp bề mặt **Liquid Glass có khúc xạ màu thật (chromatic aberration)**, chuyển động vật lý lò xo (spring), và con trỏ nam châm kiểu iPadOS.
3. **Editorial Contrast (Tương phản có chủ đích):** Toàn bộ chữ trên bầu trời dùng màu trắng tinh (`#ffffff`) kết hợp chữ hiển thị condensed viết hoa siêu chặt (`line-height: 0.9`), còn CTA chính dùng nút viên thuốc trắng đặc chữ đen (`bg-white text-black`) tạo độ bật tối đa.
4. **Content-Aware Environment:** Khi cuộn vào vùng đọc nội dung dày (`#work`, `#testimonials`), các lớp mây nền tự động giảm độ mờ (`workDim`) để giữ độ tương phản chữ và hình ảnh luôn sạch sẽ.

---

## 2. Hệ thống Màu sắc (Color System)

### 2.1. Core Tokens (Trang chủ)

| Token | Giá trị | Vai trò |
| :--- | :--- | :--- |
| `--color-brand` / `--page` | `#53a4ff` | Màu nền bầu trời ban ngày chủ đạo & `theme-color` |
| `--color-white` | `#ffffff` | Chữ chính, icon, nút CTA chính, viền kính sáng |
| `--color-black` | `#000000` | Chữ trên nút CTA trắng, nền case study dark |
| `--color-online` | `#83ff9e` | Chấm trạng thái "Available for Projects" (glow `#81ff31`) |
| Deep Space Top | `#04060e` | Đỉnh bầu trời đêm ở Hero/Intro |
| Deep Navy Scrim | `rgba(8, 28, 64, 0.20–0.70)` | Lớp phủ tăng độ dễ đọc chữ trắng trên lưới ảnh Hero |
| Card Dark Base | `#0b1626` | Nền khung preview dự án (Featured Work) |
| Glass Cyan Rim | `#b9ffff` (22%–75% opacity) | Viền ánh sáng nội bên trong Profile Card kính |
| Figma Selection Accent | `#0d99ff` | Viền chọn & badge kích thước khi hover logo (`is-png`) |
| Butterfly Accents | `#FBB042`, `#F2922E`, `#E4761B`, `#5C442E` | Điểm nhấn màu ấm tự nhiên ở Footer |

### 2.2. Gradient Bầu trời 10 điểm dừng (Sky Progression — `300svh`)

Đặt cố định ở đầu trang (`position: absolute; inset: 0 0 auto 0; height: 300svh; z-index: -2`) để chuyển dần từ đêm sang nền `--page` (`#53a4ff`):

```css
background: linear-gradient(
  to bottom,
  #04060e 0%,
  #070f24 14%,
  #0a1c40 28%,
  #0e2d5c 42%,
  #153f7e 56%,
  #1d55a0 66%,
  #2f7ed2 74%,
  #4499f0 80%,
  #53a4ff 84%,
  #53a4ff 100%
);
```

### 2.3. Bảng màu trang Case Study (Multi-Theme)

Mỗi trang chi tiết dự án đổi sang chế độ đọc tập trung (tắt `scroll-snap` và nền trời):

- **Dark Case Study (mặc định `.case-study`):** `--page: #000000`, `color-scheme: dark`
- **Light Editorial (`.case-study-light` — ví dụ HireBrain):**
  - Hero nền đen (`#000000`), chữ phụ `#EDEDED`, thân trang nền trắng `#ffffff`
  - Heading `#111517`, Overline/Muted `#697077`, Divider `#E6E8EA`, Tint surface `#F4F8FA` / `#f6f6f6`
- **Warm Neutral (`.case-study-clickap` — ví dụ ClickAP):**
  ```css
  --page: #f7f7f5;
  --ink: #141714;
  --muted: #5e665e;
  --quiet: #808580;
  --line: #e3e5e2;
  --rule: #dbe0db;
  --box: #e8ede9;
  --card: #efefef;
  --green: #2f6a45;
  --bar: #2a5b3b;
  ```

---

## 3. Hệ thống Typography (Typography & Fluid Scale)

### 3.1. Font Pairing

```css
:root {
  /* Display condensed đậm chất poster, luôn viết hoa */
  --font-display: "BBH Sans Bogle", "Arial Narrow", sans-serif;

  /* Body chuẩn hệ sinh thái Apple, mượt trên mọi màn hình */
  --font-body: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
    "Inter", system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

  --font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.display {
  font-family: var(--font-display);
  text-transform: uppercase;
  letter-spacing: 0.005em;
  font-weight: 400;
  line-height: 0.9;
}
```

### 3.2. Thang kích thước chữ Fluid (`clamp`)

| Vai trò | Font | Size Formula | Line Height | Ghi chú |
| :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | Display | `clamp(34px, 5.4vw, 80px)` (mobile: `min(12.5vw, 64px)`) | `0.9` | `whitespace-nowrap`, `text-shadow: 0 2px 28px rgba(8,28,64,0.6)` |
| **Hero Eyebrow** | Body | `16px` | `0.9` | `text-shadow: 0 1px 14px rgba(8,28,64,0.7)` |
| **Impact / Testimonials H2** | Display | `clamp(34px, 4.4vw, 64px)` | `0.9` | Testimonials dùng `text-box: trim-both cap alphabetic` |
| **Section Label H2** | Display | `clamp(22px, 2.222vw, 32px)` | `0.9` | Ví dụ: `FEATURED WORK:`, `SIDE QUESTS`, `WHAT I BUILD:` |
| **Project Title H3** | Display | Desktop: `clamp(40px, 5.17vw, 74px)` · Mobile: `clamp(36px, 10vw, 48px)` | `0.9` | Căn trái trên Work, căn phải ở Side Quests desktop |
| **Giant Skills Stack** | Display | `calc(120 * var(--qu))` (`--qu` scale theo viewport 1440×795) | `0.9` | 5 dòng full-width stacked ở `#about` |
| **Profile Card Name** | Display | `calc(66 * var(--cu))` | `1.2` | Nổi phía trước khung ảnh nghiêng |
| **Project Description** | Body | `clamp(16px, 1.39vw, 20px)` | `1.4`–`1.55` | Màu trắng 100% |
| **iOS Notification Title / Body** | Body | `calc(15px * var(--u))` (`weight: 590` / `400`) | `17px` / `18px` | `letter-spacing: -0.23px`, designation màu `#ffffff99` |
| **Nav & Pill Button** | Body | `13px` (nav/status) · `14px` (CTA) | `1.2` | `font-weight: 500`–`600` |
| **Case Study H1 / H2 / Overline** | Body | H1: `clamp(34px, 3.241vw, 56px)` · H2: `clamp(26px, 2.249vw, 34px)` · H3: `12px` uppercase | `1.1` / `1.18` / `1.33` | `font-weight: 600` |

---

## 4. Hệ thống Vật liệu Liquid Glass (Refractive Glassmorphism)

Đây là điểm nhận diện đắt giá nhất của portfolio — kết hợp **CSS specular border** với **SVG Displacement Map tách kênh RGB** để tạo hiệu ứng thấu kính lỏng (Liquid Glass) giống iOS 26.

### 4.1. Base Glass Class (`.glass` — dùng cho Floating Nav & Controls)

```css
.glass {
  position: relative;
  isolation: isolate;
  background: rgba(255, 255, 255, 0.05); /* #ffffff0d */
  backdrop-filter: blur(16px) saturate(115%);
  -webkit-backdrop-filter: blur(16px) saturate(115%);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.4),
    inset 0 -1px 2px rgba(10, 50, 100, 0.14);
}

/* Viền ánh sáng 1px phản chiếu góc 150deg bằng mask-composite */
.glass::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  z-index: 1;
  background: linear-gradient(
    150deg,
    rgba(255, 255, 255, 0.8) 0%,
    rgba(255, 255, 255, 0.16) 38%,
    rgba(255, 255, 255, 0.06) 62%,
    rgba(255, 255, 255, 0.5) 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}

/* Fallback cho thiết bị yếu */
html[data-quality="low"] .glass {
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  background: rgba(8, 28, 64, 0.32); /* #081c4052 */
}
```

### 4.2. SVG Chromatic Aberration Filters (Khúc xạ RGB thật)

Đặt một `<svg>` ẩn ở đầu `<body>` chứa 3 filter cho 3 tỷ lệ hình học khác nhau (`#glass-pill`, `#glass-card`, `#glass-notification`), mỗi filter dịch chuyển 3 kênh R/G/B với hệ số `scale` chênh lệch ~22%:

| Filter ID | Displacement Map | Scale (R / G / B) | Cách gọi trong CSS |
| :--- | :--- | :--- | :--- |
| `#glass-pill` | `/glass/pill-map.png` | `31.72` / `26` / `20.28` | Floating Nav pill |
| `#glass-card` | `/glass/card-map.png` | `51.24` / `42` / `32.76` | `backdrop-filter: blur(9px) url(#glass-card)` (Profile Card) |
| `#glass-notification` | `/glass/notification-map.png` | `21.96` / `18` / `14.04` | `backdrop-filter: blur(6px) brightness(1.06) url(#glass-notification)` (Testimonials) |

```xml
<filter id="glass-card" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feImage href="/glass/card-map.png" width="100%" height="100%" preserveAspectRatio="none" result="map" />
  <feDisplacementMap in="SourceGraphic" in2="map" scale="51.24" xChannelSelector="R" yChannelSelector="G" result="dR" />
  <feDisplacementMap in="SourceGraphic" in2="map" scale="42"    xChannelSelector="R" yChannelSelector="G" result="dG" />
  <feDisplacementMap in="SourceGraphic" in2="map" scale="32.76" xChannelSelector="R" yChannelSelector="G" result="dB" />
  <feColorMatrix in="dR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cR" />
  <feColorMatrix in="dG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cG" />
  <feColorMatrix in="dB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cB" />
  <feComposite in="cR"  in2="cG" operator="arithmetic" k2="1" k3="1" result="cRG" />
  <feComposite in="cRG" in2="cB" operator="arithmetic" k2="1" k3="1" />
</filter>
```

### 4.3. Surface Variants

- **Notification Glass (`.ion-glass`):** `border-radius: 23px`, nền `rgba(255,255,255,0.1)`, đổ bóng viền cạnh bạc mảnh (`±1.25px 0 0 -0.75px #d0d0d0`), viền ngoài xanh đậm `0.5px #00184029`, và highlight trên/dưới nội bộ.
- **Profile Card Glass (`.ac-glass`):** `border-radius: 32px`, nền `rgba(255,255,255,0.1)`, viền nội ánh xanh ngọc `#b9ffff` nhiều lớp + vạch chia ngang `1px solid rgba(255,255,255,0.3)` ngay trên hàng nút CTA + ánh sáng góc trên-trái bằng `radial-gradient` mask.

---

## 5. Kiến trúc Bố cục & Từng Section (Page Architecture)

### 5.1. Nguyên tắc Cuộn & Khung Nhìn

- **Desktop:** `html { scroll-snap-type: y mandatory; }` — mỗi section gắn `.snap-section { scroll-snap-align: start; scroll-snap-stop: normal; }` giúp cảm giác lật từng "cảnh phim" (`100svh`) gọn gàng.
- **Touch / Mobile (`@media (hover: none) and (pointer: coarse)`):** Tắt `scroll-snap-type: none` để cuộn tự nhiên không bị giật.
- **Safe Bottom Reserve:** Mọi section đều chừa khoảng đệm đáy `--nav-reserve` (`92px` desktop, `100px`–`108px` mobile + `env(safe-area-inset-bottom)`) để thanh điều hướng nổi không che nội dung.

### 5.2. Lớp Nền Khí quyển Toàn trang (Persistent Backdrop)

1. **Starfield (`z-index: -2`):** Hàng chục ngôi sao `0.6px`–`2.3px` tròn màu trắng rải trong phần đầu `300svh`, nhấp nháy bằng `@keyframes twinkle` (chu kỳ ngẫu nhiên `2.4s`–`5.3s`). Tắt animation trên thiết bị yếu/touch.
2. **3 Lớp Mây Parallax (`z-index: -1`):**
   - Lớp xa: `opacity: 0.38`, bước lặp `1700px`
   - Lớp trung: `opacity: 0.60`, bước lặp `2100px`
   - Lớp gần: `opacity: 0.90`, bước lặp `2600px`
   - Hiện dần sau khi cuộn qua `1.55 * 100vh` (vào `#impact`) và tự động mờ bớt (`workDim`) khi người dùng đang xem `#work` hoặc `#testimonials`.

### 5.3. Cấu trúc 7 Section theo thứ tự

#### 1) Intro Stage & Hero (`#intro-stage` → `#top`)
- **Intro Stage (`100svh`):** Màn mở đầu chạy nét chữ ký SVG (`ansh.png`, `pathLength="1"`, nét trắng `stroke-width: 12–20`) rồi thu gọn lên vị trí logo top-center cố định (`site-logo`).
- **Hero (`#top`, `min-h: 100svh`, `justify-end`):**
  - **Nền lưới phối cảnh 3D:** Lưới 7 cột rộng `150%`, `grid-auto-rows: 16.2vw`, `gap: clamp(12px, 1.67vw, 24px)`, nghiêng phối cảnh `perspective: 1200px` + `rotateX(6deg) scale(1.06)`, làm mờ dần cạnh trên/dưới bằng `mask-image: linear-gradient(to bottom, transparent 0%, #000 14%, #000 70%, transparent 98%)`.
  - **Lớp bảo vệ độ đọc chữ (Scrim):** 1 linear gradient đáy + 1 ellipse radial blur (`rgba(8,28,64,0.7)` + `backdrop-filter: blur(5px)`) đặt ngay sau cụm chữ.
  - **Nội dung căn đáy (`pb-[11vh]`):** Eyebrow `"A cracked, picky, minimalist"` + H1 Display `"PRODUCT DESIGNER"`.

#### 2) Impact Statement (`#impact`, `min-h: 100svh`)
- Căn giữa tuyệt đối, `max-w-[560px]`.
- Dòng tiêu đề Display: `"LOVE BUILDING THINGS THAT MAKE AN"` (có `<span class="sr-only"> impact</span>`).
- Ngay bên dưới: khung tỷ lệ `aspect-[3/1]` rộng `min(100vw, 900px)` hiển thị 6 chữ cái 3D `.glb` (`I`, `M`, `P`, `A`, `C`, `T`) bồng bềnh (`impact-float` 6s) với `drop-shadow(0 22px 26px rgba(28, 78, 140, 0.3))`.

#### 3) Featured Work (`#work`)
- Gồm 3 `<article>` (Verosek, ClickAP, HireBrain), mỗi bài chiếm trọn `100svh` (`md:h-svh md:snap-start`).
- **Công thức chiều rộng thông minh (`--tw`):** Tự co giãn theo cả chiều ngang lẫn chiều cao màn hình để khung teaser 16:9 **luôn vừa khít trong 1 viewport** mà không bị tràn:
  ```css
  --tw: min(
    1208px,
    (100svh - var(--top) - var(--band) - var(--title) - 24px - var(--nav-reserve)) * 16 / 9,
    100% - 64px
  );
  ```
- **Bố cục từng Project Card:**
  - Chỉ bài đầu hiển thị section label `"FEATURED WORK:"` (các bài sau chừa khoảng trống ảo `h-[var(--band)]` để giữ vị trí card đồng nhất khi cuộn snap!).
  - Hàng tiêu đề 2 cột: Trái là H3 Display + 1 câu mô tả ngắn; Phải là nút pill trắng `h-10 rounded-full bg-white px-[18px] text-black` (`View project ↗`).
  - Khung Teaser bên dưới: `aspect-ratio: 16/9`, `rounded-[20px]`, `bg-[#0b1626]`, toàn bộ khối có hiệu ứng `translateY(24px) scale(0.94)` nở mượt khi vào khung hình.

#### 4) Side Quests (`#side-quests`)
- Sử dụng **Sticky Viewport (`position: sticky; top: 0; h: 100svh`)** để khóa sân khấu trung tâm và chuyển đổi giữa 4 dự án phụ (*Pawkedex*, *Chrome Wrapped*, *Book Quiz*, *OnTrack*) khi cuộn.
- **Đỉnh sân khấu:** Tiêu đề `"SIDE QUESTS"` + **Segmented Glow Progress Bar** gồm các thanh dọc nhỏ `4px × 16px` (`rounded-full`), thanh đã qua sáng trắng kèm `shadow-[0_0_8px_rgba(255,255,255,0.7)]`, thanh chưa qua `bg-white/25`.
- **Bố cục 3 cột đồng trục trên Desktop (`lg+`):**
  - **Giữa:** Mockup thiết bị trong suốt (iPhone / MacBook Air) tỷ lệ vuông `aspect-square`, kích thước động `--s: calc(min(70svh, 620px, 40vw) / 0.838)`.
  - **Trái mockup:** Tên dự án cỡ Display lớn căn phải (`text-right`).
  - **Phải mockup:** Mô tả 2 dòng + nút pill CTA trắng (`Try it on TestFlight ↗`, `Take the quiz ↗`, `Get it free ↗`).

#### 5) Testimonials (`#testimonials`)
- Thiết kế mô phỏng **iOS Lock Screen Notification Stack** đặt cạnh tiêu đề Display lớn `"THAT'S WHAT / THEY SAID."` (`gap: 96px` trên desktop `lg+`, `max-w: 1208px`).
- **Thẻ thông báo (`.ion-card`):**
  - Nền `.ion-glass` khúc xạ `#glass-notification`, `border-radius: 24px`, `padding: 14px`, `min-height: 66.33px`.
  - Avatar tròn `38.33px` (`rounded-full`) + tên in bán đậm (`font-weight: 590`) + dấu chấm `·` chức danh mờ (`#ffffff99`) + lời nhận xét ngắn tối đa 4 dòng.
  - Thẻ trên cùng có **2 dải kính xếp chồng (`.ion-sliver`)** ló ra ở cạnh dưới giống cụm thông báo gộp của iPhone.
  - Bấm vào thẻ sẽ bung thành modal `.ion-expanded` (`width: 370px`, quote chữ đen sắc nét) kèm menu hành động `.ion-menu` kính lỏng.

#### 6) About & Contact (`#about` + `#contact`)
- **Pinned Scroll Choreography:** Track dài `100svh + 190svh` (desktop) / `100svh + 150svh` (mobile), sân khấu `.ac-stage` sticky `100svh`.
- **Pha 1 — Giant Skills Typography:** Tiêu đề `"WHAT I BUILD:"` + 5 dòng Display cực đại (`B2B SAAS`, `AI PRODUCTS`, `0 → 1 PRODUCTS` với mũi tên SVG custom, `DESIGN SYSTEMS`, `LANDING PAGES`).
- **Pha 2 — Floating Glass Profile Card (`.ac-card`, `406px` chuẩn tỷ lệ):**
  - Trượt từ dưới lên đè lên danh sách kỹ năng.
  - **Ảnh chân dung Polaroid (`.ac-photo`):** Vuông `348px`, viền trắng dày `8.5px`, bo góc `33.7px`, **xoay nghiêng `-5.67deg`** nhô khỏi mép trên thẻ kính. Khi di chuột vào ảnh, lớp ảnh thứ hai (`.ac-suits`) hiện ra theo **radial spotlight mask** chạy theo vị trí con trỏ!
  - **Thông tin & CTA:** Tên lớn `"ANSH BHATIA"` (`66px`), pill trạng thái viền `#92c6ff` với chấm xanh phát sáng `"Available for Projects"`, đường phân cách ngang, và hàng 2 nút pill (`h: 45px`, `rounded-full`):
    - Primary: `bg-white text-black` (`Text me on Whatsapp`)
    - Secondary Glass: `bg-white/20 backdrop-blur-[30px] text-white` (`Schedule a Call`)

#### 7) Footer (`#site-footer`, `h: 736px` desktop / `520px` mobile)
- **Lớp 0 (`z-0`):** Wordmark thương hiệu khổng lồ rộng `91.96%` đặt tại `top: 17.8%`, trượt trồi lên từ phía sau đường chân trời (`translateY(22%) → 0`).
- **Lớp 1 (`z-10`):** Hình ảnh ngọn đồi cỏ xanh tràn cạnh đáy (`h-[70%]`, rộng `136.39%` tạo đường cong thoải tự nhiên).
- **Lớp 2 (`z-20`):** Con bướm SVG (`34px` desktop / `26px` mobile) ở `top: 30%` với 2 cặp cánh đập lệch pha (`wingbeat` `0.16s` & `wingbeat-lag` `0.16s` delay `0.02s`).
- **Lớp Scrim & Links (`z-15` / `z-20`):** Scrim gradient đen 7 bước ở đáy `207px` để hàng link liên hệ tối giản (`Email · LinkedIn · X · Resume · WhatsApp`, `14px`, `gap-x-7`, `opacity-90 hover:opacity-100`) đọc cực rõ trên nền cỏ.

---

## 6. Điều hướng nổi & Con trỏ Tương tác (Chrome & Micro-interactions)

### 6.1. Floating Bottom Navigation Pill

- **Vị trí:** `fixed inset-x-0 bottom-6 z-[60] flex justify-center px-6` (mobile: `bottom: calc(16px + env(safe-area-inset-bottom))`).
- **Desktop (`>= 560px`):**
  - Container `.glass rounded-[32px] p-[6px] gap-[2px]` + `box-shadow: 0 12px 32px -12px rgba(20, 60, 120, 0.4)` + SVG `#glass-pill`.
  - Các tab: `rounded-[48px] px-[16px] py-3 text-[13px] text-white`.
  - **Active Tab Pill (`layoutId="nav-active"`):** Nền `bg-white/20`, trượt bằng spring (`stiffness: 420, damping: 30, mass: 0.8`) kết hợp **hiệu ứng biến dạng dẻo (squash & stretch)** tỷ lệ theo số tab nhảy qua:
    ```js
    animate={{
      scaleX: [1, 1 + 0.1 * tabDistance, 1],
      scaleY: [1, 1 - 0.05 * tabDistance, 1],
    }}
    transition={{ duration: 0.46, times: [0, 0.36, 1], ease: [0.32, 0.72, 0, 1] }}
    ```
  - **CTA trong thanh Nav:** Viên thuốc trắng đặc `bg-white text-black font-semibold rounded-[48px] px-[16px] py-3`, `whileHover={{ scale: 1.04 }}`, `whileTap={{ scale: 0.94 }}`.
- **Mobile (`< 560px`):** Thu gọn thành Dynamic Pill hiển thị tên section hiện tại + nút CTA; nhấn vào sẽ mở danh sách section theo chiều dọc; tự ẩn trượt xuống dưới khi cuộn xuống (`nav[data-hidden] .nav-slide`) và bật lại bằng đường cong spring `linear(...)` (`0.74s`).

### 6.2. iPadOS Adaptive Magnetic Cursor (`#ipad-pointer`)

Trên thiết bị dùng chuột (`pointer: fine`), con trỏ hệ thống được ẩn (`cursor: none`) và thay bằng con trỏ kính thông minh có 6 trạng thái thích ứng theo phần tử hover:

| Trạng thái | Mô tả & Styling |
| :--- | :--- |
| `.is-free` | Chấm tròn mờ kính (`#ffffff9e`), `backdrop-filter: blur(2px) saturate(170%) brightness(1.06)`, viền sáng nội `0.5px` + bóng xanh dương |
| `.is-block` | Khi hover nút/link: hút nam châm bọc lấy khối phần tử (`#ffffff29` trên nền tối/trời, `#0a1e3c1a` với `.is-dark` trên nút trắng) + hiệu ứng nhấc nhẹ `.ptr-lift { scale: 1.02 }` |
| `.is-grab` / `.is-grabbing` | Chuyển thành biểu tượng bàn tay SVG màu xanh navy `#0b2a5b` cho vùng kéo/tương tác |
| `.is-ring` | Vòng tiến trình tròn trên nền kính (`--glass-fill: #ffffffb3`, chấm tâm `5px`) |
| `.is-text` | Thu gọn thành thanh I-beam trắng sắc nét có bóng tối |
| `.is-png` *(Easter Egg đặc trưng)* | Khi hover vào logo `ansh.png`: con trỏ biến thành **khung chọn bounding-box của Figma** màu `#0d99ff` với 4 ô vuông handle màu trắng ở 4 góc + **nhãn kích thước xanh dương phía dưới (`data-size`)**, đồng thời nền logo hiện **lưới ca-rô trong suốt PNG** (`repeating-conic-gradient`)! |

---

## 7. Hệ thống Chuyển động (Motion & Easing Tokens)

### 7.1. Đường cong Easing chuẩn

- **Primary Apple Ease:** `cubic-bezier(0.32, 0.72, 0, 1)` — dùng cho hầu hết transition opacity, transform, filter và case study reveal.
- **Mobile Nav Spring Return:** `0.74s linear(0, .0537, .1745, .3221, .4708, .6059, .7172, .8098, .8807, .9324, .9683, .9918, 1.006, 1.0134, 1.0164, 1.0166, 1.0151, 1.0128, 1.0102, 1.0079, 1.0058, 1.004, 1.0026, 1.0016, 1)`
- **Mobile Nav Hide:** `0.22s cubic-bezier(0.4, 0, 0.6, 1)`

### 7.2. Thông số Spring (Framer Motion)

| Mục đích | Stiffness | Damping | Mass | Delay |
| :--- | :---: | :---: | :---: | :---: |
| Active Nav Indicator | `420` | `30` | `0.8` | `0` |
| Floating Nav Entrance | `130` | `18` | `1` | `0.35s` |
| Playful Bouncy Element | `130` | `12` | `1` | `0` |
| Smooth Section Reveal | `120`–`140` | `15`–`18` | `1` | Stagger |

### 7.3. Keyframes & Reduced Motion

- `twinkle`: Sao nhấp nháy `opacity` & `scale(1 → 0.7)`
- `impact-float`: Cụm 3D nổi lên xuống `translateY(-6px → 6px)` chu kỳ `6s ease-in-out infinite`
- `wingbeat` / `wingbeat-lag`: Bướm đập cánh `scaleY(1 → 0.2)` chu kỳ `0.16s`
- `clickap-rise`: Text case study hiện lên kèm mờ giải nén `opacity: 0; filter: blur(6px); translate: 0 16px` trong `0.7s`, stagger `60–80ms` mỗi phần tử con
- **Accessibility (`prefers-reduced-motion: reduce`):** Tắt toàn bộ `scroll-snap-type`, rút `transition-duration` & `animation-duration` về `0.01ms`, bỏ pinned scroll ở `#about` chuyển sang xếp dọc tĩnh dễ đọc.

---

## 8. Thiết kế Trang Case Study (`/work/*`)

Khi người dùng bấm `View project` từ trang chủ, hệ thống chuyển sang bố cục đọc bài viết chuyên sâu:

1. **Top Logo Bar:** Logo SVG `ansh.png` căn giữa tuyệt đối ở đỉnh trang (giữ hiệu ứng `.logo-hit` Figma PNG hover).
2. **Split Hero (`@container`):** Nền đen (`bg-black`) hoặc giấy ấm (`#f7f7f5`), chia 2 cột trên desktop (`lg:flex-row`) với tiêu đề kết quả định lượng nổi bật (*"Finding a setting went from 45 seconds to 9."*) bên trái và hình ảnh/mockup sản phẩm bên phải.
3. **Sticky Section Navigation:** Thanh mục lục ngang dính đỉnh (`sticky top-0 border-b border-[#E6E8EA] bg-white`) trên desktop để nhảy nhanh giữa các chương (`Audit`, `Round 1`, `Round 2`, `Round 3`, `Impact`).
4. **Editorial 2-Column Narrative Grid:** `lg:grid-cols-[var(--text-col)_minmax(0,1fr)]` — cột trái trình bày lập luận ngắn gọn theo cấu trúc `Overline (12px uppercase #697077)` + đoạn văn súc tích, cột phải trưng bày trực quan màn hình/biểu đồ lớn.
5. **Case Study Footer (`.csf`):** Tái sử dụng đúng **Profile Card (`.ac-card`)** nhưng thích ứng màu bề mặt (`data-surface="light"` hoặc `"dark"`), phía trên là dòng chốt Display `"GOT SOMETHING TO BUILD? LET'S MAKE IT GOOD."`, phía dưới là wordmark lớn mờ dần bằng `mask-image: linear-gradient(#000 35%, transparent 92%)` và hàng link liên hệ.

---

## 9. Checklist Áp dụng vào Project Hiện tại

Để sao chép chính xác phong cách thiết kế này vào portfolio của bạn:

- [ ] **Fonts:** Nạp `Inter` (body) và một font condensed display viết hoa (`BBH Sans Bogle` hoặc thay thế miễn phí tương đương như `Anton`, `Bebas Neue`, hoặc `Oswald` ở weight 400–500, `line-height: 0.9`).
- [ ] **Sky & Atmosphere:** Thiết lập `html { background: #53a4ff; scroll-snap-type: y mandatory; }` + lớp gradient 10 màu `h-[300svh]` + starfield SVG/DOM + 2–3 lớp ảnh mây WebP/AVIF chạy parallax và tự mờ đi ở section Work/Testimonials.
- [ ] **Liquid Glass:** Copy CSS `.glass` + thêm khối `<svg>` chứa 3 `<filter>` (`#glass-pill`, `#glass-card`, `#glass-notification`) kèm displacement map PNG (hoặc dùng fallback `backdrop-filter: blur(16px) saturate(140%)` nếu chưa tạo map PNG).
- [ ] **Section Rhythm:** Giữ đúng nhịp **Hero 3D Grid → Statement + 3D Visual → Featured Work 16:9 full-viewport → Sticky Side Quests → iOS Notification Testimonials → Sticky Skills-to-Profile Card → Hill + Wordmark Footer**.
- [ ] **Signature Details:** Triển khai **Floating Bottom Glass Nav** với active pill spring squash-and-stretch và **Magnetic Cursor** (đặc biệt hiệu ứng Figma selection box khi hover logo).
- [ ] **Performance & Accessibility:** Bắt buộc hỗ trợ `@media (hover: none) and (pointer: coarse)` (tắt snap & custom cursor trên mobile) và `@media (prefers-reduced-motion: reduce)`.
