# PROJECT CONTEXT - Manager MMO

> **MỤC ĐÍCH FILE**: Đây là bộ nhớ dự án để AI đọc khi mở chat mới. File này giúp AI hiểu đúng logic, lỗi đã gặp, và các lưu ý quan trọng. Đây là nguồn sự thật (single source of truth) của dự án.

---

## 1. Tổng quan dự án

### Tên dự án
**Manager MMO** - Hệ thống quản lý thẻ và mail cho MMO (Mobile Money Operations)

### Mục tiêu
- Quản lý thẻ tín dụng/ghi nợ (Cards) và tài khoản email (Mails)
- Hỗ trợ quản lý nhân viên với hệ thống phân quyền
- Quản lý ứng dụng game (Apps)
- Chia sẻ dữ liệu giữa các quản lý
- Quản lý dữ liệu riêng (Ngưỡng, 533)

### Đối tượng sử dụng
- **Manager (Quản lý)**: Toàn quyền truy cập, quản lý nhân viên và app
- **Employee (Nhân viên)**: Chỉ xem và sử dụng dữ liệu, không thể chỉnh sửa

### Giai đoạn hiện tại
**Phase: Development - Core Features Complete**
- ✅ Authentication system (Manager + Employee)
- ✅ CRUD operations cho Cards, Mails, Employees, Apps
- ✅ Phân quyền và routing
- ✅ PIN lock system
- ✅ Bulk operations với Gmail-style toolbar
- ✅ Firebase integration
- 🔄 Đang tích hợp Firebase services vào các pages
- 📋 Cần hoàn thiện Firestore Security Rules

---

## 2. Tech stack & kiến trúc

### Frontend
- **Framework**: React 18 + TypeScript
- **Build tool**: Vite
- **Styling**: Tailwind CSS (Apple-style design system)
- **Routing**: React Router v6
- **Form handling**: React Hook Form
- **State management**: React Context API
- **Validation**: Custom validation utilities

### Backend / Database
- **Authentication**: Firebase Authentication (Email/Password, Google Sign-In)
- **Database**: Firebase Firestore
- **Storage**: Firebase Storage (chưa sử dụng nhiều)

### Kiến trúc
- **Pattern**: Component-based architecture với Context API
- **Services layer**: Tách biệt business logic vào `src/services/`
- **Context layer**: Global state management qua Context API
- **Component layer**: Reusable UI components trong `src/components/ui/`

### Nguyên tắc thiết kế chính
1. **Apple-style UI**: Clean, minimal, với design tokens nhất quán
2. **Component reusability**: Tái sử dụng components (Modal, Button, Input, etc.)
3. **Separation of concerns**: Services tách biệt khỏi UI components
4. **Type safety**: Sử dụng TypeScript cho tất cả code
5. **Security**: Firestore Security Rules bảo vệ dữ liệu ở backend

---

## 3. Module / Domain chính

### 3.1 Authentication Module
**Location**: `src/services/authService.ts`, `src/contexts/AuthContext.tsx`

**Trách nhiệm**:
- Đăng ký/đăng nhập Manager (Email/Password, Google)
- Đăng nhập Employee (Username + 16-char code)
- Quản lý session (Firebase Auth cho Manager, localStorage cho Employee)
- Logout

**Quan hệ**:
- Sử dụng Firebase Auth cho Manager
- Employee không dùng Firebase Auth, chỉ verify code trong Firestore
- AuthContext quản lý global auth state

**Logic quan trọng**:
- Employee session lưu trong localStorage, không dùng Firebase Auth
- Employee code tự động đổi sau mỗi lần đăng nhập thành công
- Manager dùng Firebase Auth với onAuthStateChanged listener

### 3.2 Cards Module
**Location**: `src/services/cardsService.ts`, `src/pages/dashboard/Cards/`

**Trách nhiệm**:
- CRUD operations cho thẻ
- Bulk operations (thêm nhiều thẻ, xóa nhiều thẻ)
- Liên kết thẻ với mail (cho Ngưỡng và 533)
- Mask/unmask thông tin nhạy cảm

**Quan hệ**:
- Mỗi card thuộc về một user (userId)
- Card có thể được chia sẻ (isShared = true)
- Card có thể liên kết với mail trong Threshold/533

