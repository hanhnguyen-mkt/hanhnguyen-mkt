# Portfolio — Nguyễn Thị Mỷ Hạnh

Website CV / Portfolio tĩnh (HTML + CSS + JS thuần), không cần build, chạy trực tiếp trên GitHub Pages.

**Đã publish:** https://hanhnguyen-mkt.github.io/hanhnguyen-mkt/

## 1. Cấu trúc

```
hanhnguyen-mkt/
├── index.html              # Toàn bộ nội dung trang
├── css/style.css           # Giao diện, animation, responsive
├── js/main.js              # Intro, cursor, menu, bộ lọc dự án, lightbox
├── assets/
│   ├── img/                # Ảnh chân dung, logo, ảnh dự án (đã nén)
│   └── files/              # CV.pdf và Portfolio.pdf để tải về
├── .nojekyll               # Giúp GitHub Pages không xử lý qua Jekyll
├── archive/
│   └── index-tran-quoc-long.html   # Trang cũ trong repo, giữ làm lưu niệm
└── HUONG-DAN.md            # File hướng dẫn này (README.md là profile GitHub, giữ nguyên)
```

## 2. Xem thử trên máy

```powershell
cd "C:\Users\My Hanh\Documents\Default Project\hanhnguyen-mkt"
python -m http.server 8000
```

Mở `http://localhost:8000`.

## 3. Đưa lên GitHub Pages

Repo: `github.com/hanhnguyen-mkt/hanhnguyen-mkt`

1. Vào repo → **Add file → Upload files**.
2. Kéo thả **toàn bộ nội dung bên trong** thư mục này:
   `index.html`, `css/`, `js/`, `assets/`, `.nojekyll`, `HUONG-DAN.md`.
3. **Commit changes** vào nhánh `main`.
4. **Settings → Pages**: Source *Deploy from a branch* → Branch `main` / `/ (root)` → **Save**.
5. Đợi 1–2 phút, mở `https://hanhnguyen-mkt.github.io/hanhnguyen-mkt/`.

Nếu đổi tên repo thành `hanhnguyen-mkt.github.io` thì địa chỉ là `https://hanhnguyen-mkt.github.io/`.

### Ảnh xem trước khi share link (OG image)

Trong `index.html`, `og:image` và `twitter:image` đang trỏ tới:

```
https://hanhnguyen-mkt.github.io/hanhnguyen-mkt/assets/img/og-image.jpg
```

Nếu địa chỉ website khác, sửa lại 2 dòng này.

## 4. Cách chỉnh nội dung

| Muốn sửa | Sửa ở đâu |
| --- | --- |
| Tên, chức danh, giới thiệu | `index.html` — phần `HERO`, `ABOUT` |
| Kinh nghiệm | `index.html` — phần `EXPERIENCE` |
| Kỹ năng | `index.html` — phần `SKILLS` |
| Khoá học | `index.html` — danh sách `course-list` trong `ABOUT` |
| Dự án (lưới + bộ lọc) | `index.html` — phần `PROJECTS` |
| Email / SĐT | `index.html` — `HERO`, `ABOUT`, `CONTACT` |
| CV / Portfolio PDF | Ghi đè file trong `assets/files/`, giữ nguyên tên file |
| Ảnh mới | Bỏ vào `assets/img/`, trỏ `<img src="...">` tới ảnh đó |

### Thêm / bớt dự án

Mỗi dự án là một khối:

```html
<article class="proj" data-cat="social">
  <button class="proj-media" type="button" aria-label="Xem ảnh: Tên dự án">
    <img src="assets/img/ten-anh.jpg" alt="Mô tả ảnh" loading="lazy" />
    <span class="proj-zoom" aria-hidden="true">↗</span>
  </button>
  <div class="proj-body">
    <div class="proj-meta"><span class="proj-cat">Social</span><span class="proj-client">Thương hiệu</span></div>
    <h3>Tên dự án</h3>
    <p>Mô tả ngắn: phạm vi và việc đã làm.</p>
    <p class="proj-role">Vai trò: Content Lead.</p>
    <div class="proj-results"><span class="res"><b>+40%</b> chốt bàn</span></div>
  </div>
</article>
```

- `data-cat` phải khớp nút lọc: `social`, `seo`, `landing`, `pr`, `print`, `video`, `vj`, `mc`.
- Ảnh dự án dùng khung 16:10 cố định; nên dùng ảnh ngang.
- Thẻ `featured` (đầu tiên) trải 2 cột, ảnh và mô tả nằm ngang.
- Nếu thêm/bớt dự án ở nút "Tất cả" không cần sửa gì; lightbox tự đếm lại sau khi lọc.

## 5. Ghi chú kỹ thuật

- Hiệu ứng dùng CSS + JS thuần: intro, cursor tuỳ biến, marquee, đếm số, parallax ảnh, lightbox.
- Font: **Be Vietnam Pro** cho nội dung, **Dancing Script** cho dòng viết tay — cả hai đều có bộ dấu tiếng Việt đầy đủ.
- Danh sách khoá học hiện tại gồm các khoá gốc trong CV và một số khoá bổ sung về Brand Strategy, Meta Ads, SEO, TikTok, GA4 — sửa lại theo thực tế nếu cần.
- Tự động tắt hiệu ứng khi người xem bật **giảm chuyển động** (prefers-reduced-motion) hoặc tắt JS — nội dung vẫn hiển thị đầy đủ.
- Lighthouse hiện tại: **100 Accessibility · 100 Best Practices · 100 SEO**.
- Ảnh dự án trích từ Portfolio gốc và nén cho web (~30–80 KB/ảnh).
- `Portfolio-Nguyen-Thi-My-Hanh.pdf` nặng ~14 MB — có thể nén PDF rồi ghi đè cùng tên.
- Số điện thoại đang dùng: **079 567 2450** (theo CV). Đổi thì thay tất cả chỗ có số này trong `index.html`.
