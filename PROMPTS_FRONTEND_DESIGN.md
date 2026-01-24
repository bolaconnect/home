# Prompts Thiết Kế Frontend - Hệ Thống Quản Lý Thẻ & Mail
## React + Tailwind CSS - Phong Cách Apple Design

---

## PROMPT 1: Thiết Kế Authentication System

```
Tạo hệ thống đăng nhập/đăng ký cho ứng dụng quản lý thẻ và mail với React + Tailwind CSS, 
áp dụng phong cách thiết kế Apple (minimalist, clean, spacious).

YÊU CẦU:

1. **Trang Đăng Ký Quản Lý:**
   - Form với email và password
   - Email input: placeholder "name@example.com", validation real-time
   - Password input: có toggle show/hide, hiển thị strength indicator
   - Button "Đăng ký" - primary style, full width
   - Link "Đã có tài khoản? Đăng nhập"
   - Spacing: 24px giữa các field, 32px padding container
   - Typography: H1 32px, labels 13px uppercase với letter-spacing 0.5px
   - Border radius: 8px cho inputs, 12px cho container
   - Colors: background #F5F5F7, text #1D1D1F, border #D2D2D7, primary #0071E3

2. **Trang Đăng Nhập Quản Lý:**
   - Form với email và password
   - Checkbox "Ghi nhớ đăng nhập"
   - Button "Đăng nhập" - primary
   - Link "Quên mật khẩu?"
   - Link "Chưa có tài khoản? Đăng ký"
   - Layout tương tự đăng ký

3. **Trang Đăng Nhập Nhân Viên:**
   - Form với username và mã 16 ký tự
   - Username input: placeholder "Tên đăng nhập"
   - Mã input: placeholder "Nhập mã 16 ký tự", monospace font, uppercase
   - Hiển thị cảnh báo: "Mã sẽ thay đổi khi đăng nhập từ thiết bị khác"
   - Button "Đăng nhập"
   - Typography: mã input dùng font monospace, 16px, letter-spacing 2px

4. **Design Tokens (Apple Style):**
   - Container max-width: 400px, centered
   - Input height: 44px, padding 12px 16px
   - Button height: 36px, padding 12px 24px
   - Font: system font stack (-apple-system, BlinkMacSystemFont, "SF Pro Display")
   - Focus ring: 0 0 0 4px rgba(0, 113, 227, 0.2)
   - Transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1)
   - Shadow: 0 2px 8px rgba(0, 0, 0, 0.04) cho card

5. **Responsive:**
   - Mobile: padding 16px, font sizes giảm 2px
   - Tablet/Desktop: padding 32px

6. **States:**
   - Input: default, focus (blue border), error (red border + message), disabled
   - Button: default, hover (darker), active, loading (spinner)
   - Error messages: màu #FF3B30, font 12px, margin-top 4px
```

---

## PROMPT 2: Thiết Kế Dashboard Layout & Navigation

