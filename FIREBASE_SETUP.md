# Hướng dẫn cấu hình Firebase

## Bước 1: Tạo Firebase Project

1. Truy cập [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" hoặc chọn project có sẵn
3. Điền tên project và làm theo hướng dẫn

## Bước 2: Tạo Web App

1. Trong Firebase Console, click vào biểu tượng Web (`</>`)
2. Đăng ký app với nickname (ví dụ: "Manager MMO Web")
3. Copy các thông tin cấu hình

## Bước 3: Bật Authentication

1. Vào **Authentication** > **Get started**
2. Bật **Email/Password** provider
3. (Tùy chọn) Cấu hình các provider khác nếu cần

## Bước 4: Tạo Firestore Database

1. Vào **Firestore Database** > **Create database**
2. Chọn **Start in test mode** (hoặc production mode với rules phù hợp)
3. Chọn location gần nhất

## Bước 5: Cấu hình Firestore Security Rules

Vào **Firestore Database** > **Rules** và cập nhật:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Cards collection
    match /cards/{cardId} {
      allow read, write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         request.resource.data.userId == request.auth.uid);
    }
    
    // Mails collection
    match /mails/{mailId} {
      allow read, write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         request.resource.data.userId == request.auth.uid);
    }
    
    // Employees collection
    match /employees/{employeeId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'manager';
    }
    
    // Apps collection
    match /apps/{appId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'manager';
    }
  }
}
```

## Bước 6: Tạo file .env

Tạo file `.env` trong thư mục root của project:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Lấy các giá trị này từ:
- Firebase Console > Project Settings > General > Your apps > Web app config

## Bước 7: Cấu trúc Firestore Collections

### Collection: `users`
```
users/{userId}
  - id: string
  - email: string
  - name: string
  - role: 'manager' | 'employee'
  - createdAt: timestamp
  - updatedAt: timestamp
```

### Collection: `cards`
```
cards/{cardId}
  - cardNumber: string
  - expiryDate: string
  - cvv: string
  - cardholderName: string
  - status: 'add' | 'payment'
  - package?: string
  - scheduledType?: 'date' | 'time'
  - scheduledValue?: string
  - note?: string
  - isShared: boolean
  - userId: string
  - createdAt: timestamp
  - updatedAt: timestamp
```

### Collection: `mails`
```
mails/{mailId}
  - email: string
  - password: string
  - twoFactorSecret?: string
  - recoveryEmail?: string
  - package?: string
  - status: 'active' | 'inactive' | 'suspended'
  - scheduledType?: 'date' | 'time'
  - scheduledValue?: string
  - note?: string
  - isShared: boolean
  - userId: string
  - createdAt: timestamp
  - updatedAt: timestamp
```

### Collection: `employees`
```
employees/{username}
  - userId: string
  - username: string
  - code: string (16 characters)
  - isLocked: boolean
  - createdAt: timestamp
  - updatedAt: timestamp
```

### Collection: `apps`
```
apps/{appId}
  - name: string
  - playStoreLink: string
  - imageUrl?: string
  - status: 'active' | 'inactive'
  - cardPrefix?: string
  - note?: string
  - createdAt: timestamp
  - updatedAt: timestamp
```

## Lưu ý

- **Không commit file `.env`** vào git (đã được thêm vào `.gitignore`)
- Sử dụng `.env.example` làm template
- Trong production, cấu hình environment variables trên hosting platform
- Đảm bảo Security Rules được cấu hình đúng để bảo vệ dữ liệu
