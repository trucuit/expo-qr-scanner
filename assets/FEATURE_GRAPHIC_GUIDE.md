# Feature Graphic Guide - Google Play Store

## 📐 Yêu cầu của Google Play Store

**Kích thước:** 1024 x 500 px
**Format:** PNG hoặc JPG
**Dung lượng tối đa:** 1MB
**Màu sắc:** 24-bit PNG (không alpha channel) hoặc JPG

---

## 🎨 3 CÁCH TẠO FEATURE GRAPHIC

### ✅ CÁCH 1: Screenshot từ HTML (Nhanh nhất)

1. **Mở file HTML trong browser:**
   ```
   Đường dẫn: assets/feature-graphic.html
   ```
   - Double-click file hoặc kéo thả vào trình duyệt

2. **Capture screenshot chính xác:**

   **Option A - Chrome DevTools (Khuyên dùng):**
   - Bấm F12 để mở DevTools
   - Bấm Cmd+Shift+P (Mac) hoặc Ctrl+Shift+P (Windows)
   - Gõ: "Capture node screenshot"
   - Click vào element có class "feature-graphic"
   - Ảnh sẽ tự động download đúng kích thước 1024x500px

   **Option B - Screenshot tool:**
   - Mac: Cmd+Shift+4 (chọn vùng)
   - Windows: Win+Shift+S (Snipping Tool)
   - Chụp đúng phần graphic màu tím
   - Có thể cần resize về đúng 1024x500px

3. **Lưu file:**
   - Tên file: `feature-graphic-1024x500.png`
   - Lưu vào: `assets/`

---

### ✅ CÁCH 2: Auto Generate bằng Script (Chất lượng cao nhất)

**Yêu cầu:** Node.js đã cài đặt

```bash
# Bước 1: Cài đặt puppeteer
npm install puppeteer

# Bước 2: Chạy script generate
node scripts/generate-feature-graphic.js

# Output sẽ ở: assets/feature-graphic-1024x500.png
```

**Ưu điểm:**
- Chất lượng cao (2x resolution)
- Kích thước chính xác 100%
- Tự động hóa

---

### ✅ CÁCH 3: Sử dụng Design Tool Online

#### **Canva (Miễn phí, dễ dùng):**

1. Truy cập: https://www.canva.com
2. Tạo "Custom size": 1024 x 500 px
3. Thiết kế với các elements:
   - **Background:** Gradient từ #667eea đến #764ba2
   - **Text chính:** "ScanQR" - Font: Bold, Size: 72px
   - **Tagline:** "Fast, Secure & Easy QR Code Scanner"
   - **Icon:** QR code hoặc scanning icon
4. Download dưới dạng PNG

#### **Figma (Professional):**

1. Truy cập: https://www.figma.com
2. Tạo Frame: 1024 x 500
3. Import file HTML làm reference
4. Thiết kế lại theo style của app
5. Export: PNG, 1x

#### **Photoshop/GIMP:**

1. New Document: 1024 x 500 px, 72 DPI
2. Dùng file HTML làm mockup
3. Export: PNG hoặc JPG

---

## 🎯 Design Tips

### Những gì nên có:
- ✅ App name nổi bật
- ✅ Tagline/slogan ngắn gọn
- ✅ Visual đại diện cho app (QR code, scan icon)
- ✅ Màu sắc phù hợp với brand
- ✅ Contrasting colors để text dễ đọc

### Những gì nên tránh:
- ❌ Text quá nhỏ (< 20px)
- ❌ Quá nhiều thông tin
- ❌ Low resolution images
- ❌ Sử dụng screenshot của app
- ❌ Quá nhiều màu sắc khác nhau

---

## 📊 Kiểm tra trước khi upload

```bash
# Check kích thước file
ls -lh assets/feature-graphic-1024x500.png

# Hoặc dùng online tool
# https://www.imgonline.com.ua/eng/get-image-size-info.php
```

**Checklist:**
- [ ] Kích thước: 1024 x 500 px
- [ ] Format: PNG hoặc JPG
- [ ] Dung lượng: < 1MB
- [ ] Text dễ đọc trên mobile
- [ ] Màu sắc phù hợp với app icon
- [ ] Không có watermark

---

## 🔄 Cập nhật Feature Graphic

Khi muốn thay đổi design:

1. Edit file: `assets/feature-graphic.html`
2. Thay đổi:
   - Colors trong CSS (`.feature-graphic` background)
   - Text content (`.app-name`, `.tagline`)
   - Layout/styling
3. Re-generate bằng một trong 3 cách trên
4. Upload lên Google Play Console

---

## 📱 Preview trên Google Play

Feature Graphic sẽ hiển thị:
- Ở top của Store Listing
- Khi share link app
- Trong Google Play search results
- Trên Google Play website

**Lưu ý:** Google Play sẽ tự động scale ảnh tùy theo device, nên đảm bảo design rõ ràng ở mọi size.

---

## 🆘 Troubleshooting

### "File quá lớn (> 1MB)"
```bash
# Compress PNG (Mac/Linux)
pngquant assets/feature-graphic-1024x500.png --quality=65-80

# Hoặc dùng online tool
# https://tinypng.com
```

### "Kích thước không đúng"
```bash
# Resize bằng ImageMagick
convert input.png -resize 1024x500! output.png

# Hoặc dùng online tool
# https://www.iloveimg.com/resize-image
```

### "Chất lượng kém"
- Đảm bảo export ở 72 DPI trở lên
- Không scale up từ ảnh nhỏ hơn
- Dùng vector graphics nếu có thể
- Export từ source với 2x resolution rồi scale down

---

## 🌐 Useful Links

- [Google Play Asset Guidelines](https://support.google.com/googleplay/android-developer/answer/9866151)
- [Canva](https://www.canva.com)
- [Figma](https://www.figma.com)
- [Remove.bg](https://www.remove.bg) - Remove background
- [TinyPNG](https://tinypng.com) - Compress images
- [ImageOptim](https://imageoptim.com) - Mac image optimizer

---

**Tạo bởi:** ScanQR Build Script
**Ngày:** 2025-10-23