```
Tạo layout dashboard với sidebar navigation và top bar cho ứng dụng quản lý, 
theo phong cách Apple admin interface.

YÊU CẦU:

1. **Sidebar Navigation:**
   - Width: 240px (desktop), collapsed 64px
   - Background: #F5F5F7
   - Border right: 1px solid #E8E8ED
   - Padding: 16px 0
   - Sticky position
   - Logo/App name ở top: 64px height, padding 20px
   - Menu items:
     * Height: 44px
     * Padding: 12px 20px
     * Font: 15px, weight 400 (active: 500)
     * Icon size: 20px, margin-right 12px
     * Border radius: 8px khi active
     * Active background: rgba(0, 113, 227, 0.1)
     * Active text: #0071E3
     * Hover: rgba(0, 0, 0, 0.04)
   - Menu sections:
     * "Quản lý" (chỉ quản lý thấy): Tài khoản, Nhân viên
     * "Dữ liệu": Thẻ, Mail, Dữ liệu chung
     * "Cài đặt": Profile, Đổi mật khẩu
   - User profile ở bottom: avatar, name, role badge, logout button

2. **Top Bar:**
   - Height: 64px
   - Background: #FFFFFF
   - Border bottom: 1px solid #E8E8ED
   - Padding: 0 24px
   - Sticky position
   - Content: 
     * Breadcrumbs bên trái (font 13px, color #6E6E73)
     * Search bar giữa (width 320px, height 44px)
     * Notifications icon, User menu bên phải
   - Search: 
     * Border radius 8px
     * Icon search 20px, left 16px
     * Placeholder "Tìm kiếm..."
     * Focus: border #0071E3

3. **Main Content Area:**
   - Padding: 40px (desktop), 24px (tablet), 16px (mobile)
   - Max-width: 1200px
   - Background: #FFFFFF
   - Min-height: calc(100vh - 64px)

4. **Responsive:**
   - Mobile: sidebar hidden, hamburger menu ở top bar
   - Tablet: sidebar collapsible
   - Desktop: sidebar luôn hiển thị

5. **Animations:**
   - Sidebar collapse: transition 0.3s ease
   - Menu item hover: background transition 0.2s
   - Active state: smooth highlight
```

---

## PROMPT 3: Thiết Kế Trang Quản Lý Tài Khoản (Manager Only)

```
Tạo trang quản lý tài khoản cho quản lý, cho phép tạo tài khoản quản lý và nhân viên.

YÊU CẦU:

1. **Page Header:**
   - Title: "Quản lý tài khoản" (32px, weight 600)
   - Subtitle: "Tạo và quản lý tài khoản quản lý và nhân viên" (15px, color #6E6E73)
   - Button "Tạo tài khoản" bên phải (primary, với icon plus)
   - Margin bottom: 32px

2. **Tabs:**
   - "Quản lý" và "Nhân viên"
   - Height: 48px
   - Font: 15px, weight 500 (active), 400 (inactive)
   - Active: border-bottom 2px solid #0071E3, color #0071E3
   - Inactive: color #6E6E73
   - Gap: 32px
   - Border bottom: 1px solid #E8E8ED

3. **Table/List View:**
   - Card-based hoặc table
   - Mỗi item hiển thị:
     * Avatar/Initials (40px circle)
     * Tên/Username
     * Email (nếu quản lý)
     * Role badge (color-coded)
     * Status (Active/Inactive)
     * Actions: Edit, Delete, Reset password (dropdown menu)
   - Hover: background #F5F5F7
   - Border radius: 8px
   - Padding: 16px 20px

4. **Modal Tạo Tài Khoản:**
   - Max-width: 560px
   - Padding: 32px
   - Border radius: 16px
   - Shadow: 0 8px 32px rgba(0, 0, 0, 0.12)
   - Form fields:
     * Loại tài khoản (radio: Quản lý / Nhân viên)
     * Nếu Quản lý: Email, Password, Confirm Password
     * Nếu Nhân viên: Username, Email (optional)
     * Auto-generate mã 16 ký tự (hiển thị, có copy button)
   - Buttons: Cancel (secondary), Tạo (primary)
   - Footer: border-top, padding-top 24px, gap 12px

5. **Modal Chỉnh Sửa:**
   - Tương tự modal tạo
   - Có thể reset password
   - Có thể regenerate mã (cho nhân viên)

6. **Empty State:**
   - Icon 64px, color #86868B
   - Title: "Chưa có tài khoản"
   - Description: "Bắt đầu bằng cách tạo tài khoản đầu tiên"
   - Button "Tạo tài khoản"

7. **Design Tokens:**
   - Card shadow: 0 2px 8px rgba(0, 0, 0, 0.04)
   - Badge: height 20px, padding 2px 8px, border-radius 10px
   - Avatar: background #E8E8ED, text #1D1D1F
   - Status dot: 8px circle, green #34C759 / gray #86868B
```

---

## PROMPT 4: Thiết Kế Trang Quản Lý Thẻ (Card Management)

