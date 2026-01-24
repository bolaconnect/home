# Manager MMO - Hệ Thống Quản Lý Thẻ & Mail

Ứng dụng quản lý thẻ và mail với React + TypeScript + Tailwind CSS, áp dụng phong cách thiết kế Apple.

## 🚀 Bắt đầu

### Cài đặt dependencies

```bash
npm install
```

### Chạy development server

```bash
npm run dev
```

### Build cho production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## 📁 Cấu trúc dự án

```
src/
├── components/
│   └── ui/              # Base components (Button, Input, Card, etc.)
├── pages/
│   └── auth/            # Authentication pages
├── utils/               # Utility functions
└── styles/              # Global styles
```

## 🎨 Design System

Dự án sử dụng design tokens theo phong cách Apple:
- Colors: Primary #0071E3, Background #F5F5F7, Text #1D1D1F
- Typography: System font stack (SF Pro Display)
- Spacing: 8px grid system
- Border radius: 8px (inputs), 12px (containers)

## 📝 Tính năng

### Authentication System
- ✅ Đăng ký quản lý (với password strength indicator)
- ✅ Đăng nhập quản lý (với checkbox ghi nhớ)
- ✅ Đăng nhập nhân viên (với mã 16 ký tự)

## 🛠️ Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- React Hook Form
- Zod (validation)
- Firebase (Authentication, Firestore, Storage)

## 🔥 Firebase Setup

Xem file [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) để biết cách cấu hình Firebase.

### Quick Start:

1. Tạo Firebase project tại [Firebase Console](https://console.firebase.google.com/)
2. Tạo file `.env` trong thư mục root với nội dung:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```
3. Bật Authentication (Email/Password) trong Firebase Console
4. Tạo Firestore Database
5. Cấu hình Security Rules (xem FIREBASE_SETUP.md)