### 3.3 Mails Module
**Location**: `src/services/mailsService.ts`, `src/pages/dashboard/Mails/`

**Trách nhiệm**:
- CRUD operations cho mail
- Bulk operations
- Quản lý 2FA secrets
- Liên kết mail với cards (cho Ngưỡng và 533)

**Quan hệ**:
- Mỗi mail thuộc về một user (userId)
- Mail có thể được chia sẻ (isShared = true)
- Mail có thể có nhiều cards liên kết (trong Threshold/533)

### 3.4 Employees Module
**Location**: `src/services/employeesService.ts`, `src/pages/dashboard/Employees/`

**Trách nhiệm**:
- CRUD operations cho nhân viên (chỉ Manager)
- Tạo mã 16 ký tự cho nhân viên
- Khóa/mở khóa nhân viên
- Vô hiệu hóa nhân viên (soft delete - set isActive = false)
- Đặt lại mã truy cập

**Quan hệ**:
- Mỗi employee có một Firebase Auth user (userId)
- Employee được tạo bởi Manager (createdBy)
- Employee code tự động đổi sau mỗi lần đăng nhập

**Logic quan trọng**:
- Khi tạo employee, tự động tạo Firebase Auth user với email (hoặc generate unique email)
- Code 16 ký tự được generate ngẫu nhiên (A-Z0-9)
- Xóa employee = set isActive = false (không xóa thật)
- Đặt lại mã = generate code mới, code cũ không còn hiệu lực

### 3.5 Apps Module
**Location**: `src/pages/dashboard/Apps/`

**Trách nhiệm**:
- CRUD operations cho ứng dụng game (chỉ Manager)
- Quản lý thông tin app (tên, link Play Store, ảnh)

**Quan hệ**:
- App không có userId (global cho tất cả users)
- Chỉ Manager có thể quản lý

### 3.6 Shared Data Module
**Location**: `src/pages/dashboard/Shared/`

**Trách nhiệm**:
- Hiển thị cards và mails được chia sẻ từ các manager khác
- Lưu về (copy) dữ liệu được chia sẻ

**Quan hệ**:
- Lấy dữ liệu từ Firestore với filter isShared = true và userId != currentUserId

### 3.7 Threshold & 533 Modules
**Location**: `src/pages/dashboard/Threshold/`, `src/pages/dashboard/Data533/`

**Trách nhiệm**:
- Quản lý mapping giữa mail và cards
- Hiển thị 2 bảng: Mail list (trái) và Cards list (phải)
- Chọn mail để xem cards liên quan

**Quan hệ**:
- Sử dụng component chung `MailCardView`
- Dữ liệu lưu trong Firestore (cần tạo collection riêng cho mapping)

**Logic quan trọng**:
- Mỗi mail có thể có nhiều cards
- Mapping là user-specific (mỗi user có mapping riêng)

### 3.8 PIN Lock Module
**Location**: `src/contexts/PinLockContext.tsx`, `src/components/ui/PinLockModal.tsx`

**Trách nhiệm**:
- Tạo PIN 6 số
- Khóa ứng dụng bằng PIN
- Đổi PIN
- Overlay làm mờ khi khóa

**Logic quan trọng**:
- PIN lưu trong localStorage (hashed)
- Modal PIN phải có z-index cao hơn overlay (z-[10001] vs z-[10000])
- Modal render bằng Portal để tránh stacking context issues

---

## 4. Logic nghiệp vụ quan trọng

### 4.1 Employee Authentication Flow
1. Admin tạo employee với username và code 16 ký tự
2. Employee đăng nhập bằng username + code
3. System verify code trong Firestore
4. **Tự động generate code mới** và lưu vào Firestore
5. Code cũ không còn hiệu lực
6. Lưu employee session vào localStorage (không dùng Firebase Auth)

**Lưu ý**: Code tự động đổi sau mỗi lần đăng nhập để bảo mật.

### 4.2 Card-Mail Association (Threshold/533)
1. Từ trang Cards, chọn card(s) và chọn "Add to Ngưỡng" hoặc "Add to 533"
2. Modal hiển thị danh sách mail để chọn
3. Sau khi chọn mail, các card đã chọn được liên kết với mail đó
4. Trong trang Threshold/533, chọn mail để xem cards liên quan