```
Tạo trang quản lý thẻ với hiển thị bảo mật và các tính năng chia sẻ.

YÊU CẦU:

1. **Page Header:**
   - Title: "Quản lý thẻ" (32px)
   - Filter/Search bar: 
     * Search input (320px)
     * Filter dropdown: Tình trạng, Hẹn giờ
     * View toggle: Grid/List
   - Button "Thêm thẻ" (primary, với icon)
   - Margin bottom: 24px

2. **Card Display (Grid View):**
   - Grid: 3 columns (desktop), 2 (tablet), 1 (mobile)
   - Gap: 16px
   - Card:
     * Padding: 20px
     * Border radius: 12px
     * Background: #FFFFFF
     * Border: 1px solid #E8E8ED
     * Shadow: 0 2px 8px rgba(0, 0, 0, 0.04)
     * Hover: shadow 0 4px 16px rgba(0, 0, 0, 0.08)
   - Card content:
     * Số thẻ: "**** **** **** 1234" (monospace, 18px, weight 500)
     * Hạn: "MM/YY" - ẩn, hiện khi hover (opacity transition)
     * CVV: "***" - ẩn, hiện khi hover
     * Tên chủ thẻ: 15px
     * Status badge: Add/Thanh toán (color-coded)
     * Icon view (eye) để xem chi tiết
     * Actions: Share, Edit, Delete (dropdown)

3. **Table View (List):**
   - Header: Số thẻ, Hạn, CVV, Tên, Trạng thái, Hẹn giờ, Actions
   - Row height: 56px
   - Cell padding: 12px 16px
   - Hover row: background #F5F5F7
   - Số thẻ: chỉ hiện 4 số đầu và cuối
   - Hạn/CVV: ẩn, hiện khi hover vào row (opacity 0 → 1, transition 0.2s)
   - Font: 15px

4. **Modal Thêm/Chỉnh Sửa Thẻ:**
   - Max-width: 640px
   - Form fields (2 columns trên desktop):
     * Số thẻ* (required, validation 13-19 digits)
     * Hạn* (MM/YY format)
     * CVV* (3-4 digits)
     * Tên chủ thẻ
     * Địa chỉ dòng 1
     * Địa chỉ dòng 2
     * Thành phố
     * Bang/Tỉnh
     * Quốc gia (dropdown)
     * Mã bưu điện
     * Số điện thoại
     * Email
     * Trạng thái: Add / Thanh toán (radio)
     * Hẹn giờ:
       - Type: Ngày / Giờ (radio)
       - Lặp lại: Hàng ngày / Cố định (radio)
       - Date/Time picker
     * Chú thích (textarea)
   - Required fields: có dấu *
   - Validation: real-time
   - Buttons: Cancel, Lưu

5. **Modal Xem Chi Tiết:**
   - Read-only view
   - Tất cả thông tin hiển thị đầy đủ
   - Có button "Chỉnh sửa" và "Xóa"
   - Sensitive data (số thẻ, CVV) có mask/unmask toggle

6. **Modal Chia Sẻ:**
   - Checkbox list các nhân viên trong nhóm
   - Có thể chọn nhiều người
   - Button "Chia sẻ"
   - Hiển thị danh sách đã chia sẻ

7. **Bảng Dữ Liệu Chung:**
   - Tab riêng "Dữ liệu chung"
   - Hiển thị tất cả thẻ được chia sẻ trong nhóm
   - Có button "Lưu về của riêng" trên mỗi card
   - Badge "Đã chia sẻ" hoặc "Chung"

8. **Design Tokens:**
   - Sensitive text: font monospace, color #1D1D1F
   - Masked text: color #86868B
   - Status badge: Add (#34C759), Thanh toán (#0071E3)
   - Icon size: 20px
   - Hover reveal: transition opacity 0.2s
```

---

## PROMPT 5: Thiết Kế Trang Quản Lý Mail

