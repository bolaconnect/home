# Prompts Nhanh - Quick Reference
## Copy & Paste Ready Prompts

---

## PROMPT 1: Authentication Pages

```
Tạo trang đăng nhập/đăng ký với React + Tailwind CSS theo phong cách Apple:
- Container max-width 400px, centered, padding 32px
- Input height 44px, padding 12px 16px, border-radius 8px, border #D2D2D7
- Button height 36px, padding 12px 24px, background #0071E3, border-radius 8px
- Font: system font stack, H1 32px, labels 13px uppercase
- Focus ring: 0 0 0 4px rgba(0, 113, 227, 0.2)
- Background #F5F5F7, text #1D1D1F
- Trang đăng ký quản lý: email + password
- Trang đăng nhập quản lý: email + password + remember me
- Trang đăng nhập nhân viên: username + mã 16 ký tự (monospace, uppercase)
```

---

## PROMPT 2: Dashboard Layout

```
Tạo layout dashboard với sidebar và top bar theo Apple design:
- Sidebar: width 240px, background #F5F5F7, border-right 1px #E8E8ED
- Menu items: height 44px, padding 12px 20px, font 15px, icon 20px
- Active: background rgba(0, 113, 227, 0.1), text #0071E3, border-radius 8px
- Top bar: height 64px, background #FFFFFF, border-bottom 1px #E8E8ED
- Search: width 320px, height 44px, border-radius 8px
- Main content: padding 40px, max-width 1200px
- Responsive: sidebar hidden trên mobile, hamburger menu
```

---

## PROMPT 3: Account Management Page

```
Tạo trang quản lý tài khoản cho quản lý:
- Header: title 32px, button "Tạo tài khoản" bên phải
- Tabs: "Quản lý" và "Nhân viên", height 48px, active border-bottom 2px #0071E3
- Table/Cards: mỗi item có avatar 40px, tên, email, role badge, status, actions dropdown
- Modal tạo: max-width 560px, padding 32px, border-radius 16px
- Form: radio loại tài khoản, email, password (quản lý), username + auto-generate mã 16 ký tự (nhân viên)
- Empty state: icon 64px, title, description, CTA button
- Card hover: background #F5F5F7, shadow 0 4px 16px rgba(0, 0, 0, 0.08)
```

---

## PROMPT 4: Card Management Page

```
Tạo trang quản lý thẻ với bảo mật và chia sẻ:
- Header: title, search 320px, filters, button "Thêm thẻ"
- Grid view: 3 columns desktop, gap 16px
- Card: padding 20px, border-radius 12px, shadow 0 2px 8px rgba(0, 0, 0, 0.04)
- Hiển thị: số thẻ "**** **** **** 1234" (monospace 18px), hạn và CVV ẩn (hiện khi hover)
- Status badge: Add/Thanh toán, icon view, actions dropdown
- Table view: row height 56px, hạn/CVV ẩn, hiện khi hover row
- Modal form: max-width 640px, 2 columns, fields: số*, hạn*, CVV*, tên, địa chỉ 1-2, thành phố, bang, quốc gia, post code, SĐT, email, trạng thái, hẹn giờ (type + lặp lại), chú thích
- Modal chia sẻ: checkbox list nhân viên
- Tab "Dữ liệu chung": hiển thị thẻ shared, button "Lưu về của riêng"
```

---

## PROMPT 5: Mail Management Page

```
Tạo trang quản lý mail với 2FA:
- Layout tương tự trang thẻ
- Mail card: email (15px), password masked với toggle, button "Lấy mã 2FA", mail khôi phục, gói badge, trạng thái, hẹn giờ
- 2FA component: mã 6 số, font 24px monospace, auto-refresh 30s, countdown, copy button
- Modal form: email*, password*, mã secret 2FA* (textarea monospace), mail khôi phục, gói, trạng thái, hẹn giờ, ghi chú
- Test 2FA button để validate secret
- Chia sẻ và dữ liệu chung tương tự thẻ
```

---

## PROMPT 6: Reusable Components

```
Tạo component library với React + Tailwind:
- Button: variants (primary #0071E3, secondary, text, danger), sizes (sm 32px, md 36px, lg 44px), states (hover, active, disabled, loading spinner)
- Input: types (text, email, password với toggle, number, tel, textarea), states (focus blue border, error red), label 13px uppercase, helper text 12px
- Card: variants (default, elevated shadow 0 4px 16px, outlined), padding 20px, border-radius 12px
- Table: sortable, selectable, responsive stacked mobile, loading skeleton, empty state, pagination
- Modal: sizes (sm 400px, md 560px, lg 800px), backdrop blur, animation fade+scale, focus trap, header/body/footer
- Badge: variants (success #34C759, error #FF3B30, warning #FF9500), height 20px, padding 2px 8px
- Dropdown: position variants, keyboard nav, icons, dividers
- Toast: types, auto-dismiss 4s, top-right, slide animation, stack multiple
- Spinner: sizes, full page overlay
- Form components: FormGroup, RadioGroup, CheckboxGroup, Select, DatePicker, TimePicker, Toggle
```