**Lưu ý**: Nhiều cards có thể liên kết với 1 mail.

### 4.3 Bulk Operations
- Tất cả các trang có checkbox đều có Gmail-style toolbar
- Toolbar xuất hiện khi có item được chọn
- Các actions: Copy, Delete, Lock/Unlock (Employees), Add to Threshold/533 (Cards)

### 4.4 Data Masking
- Cards và Mails có toggle mask/unmask
- Khi mask: Hiển thị `****` cho số thẻ, CVV, password
- State lưu trong TopBar context

### 4.5 Soft Delete
- Employees: Xóa = set `isActive = false` (không xóa thật)
- Cards/Mails: Có thể xóa thật hoặc soft delete (tùy implementation)

---

## 5. LỖI ĐÃ GẶP & PHÂN TÍCH

### 5.1 ReferenceError: filteredCards is not defined
**Mô tả**: Lỗi "Cannot access 'filteredCards' before initialization" trong Cards.tsx

**Root cause**: 
- `filteredCards` được sử dụng trong `isAllSelected` và `isIndeterminate` trước khi được khai báo
- JavaScript hoisting không áp dụng cho `const` với initializer

**Cách fix**:
- Di chuyển khai báo `filteredCards` (dùng `useMemo`) lên trước khi sử dụng
- Di chuyển các hàm phụ thuộc (`isAllSelected`, `handleSelectAll`, etc.) xuống sau `filteredCards`

**Cách tránh**:
- Luôn khai báo biến trước khi sử dụng
- Dùng `useMemo` cho computed values
- Sắp xếp code theo thứ tự dependency

### 5.2 Warning: Function components cannot be given refs
**Mô tả**: Checkbox component nhận ref nhưng không hỗ trợ forwardRef

**Root cause**:
- Checkbox component không dùng `React.forwardRef`
- Các component khác truyền ref vào Checkbox để set `indeterminate` state

**Cách fix**:
- Wrap Checkbox component với `React.forwardRef`
- Forward ref đến input element bên trong

**Cách tránh**:
- Luôn dùng `forwardRef` cho components nhận ref
- Test với ref khi tạo component mới

### 5.3 PIN Lock Modal bị ẩn sau overlay
**Mô tả**: Modal nhập PIN không hiển thị trên overlay khi khóa app

**Root cause**:
- Modal nằm trong component tree của TopBar/DashboardLayout
- Z-index của modal thấp hơn hoặc bị ảnh hưởng bởi stacking context

**Cách fix**:
1. Tăng z-index của modal lên `z-[10001]` (cao hơn overlay `z-[10000]`)
2. Render modal bằng `React.createPortal` vào `document.body`
3. Dùng custom structure thay vì generic Modal component
4. Set `pointer-events-none` cho container, `pointer-events-auto` cho modal content

**Cách tránh**:
- Luôn dùng Portal cho modals quan trọng
- Kiểm tra z-index hierarchy khi có overlay
- Test trên nhiều trình duyệt

### 5.4 JSX Structure Errors trong Apps.tsx
**Mô tả**: "Adjacent JSX elements must be wrapped", "Unexpected token, expected ','"

**Root cause**:
- Thiếu hoặc thừa thẻ đóng `</div>`
- Cấu trúc JSX không hợp lệ

**Cách fix**:
- Đếm và kiểm tra tất cả thẻ mở/đóng
- Sử dụng formatter/linter để phát hiện lỗi

**Cách tránh**:
- Dùng JSX formatter
- Kiểm tra cấu trúc trước khi commit

### 5.5 Employee Session không persist sau reload
**Mô tả**: Employee đăng nhập nhưng mất session sau khi reload trang

**Root cause**:
- Employee session chỉ lưu trong memory, không lưu vào localStorage
- AuthContext không load employee session từ localStorage khi mount

**Cách fix**:
- Lưu employee session vào localStorage khi login
- Load employee session từ localStorage trong useEffect của AuthContext
- Nếu có employee session, không chạy Firebase auth listener

**Cách tránh**:
- Luôn persist session vào localStorage cho employee
- Kiểm tra localStorage khi mount AuthContext

---

## 6. LƯU Ý QUAN TRỌNG