```
Tạo trang quản lý mail với tính năng 2FA và chia sẻ tương tự thẻ.

YÊU CẦU:

1. **Page Header:**
   - Tương tự trang thẻ
   - Title: "Quản lý mail"
   - Filters: Trạng thái, Gói bán được, Hẹn giờ

2. **Mail Card/Row:**
   - Hiển thị:
     * Email address (15px, weight 500)
     * Password: "••••••••" (ẩn, có toggle show/hide)
     * 2FA: Button "Lấy mã" (hiển thị mã 6 số trong 30s)
     * Mail khôi phục
     * Gói bán được (badge)
     * Trạng thái (badge)
     * Hẹn giờ
     * Icon view chi tiết
     * Actions: Share, Edit, Delete

3. **Modal Thêm/Chỉnh Sửa Mail:**
   - Form fields:
     * Email* (required, validation)
     * Password* (required, có show/hide toggle)
     * Mã secret 2FA* (textarea, monospace font)
     * Mail khôi phục
     * Gói bán được (dropdown hoặc input)
     * Trạng thái (dropdown: Active, Inactive, Suspended)
     * Hẹn giờ (tương tự thẻ)
     * Ghi chú (textarea)
   - Validation real-time
   - Test 2FA button: kiểm tra mã secret hợp lệ

4. **2FA Code Generator:**
   - Component hiển thị mã 6 số
   - Auto-refresh mỗi 30 giây
   - Countdown timer hiển thị
   - Copy button
   - Style: 
     * Background: #F5F5F7
     * Border: 1px solid #E8E8ED
     * Padding: 16px
     * Font: 24px monospace, weight 600
     * Border radius: 8px

5. **Modal Xem Chi Tiết:**
   - Tất cả thông tin
   - 2FA code generator tích hợp
   - Password có toggle show/hide
   - Actions: Edit, Delete, Share

6. **Chia Sẻ & Dữ Liệu Chung:**
   - Tương tự trang thẻ
   - Có thể chia sẻ mail với nhân viên khác
   - Có bảng dữ liệu chung
   - Có thể lưu về "của riêng"

7. **Design Tokens:**
   - Email: color #0071E3 (link style)
   - Password: monospace, color #1D1D1F
   - 2FA code: background #F5F5F7, large monospace
   - Status badges: color-coded
   - Gói badge: background #E8F4FD, text #0071E3
```

---

## PROMPT 6: Thiết Kế Component Library (Reusable)

```
Tạo các component tái sử dụng theo phong cách Apple cho toàn bộ ứng dụng.

YÊU CẦU:

1. **Button Component:**
   - Variants: primary, secondary, text, danger
   - Sizes: sm (32px), md (36px), lg (44px)
   - States: default, hover, active, disabled, loading
   - Props: children, onClick, disabled, loading, icon, fullWidth
   - Styles theo Apple design tokens

2. **Input Component:**
   - Types: text, email, password, number, tel, textarea
   - States: default, focus, error, disabled
   - Props: label, placeholder, error, helperText, required, icon
   - Validation messages
   - Show/hide password toggle

3. **Card Component:**
   - Variants: default, elevated, outlined
   - Props: title, subtitle, actions, children, hover, onClick
   - Padding, border radius, shadow theo tokens

4. **Table Component:**
   - Sortable columns
   - Selectable rows
   - Responsive (stacked trên mobile)
   - Loading state
   - Empty state
   - Pagination

5. **Modal Component:**
   - Sizes: sm (400px), md (560px), lg (800px), xl (1200px)
   - Backdrop với blur
   - Close button
   - Header, body, footer sections
   - Animation: fade + scale
   - Focus trap

6. **Badge Component:**
   - Variants: default, success, error, warning, info
   - Sizes: sm, md
   - Dot variant

7. **Dropdown/Menu Component:**
   - Trigger element
   - Position: bottom, top, left, right
   - Items với icons
   - Divider
   - Keyboard navigation

8. **Toast/Notification Component:**
   - Types: success, error, warning, info
   - Auto-dismiss (4s)
   - Position: top-right
   - Animation: slide in from right
   - Stack multiple toasts

9. **Loading/Spinner Component:**
   - Sizes: sm, md, lg
   - Variants: spinner, skeleton
   - Full page overlay

10. **Form Components:**
    - FormGroup: wrapper với label, error, helper
    - RadioGroup
    - CheckboxGroup
    - Select/Dropdown
    - DatePicker
    - TimePicker
    - Toggle/Switch

11. **Design System:**
    - Tất cả components dùng Tailwind với custom config
    - CSS variables cho colors, spacing, typography
    - Consistent spacing (8px grid)
    - Consistent typography scale
    - Consistent border radius
    - Consistent shadows
    - Consistent transitions
```