---

## PROMPT 7: Responsive Design

```
Tối ưu mobile/tablet:
- Breakpoints: mobile 0-767px, tablet 768-1023px, desktop 1024px+
- Mobile: sidebar hidden (hamburger), cards full width, tables → cards, modals full screen, forms single column, buttons full width, touch targets 44px min
- Tablet: sidebar collapsible, cards 2 columns, tables horizontal scroll, modals 90% width
- Touch: swipe gestures, pull to refresh, long press context menu
- Performance: lazy load, virtual scroll, debounce search
- Accessibility: focus indicators, keyboard nav, ARIA, WCAG AA contrast
```

---

## PROMPT 8: State & Data Flow

```
Thiết kế state management:
- Auth: user info, token, auto-logout, redirects
- Data: cards/mails lists (personal, shared, common), users, loading, errors
- UI: modals, sidebar, filters, search, view mode
- API: Axios setup, error handling, interceptors, retry
- Caching: user data, cards/mails với TTL, invalidate on update
- Forms: validation, dirty tracking
- Routing: protected routes, role-based access, breadcrumbs
```

---

## PROMPT 9: Security Features

```
Tính năng bảo mật:
- Data masking: số thẻ chỉ 4 số đầu/cuối, CVV ẩn (hover/view), password masked, 2FA secret chỉ khi edit
- Session: auto-logout 15 phút, warning 1 phút, clear data on logout
- Permissions: hide/disable features, tooltips, API validation
- 2FA: mã 30s, auto-refresh, copy notification, không lưu lâu
- Indicators: "Đã mã hóa" badge, lock icon
- Privacy: toggle share, revoke access, export, delete
```

---

## PROMPT 10: Tailwind Config

```
Cấu hình Tailwind với Apple tokens:
- Colors: background (primary #FFFFFF, secondary #F5F5F7), text (primary #1D1D1F, secondary #6E6E73), border (#D2D2D7), primary (#0071E3), success (#34C759), error (#FF3B30)
- Spacing: base 4px, scale 4-80px
- Typography: system fonts, sizes 12-32px, weights 400-700
- Border radius: sm 6px, md 8px, lg 12px, xl 16px, full
- Shadows: sm 0 2px 8px rgba(0,0,0,0.04), md 0 4px 16px, lg 0 8px 32px
- Transitions: default 200ms cubic-bezier(0.4,0,0.2,1)
- Breakpoints: sm 640px, md 768px, lg 1024px, xl 1280px
```

---

## PROMPT TỔNG HỢP: Full Stack Setup

```
Tạo ứng dụng React + TypeScript + Tailwind CSS quản lý thẻ và mail:

CẤU TRÚC:
- src/components/ui (Button, Input, Card, Table, Modal, Badge, Dropdown, Toast, Spinner)
- src/components/layout (Sidebar, TopBar, DashboardLayout)
- src/components/forms (FormGroup, RadioGroup, etc.)
- src/pages/auth (Login, Register, EmployeeLogin)
- src/pages/accounts (AccountManagement)
- src/pages/cards (CardList, CardDetail, CardForm, SharedCards)
- src/pages/mails (MailList, MailDetail, MailForm, SharedMails)
- src/hooks (useAuth, useCards, useMails, useUsers)
- src/services (api, auth, cards, mails)
- src/store (auth, data, ui)
- src/types (interfaces)
- src/utils (validation, formatting, 2FA)

TECH STACK:
- React 18 + TypeScript
- Tailwind CSS với custom config Apple design
- React Router v6
- React Query cho data fetching
- React Hook Form + Zod validation
- Context API cho global state
- Date-fns cho dates
- Crypto-js cho 2FA (TOTP)

FEATURES:
- Authentication: Manager (email/pass), Employee (username/16-char code)
- Permissions: Manager tạo accounts, Employee chia sẻ data
- Cards: CRUD với masking, sharing, common pool
- Mails: CRUD với 2FA generator, sharing, common pool
- Security: auto-logout, data masking, session management
- Responsive: mobile-first, touch-friendly
```

---

## SỬ DỤNG

Copy từng prompt vào ChatGPT/Claude/Cursor để generate code. 
Mỗi prompt độc lập, có thể dùng riêng hoặc kết hợp.