### 6.1 Tuyệt đối không làm
1. **KHÔNG xóa thật employee**: Luôn dùng soft delete (set `isActive = false`)
2. **KHÔNG expose code của employee**: Code chỉ hiển thị khi admin reset, không hiển thị trong table
3. **KHÔNG commit file `.env`**: File chứa Firebase credentials
4. **KHÔNG hardcode Firebase config**: Luôn dùng environment variables
5. **KHÔNG bỏ qua Firestore Security Rules**: Luôn kiểm tra quyền ở backend
6. **KHÔNG render modal trong component tree thông thường**: Dùng Portal cho modals quan trọng

### 6.2 Giả định ngầm trong code
1. **Employee không dùng Firebase Auth**: Chỉ verify code trong Firestore
2. **Manager luôn có Firebase Auth user**: Mỗi manager có một Firebase Auth account
3. **Code employee tự động đổi**: Sau mỗi lần đăng nhập thành công
4. **Shared data**: Là data có `isShared = true` và `userId != currentUserId`
5. **Routes không có `/dashboard` prefix**: Tất cả routes dùng `/` root (đã refactor)

### 6.3 Chỗ sửa dễ sinh bug dây chuyền
1. **AuthContext**: Thay đổi logic auth ảnh hưởng toàn bộ app
2. **ProtectedRoute/PublicRoute**: Thay đổi logic redirect ảnh hưởng routing
3. **Employee service**: Thay đổi logic tạo/verify code ảnh hưởng authentication
4. **Firestore Security Rules**: Thay đổi rules ảnh hưởng data access
5. **Context providers order**: Thay đổi thứ tự providers trong App.tsx ảnh hưởng context availability

---

## 7. Quy ước code & thói quen dự án

### 7.1 Naming Conventions
- **Components**: PascalCase (ví dụ: `CreateEmployeeModal.tsx`)
- **Services**: camelCase với suffix `Service` (ví dụ: `authService.ts`)
- **Contexts**: PascalCase với suffix `Context` (ví dụ: `AuthContext.tsx`)
- **Hooks**: camelCase với prefix `use` (ví dụ: `useAuth`, `useToast`)
- **Types/Interfaces**: PascalCase (ví dụ: `Employee`, `UserData`)

### 7.2 Fetch dữ liệu
- **Services**: Tất cả Firestore operations trong `src/services/`
- **Pages**: Gọi services trong `useEffect` khi mount
- **Loading states**: Luôn hiển thị loading khi fetch data
- **Error handling**: Dùng try-catch và hiển thị toast notification

### 7.3 Validation
- **Form validation**: Dùng React Hook Form + custom validators
- **Username**: `validateUsername()` - chỉ chữ, số, gạch dưới
- **Code**: `validateCode()` - đúng 16 ký tự A-Z0-9
- **Email**: Dùng HTML5 validation + custom check

### 7.4 Security
- **Firebase Auth**: Cho Manager
- **Firestore Security Rules**: Bắt buộc cho tất cả collections
- **Employee code**: Tự động đổi sau mỗi lần login
- **PIN**: Hash trước khi lưu vào localStorage

### 7.5 UI/UX Patterns
- **Toast notifications**: Dùng `useToast` hook, không dùng `alert()`
- **Confirm dialogs**: Dùng `useConfirm` hook, không dùng `window.confirm()`
- **Loading states**: Hiển thị spinner hoặc skeleton
- **Empty states**: Dùng `EmptyState` component
- **Bulk actions**: Gmail-style toolbar xuất hiện khi có selection

### 7.6 File Structure
```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   ├── layout/          # Layout components (Sidebar, TopBar, DashboardLayout)
│   ├── auth/            # Auth-related components
│   └── icons/           # Icon components
├── contexts/            # React Context providers
├── pages/
│   ├── auth/            # Authentication pages
│   └── dashboard/       # Dashboard pages
├── services/            # Business logic / API calls
├── utils/               # Utility functions
└── config/              # Configuration files
```

---

## 8. Trạng thái hiện tại

### Đang làm
- ✅ Hoàn thiện quản lý nhân viên (CRUD, khóa, reset code)
- ✅ Tích hợp Firebase vào Employees module
- ✅ Refactor routes (bỏ `/dashboard` prefix)
- 🔄 Đang tích hợp Firebase services vào Cards và Mails pages