---

## PROMPT 7: Thiết Kế Responsive & Mobile Experience

```
Tối ưu trải nghiệm mobile cho toàn bộ ứng dụng.

YÊU CẦU:

1. **Breakpoints:**
   - Mobile: 0-767px
   - Tablet: 768-1023px
   - Desktop: 1024px+

2. **Mobile Adaptations:**
   - Sidebar: hidden, hamburger menu
   - Top bar: simplified, search icon thay vì input
   - Cards: full width, stacked
   - Tables: card-based layout
   - Modals: full screen
   - Forms: single column
   - Buttons: full width trong forms
   - Touch targets: minimum 44px

3. **Tablet Adaptations:**
   - Sidebar: collapsible
   - Cards: 2 columns
   - Tables: horizontal scroll
   - Modals: centered, max-width 90%

4. **Touch Interactions:**
   - Swipe gestures cho cards (actions)
   - Pull to refresh
   - Long press cho context menu
   - Hover states → active states

5. **Performance:**
   - Lazy load images
   - Virtual scrolling cho long lists
   - Debounce search inputs
   - Optimize re-renders

6. **Accessibility:**
   - Focus indicators rõ ràng
   - Keyboard navigation
   - Screen reader support
   - ARIA labels
   - Color contrast đạt WCAG AA
```

---

## PROMPT 8: Thiết Kế State Management & Data Flow

```
Thiết kế cấu trúc state management và data flow cho ứng dụng.

YÊU CẦU:

1. **Authentication State:**
   - User info (role, permissions)
   - Token management
   - Auto-logout khi token expire
   - Redirect logic

2. **Data State:**
   - Cards list (personal, shared, common)
   - Mails list (personal, shared, common)
   - Users list (managers, employees)
   - Loading states
   - Error states

3. **UI State:**
   - Modal open/close
   - Sidebar collapse
   - Filters
   - Search query
   - View mode (grid/list)

4. **API Integration:**
   - Axios/Fetch setup
   - Error handling
   - Loading indicators
   - Retry logic
   - Request/Response interceptors

5. **Caching:**
   - Cache user data
   - Cache cards/mails với TTL
   - Invalidate cache khi update

6. **Real-time Updates:**
   - WebSocket cho shared data (optional)
   - Polling cho 2FA codes
   - Optimistic updates

7. **Form State:**
   - Form validation
   - Dirty state tracking
   - Auto-save (optional)

8. **Routing:**
   - Protected routes
   - Role-based access
   - Redirect sau login
   - Breadcrumb sync
```

---

## PROMPT 9: Thiết Kế Security & Privacy Features

```
Thiết kế các tính năng bảo mật và privacy cho ứng dụng.

YÊU CẦU:

1. **Data Masking:**
   - Số thẻ: chỉ hiện 4 số đầu và cuối
   - CVV: ẩn hoàn toàn, chỉ hiện khi hover/view
   - Password: masked, có toggle
   - 2FA secret: chỉ hiện khi edit

2. **Session Management:**
   - Auto-logout sau inactivity (15 phút)
   - Warning trước khi logout (1 phút)
   - Clear sensitive data khi logout
   - Prevent back button sau logout

3. **Permission Checks:**
   - Hide features không có quyền
   - Disable buttons không có quyền
   - Show tooltip giải thích
   - API validation

4. **Audit Log (UI):**
   - Hiển thị lịch sử hoạt động
   - Who did what, when
   - Filter by user, action, date

5. **2FA Security:**
   - Mã chỉ hiện 30 giây
   - Auto-refresh
   - Copy to clipboard với notification
   - Không lưu mã trong state lâu

6. **Data Encryption Indicators:**
   - Badge "Đã mã hóa" trên sensitive data
   - Lock icon
   - Tooltip giải thích

7. **Privacy Settings:**
   - Toggle chia sẻ dữ liệu
   - Revoke access
   - Export data
   - Delete account
```

