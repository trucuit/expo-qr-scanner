# Thông Tin Build & Release - ScanQR App

**Ngày tạo:** 2025-10-23

---

## 🔑 THÔNG TIN KEYSTORE (CỰC KỲ QUAN TRỌNG - LƯU KỸ!)

### Release Keystore Details:
```
Keystore File Location: android/app/release.keystore
Keystore Password: [REDACTED - store in secure secret manager]
Key Alias: scanqr-release
Key Password: [REDACTED - store in secure secret manager]
```

### Certificate Information:
```
Key Algorithm: RSA
Key Size: 2,048 bits
Validity: 10,000 days (từ 2025-10-23)
Distinguished Name: CN=ScanQR, OU=Development, O=ScanQR, L=HCM, ST=HCM, C=VN
Store Type: PKCS12
```

---

## ⚠️ LƯU Ý QUAN TRỌNG

1. **TUYỆT ĐỐI KHÔNG được mất file keystore!**
   - Nếu mất keystore, bạn sẽ KHÔNG THỂ update app trên Google Play Store
   - Phải publish app mới với package name khác (mất hết user cũ)

2. **Backup keystore:**
   - Lưu file `android/app/release.keystore` ở nhiều nơi an toàn
   - Đề xuất: Google Drive, USB, external hard drive
   - In ra giấy thông tin password và lưu ở két sắt

3. **Bảo mật:**
   - KHÔNG commit keystore vào Git (đã thêm vào .gitignore)
   - KHÔNG chia sẻ keystore với người không tin cậy
   - KHÔNG gửi qua email/chat không mã hóa

---

## 📦 THÔNG TIN BUILD

### App Information:
```
App Name: scanqr
Package Name: com.pat.scanqr
Version Code: 1
Version Name: 1.0.0
```

### Build Output:
```
AAB File Location: android/app/build/outputs/bundle/release/app-release.aab
File Size: ~68MB
Build Type: Release (signed)
Architecture: Universal (arm64-v8a, armeabi-v7a, x86, x86_64)
```

---

## 🚀 CÁCH BUILD LẦN SAU

### Bước 1: Đảm bảo có keystore
```bash
# Kiểm tra keystore có tồn tại
ls -la android/app/release.keystore
```

### Bước 2: Build AAB
```bash
# Từ thư mục gốc của project
cd android
./gradlew bundleRelease
```

### Bước 3: Lấy file AAB
```bash
# File sẽ ở đây:
# android/app/build/outputs/bundle/release/app-release.aab
```

---

## 📤 UPLOAD LÊN GOOGLE PLAY STORE

### Bước 1: Truy cập Google Play Console
- URL: https://play.google.com/console
- Đăng nhập với tài khoản developer

### Bước 2: Tạo hoặc chọn app
- Nếu app mới: Create app
- Package name: `com.pat.scanqr`

### Bước 3: Upload AAB
1. Vào **Release > Production** (hoặc Internal testing)
2. Click **Create new release**
3. Upload file: `android/app/build/outputs/bundle/release/app-release.aab`
4. Điền release notes
5. Review và publish

### Bước 4: Hoàn thiện store listing
- App icon
- Screenshots
- Feature graphic
- Description
- Privacy policy URL (required)
- Content rating
- Target audience

---

## 🔄 TĂNG VERSION KHI UPDATE

Khi cần release version mới, cập nhật trong `android/app/build.gradle`:

```gradle
defaultConfig {
    applicationId 'com.pat.scanqr'
    versionCode 2      // Tăng lên (1, 2, 3, ...)
    versionName "1.0.1" // Tăng version name
}
```

**Lưu ý:**
- `versionCode` phải tăng mỗi lần upload (Google Play yêu cầu)
- `versionName` là version hiển thị cho user

---

## 🛠️ TROUBLESHOOTING

### Build failed - signing config error
```bash
# Kiểm tra keystore path trong android/app/build.gradle
# Đảm bảo file release.keystore tồn tại
```

### Upload failed - Duplicate upload
```bash
# Tăng versionCode trong build.gradle
# Build lại AAB
```

### Can't find AAB file
```bash
# Clean và build lại:
cd android
./gradlew clean
./gradlew bundleRelease
```

---

## 📞 HỖ TRỢ

- **Expo Docs:** https://docs.expo.dev/
- **Google Play Console:** https://support.google.com/googleplay/android-developer/
- **React Native:** https://reactnative.dev/docs/signed-apk-android

---

**📌 HÃY LƯU FILE NÀY VÀ KEYSTORE CẨN THẬN!**
