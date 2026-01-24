# Hệ Thống Phân Quyền

## Tổng quan

Ứng dụng sử dụng hệ thống phân quyền dựa trên Firebase Authentication và Firestore để quản lý quyền truy cập của người dùng.

## Các vai trò (Roles)

### 1. Manager (Quản lý)
- **Quyền cao nhất**: Có thể truy cập tất cả các tính năng
- **Tính năng đặc biệt**:
  - Quản lý nhân viên (thêm, sửa, xóa, khóa)
  - Quản lý App (thêm, sửa, xóa)
  - Xem và quản lý tất cả dữ liệu

### 2. Employee (Nhân viên)
- **Quyền hạn chế**: Chỉ có thể xem và sử dụng dữ liệu
- **Tính năng**:
  - Xem thẻ, mail, dữ liệu chung
  - Xem và copy thông tin
  - Không thể thêm, sửa, xóa dữ liệu
  - Không thể quản lý nhân viên hoặc app

## Cấu trúc Routes

### Public Routes (Không cần đăng nhập)
- `/login/manager` - Đăng nhập quản lý
- `/login/employee` - Đăng nhập nhân viên
- `/register/manager` - Đăng ký quản lý
- `/forgot-password` - Quên mật khẩu

**Lưu ý**: Nếu đã đăng nhập, sẽ tự động redirect về `/dashboard`

### Protected Routes (Cần đăng nhập)
Tất cả các routes dưới `/dashboard` đều yêu cầu đăng nhập:

- `/dashboard` - Trang chủ (Manager & Employee)
- `/dashboard/cards` - Quản lý thẻ (Manager & Employee)
- `/dashboard/mails` - Quản lý mail (Manager & Employee)
- `/dashboard/shared` - Dữ liệu chung (Manager & Employee)
- `/dashboard/threshold` - Ngưỡng (Manager & Employee)
- `/dashboard/533` - 533 (Manager & Employee)
- `/dashboard/profile` - Hồ sơ (Manager & Employee)
- `/dashboard/change-password` - Đổi mật khẩu (Manager & Employee)

### Manager Only Routes (Chỉ quản lý)
- `/dashboard/employees` - Quản lý nhân viên
- `/dashboard/apps` - Quản lý App

**Lưu ý**: Nếu Employee truy cập, sẽ hiển thị trang "Không có quyền truy cập"

## Components

### ProtectedRoute
Bảo vệ routes yêu cầu đăng nhập và/hoặc role cụ thể.

```tsx
<ProtectedRoute requiredRole="manager">
  <Employees />
</ProtectedRoute>
```

**Props**:
- `requiredRole?: 'manager' | 'employee'` - Role bắt buộc
- `allowRoles?: ('manager' | 'employee')[]` - Danh sách roles được phép

### PublicRoute
Chỉ cho phép truy cập khi chưa đăng nhập.

```tsx
<PublicRoute>
  <LoginManager />
</PublicRoute>
```

### Unauthorized
Hiển thị khi người dùng không có quyền truy cập.

## Luồng xác thực

1. **User chưa đăng nhập**:
   - Truy cập public routes → OK
   - Truy cập protected routes → Redirect về `/login/manager`

2. **User đã đăng nhập (Manager)**:
   - Truy cập tất cả routes → OK
   - Truy cập public routes → Redirect về `/dashboard`

3. **User đã đăng nhập (Employee)**:
   - Truy cập protected routes (không yêu cầu role) → OK
   - Truy cập manager-only routes → Hiển thị "Không có quyền"
   - Truy cập public routes → Redirect về `/dashboard`

## Firestore Security Rules

Đảm bảo cấu hình Security Rules trong Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper function to check if user is manager
    function isManager() {
      return request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'manager';
    }
    
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Cards collection
    match /cards/{cardId} {
      allow read: if request.auth != null;
      allow create, update, delete: if request.auth != null && 
        (resource == null || resource.data.userId == request.auth.uid) &&
        request.resource.data.userId == request.auth.uid;
    }
    
    // Mails collection
    match /mails/{mailId} {
      allow read: if request.auth != null;
      allow create, update, delete: if request.auth != null && 
        (resource == null || resource.data.userId == request.auth.uid) &&
        request.resource.data.userId == request.auth.uid;
    }
    
    // Employees collection - Manager only
    match /employees/{employeeId} {
      allow read: if request.auth != null;
      allow write: if isManager();
    }
    
    // Apps collection - Manager only
    match /apps/{appId} {
      allow read: if request.auth != null;
      allow write: if isManager();
    }
  }
}
```

## Sidebar Navigation

Sidebar tự động ẩn các menu items dựa trên role:
- Menu items có `managerOnly: true` sẽ chỉ hiển thị cho Manager
- Employee sẽ không thấy các menu "Quản lý nhân viên" và "Quản lý App"

## Best Practices

1. **Luôn kiểm tra quyền ở cả Frontend và Backend**
   - Frontend: Sử dụng ProtectedRoute và kiểm tra role trong components
   - Backend: Cấu hình Firestore Security Rules

2. **Không tin tưởng hoàn toàn vào Frontend**
   - Frontend chỉ để UX tốt hơn
   - Backend rules là lớp bảo vệ thực sự

3. **Xử lý loading states**
   - Hiển thị loading khi đang kiểm tra authentication
   - Tránh flash content không phù hợp

4. **Error handling**
   - Hiển thị thông báo rõ ràng khi không có quyền
   - Redirect về trang phù hợp