---

## PROMPT 10: Thiết Kế Tailwind Config & Design Tokens

```
Tạo file cấu hình Tailwind CSS với design tokens theo phong cách Apple.

YÊU CẦU:

1. **Colors:**
   ```javascript
   colors: {
     background: {
       primary: '#FFFFFF',
       secondary: '#F5F5F7',
       tertiary: '#E8E8ED',
       dark: '#1D1D1F',
     },
     text: {
       primary: '#1D1D1F',
       secondary: '#6E6E73',
       tertiary: '#86868B',
       inverse: '#FFFFFF',
     },
     border: {
       light: '#D2D2D7',
       medium: '#A1A1A6',
       dark: '#424245',
     },
     primary: {
       DEFAULT: '#0071E3',
       hover: '#0077ED',
       active: '#0066CC',
       light: '#E8F4FD',
     },
     success: '#34C759',
     error: '#FF3B30',
     warning: '#FF9500',
   }
   ```

2. **Spacing:**
   - Base: 4px
   - Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80

3. **Typography:**
   - Font families: system font stack
   - Font sizes: 12, 13, 15, 17, 20, 24, 28, 32
   - Line heights: custom
   - Font weights: 400, 500, 600, 700

4. **Border Radius:**
   - sm: 6px
   - md: 8px
   - lg: 12px
   - xl: 16px
   - full: 9999px

5. **Shadows:**
   - sm: 0 2px 8px rgba(0, 0, 0, 0.04)
   - md: 0 4px 16px rgba(0, 0, 0, 0.08)
   - lg: 0 8px 32px rgba(0, 0, 0, 0.12)

6. **Transitions:**
   - Default: 200ms cubic-bezier(0.4, 0, 0.2, 1)
   - Fast: 150ms
   - Slow: 300ms

7. **Breakpoints:**
   - sm: 640px
   - md: 768px
   - lg: 1024px
   - xl: 1280px

8. **Custom Utilities:**
   - Focus ring styles
   - Text truncate
   - Scrollbar styles
   - Safe area insets
```

---

## TỔNG HỢP: Cấu Trúc Project

```
Cấu trúc thư mục đề xuất:

src/
├── components/
│   ├── ui/              # Base components (Button, Input, Card, etc.)
│   ├── layout/          # Layout components (Sidebar, TopBar, etc.)
│   ├── forms/           # Form components
│   └── features/        # Feature-specific components
├── pages/
│   ├── auth/            # Login, Register
│   ├── dashboard/       # Dashboard
│   ├── accounts/        # Account management
│   ├── cards/           # Card management
│   ├── mails/           # Mail management
│   └── settings/        # Settings
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── services/            # API services
├── store/               # State management
├── types/               # TypeScript types
├── constants/           # Constants
└── styles/              # Global styles, Tailwind config
```

---

## LƯU Ý KHI TRIỂN KHAI

1. **Sử dụng TypeScript** cho type safety
2. **React Query/SWR** cho data fetching và caching
3. **React Hook Form** cho form management
4. **Zod/Yup** cho validation
5. **React Router** cho routing
6. **Context API/Redux** cho global state
7. **Framer Motion** cho animations (optional)
8. **React Hot Toast** cho notifications
9. **Date-fns** cho date handling
10. **Crypto-js** cho 2FA code generation (TOTP)

Tất cả các prompt trên đều tuân theo design system của Apple đã nghiên cứu, 
đảm bảo consistency và professional appearance.
