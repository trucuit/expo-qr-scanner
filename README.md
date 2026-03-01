# ScanQR

Ứng dụng quét mã QR đa nền tảng, xây dựng bằng React Native + Expo với template Ignite boilerplate.

## 📋 Tính năng

- Quét mã QR & Barcode bằng camera
- Lưu lịch sử quét
- Chia sẻ kết quả quét
- Hỗ trợ nhiều loại mã: QR, EAN, UPC, Code128,...
- Giao diện tối giản, dễ sử dụng

## 🛠️ Công nghệ

- **Framework:** React Native (Expo)
- **Language:** TypeScript
- **Boilerplate:** [Ignite](https://github.com/infinitered/ignite)
- **Testing:** Jest + Maestro E2E

## ⚙️ Cài đặt

### Yêu cầu

- Node.js >= 18
- Yarn
- Expo CLI
- Android Studio / Xcode (cho native builds)

### 1. Clone & cài đặt

```bash
git clone https://github.com/trucuit/scanqr.git
cd scanqr
yarn install
```

### 2. Cấu hình

Không yêu cầu API key hoặc biến môi trường đặc biệt. Cấu hình app trong:
- `app.json` — Expo config
- `app.config.ts` — Dynamic config
- `eas.json` — EAS Build profiles

### 3. Chạy ứng dụng

```bash
# Development (Expo Dev Client)
yarn start

# Android
yarn android

# iOS
yarn ios

# Web
yarn web
```

### 4. Build Production

```bash
# Android APK/AAB
yarn build:android:prod

# iOS IPA
yarn build:ios:prod
```

### 5. Testing

```bash
# Unit tests
yarn test

# E2E tests (Maestro)
yarn test:maestro
```

## 📁 Cấu trúc

```
scanqr/
├── app/           # Screens, components, navigation
├── assets/        # Images, fonts
├── ignite/        # Ignite CLI templates
├── scripts/       # Build & utility scripts
├── test/          # Test files
└── types/         # TypeScript type definitions
```

## 🔒 Bảo mật

Ứng dụng không yêu cầu auth credentials. Camera permission được request lúc runtime.

## 📄 License

All rights reserved.

## 👤 Author

**trung truc** — [GitHub](https://github.com/trucuit)