### Vấn đề đang xử lý
- Cần hoàn thiện Firestore Security Rules
- Cần tạo collection cho Threshold/533 mapping
- Cần test employee authentication flow end-to-end

### Mục tiêu ngắn hạn
1. Hoàn thiện tích hợp Firebase cho tất cả modules
2. Test và fix bugs trong employee management
3. Hoàn thiện Threshold/533 data structure
4. Cải thiện error handling và user feedback

---

## 9. AI SUPPORT GOAL

### AI cần ưu tiên hỗ trợ gì
1. **Đúng logic hơn tối ưu**: Ưu tiên code đúng logic nghiệp vụ trước khi tối ưu
2. **Hiểu context**: Đọc kỹ PROJECT_CONTEXT.md trước khi suggest changes
3. **Bảo toàn architecture**: Không tự ý thay đổi kiến trúc hiện tại
4. **Test trước khi suggest**: Đảm bảo code không break existing features

### Tránh
- Tự ý refactor lớn mà không hỏi
- Thay đổi naming conventions đã có
- Bỏ qua Firestore Security Rules
- Hardcode values thay vì dùng config

### Khi nào cần hỏi lại
- Thay đổi architecture lớn
- Thay đổi authentication flow
- Thay đổi data structure trong Firestore
- Thêm dependencies mới

---

## 10. CHANGE LOG

### 2025-01-23 (Initial Creation)
- **Thay đổi**: Tạo file PROJECT_CONTEXT.md với đầy đủ thông tin dự án
- **Lý do**: Cần file context để AI hiểu dự án khi mở chat mới
- **Ảnh hưởng**: Không ảnh hưởng code, chỉ là documentation

**Nội dung bao gồm**:
- Tổng quan dự án và tech stack
- Mô tả tất cả modules và quan hệ giữa chúng
- Logic nghiệp vụ quan trọng (employee auth, card-mail association, etc.)
- Tất cả lỗi đã gặp và cách fix
- Lưu ý quan trọng và quy ước code
- Trạng thái hiện tại và mục tiêu

---

## NOTE CUỐI FILE

### File này dùng để làm gì?
File `PROJECT_CONTEXT.md` là **bộ nhớ dự án** để AI đọc khi mở chat mới trong Cursor. File này giúp AI:
- Hiểu đúng logic và kiến trúc dự án
- Tránh lặp lại các lỗi đã gặp
- Tuân thủ quy ước và best practices
- Đưa ra suggestions phù hợp với dự án

### Cách sử dụng trong Cursor
Khi mở chat mới, sử dụng `@PROJECT_CONTEXT.md` để AI đọc context:
```
@PROJECT_CONTEXT.md Tôi muốn thêm tính năng X
```

Hoặc AI sẽ tự động đọc file này khi được yêu cầu.

### Khi nào cần cập nhật file?
**BẮT BUỘC cập nhật** khi:
1. **Thay đổi logic nghiệp vụ**: Ví dụ: Thay đổi cách employee đăng nhập
2. **Fix bug lớn**: Ghi lại lỗi và cách fix vào mục 5
3. **Thay đổi architecture**: Ví dụ: Thêm Redux, thay đổi service layer
4. **Thêm module mới**: Cập nhật mục 3
5. **Thay đổi quy ước code**: Cập nhật mục 7
6. **Chuyển phase**: Cập nhật mục 1 (giai đoạn hiện tại)

**QUAN TRỌNG**: Mỗi lần cập nhật phải thêm entry vào mục 10 (CHANGE LOG) với:
- Thời điểm (date)
- Nội dung thay đổi
- Lý do thay đổi
- Ảnh hưởng tới module/logic nào

### Quy tắc cập nhật
- ✅ Ưu tiên logic, nguyên nhân - hệ quả
- ✅ Không suy đoán, chỉ ghi thông tin chắc chắn
- ✅ Không bao giờ sửa mà không để lại dấu vết (phải có CHANGE LOG)
- ❌ Không xóa entry cũ trong CHANGE LOG
- ❌ Không ghi thông tin chưa chắc chắn

---

**File này là nguồn sự thật của dự án. Hãy giữ nó luôn cập nhật và chính xác.**
