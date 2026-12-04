# Mockup Design by Sticker Factory

App tạo bảng mockup sản phẩm cho team Sales và Thiết kế của Sticker Factory.

- **Bản dùng chính thức (link cho cả team):** https://claude.ai/artifact/AHA5FBQzgY8EsZEhBWUjcp
- **Code:** `index.html` (một file duy nhất, chạy trên trình duyệt)

## Lưu ý

- **Bản Claude** (link trên): lịch sử mockup lưu trong kho dữ liệu của Claude.
- **Bản Vercel** (https://sf-mockup-design.vercel.app): lịch sử mockup lưu trên **Vercel Blob (private)**, cần **mật khẩu team** để xem và lưu. Hai bản có lịch sử riêng, không chung với nhau.
- Mỗi lần sửa app trên Claude, nhắn "đẩy lên GitHub" để cập nhật. Vercel tự deploy lại theo GitHub.

## Cài lịch sử chung cho bản Vercel (làm 1 lần)

1. Vercel → project `sf-mockup-design` → **Storage** → **Create** → **Blob** → chọn **Private** → tạo và **Connect** vào project (tự thêm biến `BLOB_READ_WRITE_TOKEN`).
2. **Settings → Environment Variables** → thêm `TEAM_PASSWORD` = mật khẩu team (Production + Preview).
3. **Deployments** → bản mới nhất → **Redeploy**.

API: `api/history.js` (danh sách, lưu, xoá mockup) và `api/img.js` (ảnh thiết kế gốc).

## Luồng 6 bước trong app

1. Chọn sản phẩm (có ô tìm kiếm, gõ không dấu được)
2. Tải ảnh (dán cả cụm rồi bấm tách từng artwork)
3. Xử lý ảnh (xoá nền, mức tẩy, gôm tẩy bằng tay)
4. Viền / layout
5. Quy cách (kích thước, số lượng, riêng từng thiết kế)
6. Xem và tải (bảng duyệt A4 PDF/PNG, ảnh sản phẩm, ảnh ứng dụng, file in + đường cắt SVG)
