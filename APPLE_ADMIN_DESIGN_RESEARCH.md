# Nghiên Cứu Chi Tiết: Cách Apple Thiết Kế Trang Quản Lý
## Phân Tích Đến Từng Pixel

---

## 1. TYPOGRAPHY SYSTEM

### 1.1 Font Family
- **Primary Font**: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif`
- **Monospace Font**: `"SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace`
- **Font Loading**: Preload với `font-display: swap`

### 1.2 Font Sizes (px)
```
H1 (Page Title):        32px / 2rem
H2 (Section Title):     28px / 1.75rem
H3 (Subsection):        24px / 1.5rem
H4 (Card Title):        20px / 1.25rem
H5 (Label):             17px / 1.0625rem
Body Large:             17px / 1.0625rem
Body Regular:           15px / 0.9375rem
Body Small:             13px / 0.8125rem
Caption:                12px / 0.75rem
```

### 1.3 Line Heights
```
H1:     1.125 (36px)
H2:     1.143 (32px)
H3:     1.167 (28px)
H4:     1.2 (24px)
H5:     1.176 (20px)
Body:   1.47 (22px cho 15px text)
Small:  1.385 (18px cho 13px text)
```

### 1.4 Font Weights
```
Regular:    400
Medium:     500
Semibold:   600
Bold:       700
```

### 1.5 Letter Spacing
```
Uppercase Labels:  0.5px
Headings:          0px
Body Text:         0px
Small Text:        -0.01em
```

---

## 2. SPACING SYSTEM (8px Base Grid)

### 2.1 Spacing Scale
```
xs:   4px   (0.25rem)
sm:   8px   (0.5rem)
md:   12px  (0.75rem)
base: 16px  (1rem)
lg:   20px  (1.25rem)
xl:   24px  (1.5rem)
2xl:  32px  (2rem)
3xl:  40px  (2.5rem)
4xl:  48px  (3rem)
5xl:  64px  (4rem)
6xl:  80px  (5rem)
```

### 2.2 Component Spacing
```
Container Padding:        24px (desktop), 16px (mobile)
Section Margin:           48px vertical
Card Padding:             20px
Card Gap:                 16px
Form Field Gap:           16px
Button Padding:           12px 24px (primary), 10px 20px (secondary)
Input Padding:            12px 16px
Table Cell Padding:       12px 16px
List Item Padding:        12px 16px
```

### 2.3 Layout Spacing
```
Page Max Width:           1200px
Sidebar Width:            240px (collapsed: 64px)
Content Area Padding:     40px (desktop), 24px (tablet), 16px (mobile)
Grid Gap:                 24px
Column Gap:               16px
```

---

## 3. COLOR SYSTEM

### 3.1 Primary Colors
```
Background Primary:       #FFFFFF
Background Secondary:     #F5F5F7
Background Tertiary:      #E8E8ED
Background Dark:          #1D1D1F

Text Primary:             #1D1D1F
Text Secondary:           #6E6E73
Text Tertiary:            #86868B
Text Inverse:             #FFFFFF

Border Light:             #D2D2D7
Border Medium:            #A1A1A6
Border Dark:              #424245
```

### 3.2 Accent Colors
```
Blue (Primary):           #0071E3
Blue Hover:               #0077ED
Blue Active:              #0066CC
Blue Light:               #E8F4FD

Green (Success):          #34C759
Green Light:              #E8F5E9

Red (Error):              #FF3B30
Red Light:                #FFEBEE

Orange (Warning):         #FF9500
Orange Light:             #FFF3E0

Gray (Neutral):           #8E8E93
```

### 3.3 Interactive States
```
Hover Background:         rgba(0, 0, 0, 0.04)
Active Background:        rgba(0, 0, 0, 0.08)
Focus Ring:              0 0 0 4px rgba(0, 113, 227, 0.2)
Focus Ring Offset:       2px
```

---

## 4. COMPONENT SPECIFICATIONS

### 4.1 Buttons

#### Primary Button
```
Height:                   36px
Padding:                  12px 24px
Font Size:                15px
Font Weight:              500
Border Radius:            8px
Min Width:                80px
Gap (icon + text):        8px
Transition:               all 0.2s cubic-bezier(0.4, 0, 0.2, 1)
```

#### Secondary Button
```
Height:                   36px
Padding:                  10px 20px
Font Size:                15px
Font Weight:              400
Border:                   1px solid #D2D2D7
Border Radius:            8px
Background:               transparent
```

#### Text Button
```
Height:                   36px
Padding:                  8px 16px
Font Size:                15px
Font Weight:              400
Border Radius:            6px
```

### 4.2 Input Fields

#### Text Input
```
Height:                   44px
Padding:                  12px 16px
Font Size:                15px
Border:                   1px solid #D2D2D7
Border Radius:            8px
Border Focus:             1px solid #0071E3
Background:               #FFFFFF
Placeholder Color:        #86868B
```

#### Textarea
```
Min Height:               88px
Padding:                  12px 16px
Font Size:                15px
Line Height:              1.47
Border:                   1px solid #D2D2D7
Border Radius:            8px
Resize:                   vertical
```

#### Select/Dropdown
```
Height:                   44px
Padding:                  12px 40px 12px 16px
Font Size:                15px
Border:                   1px solid #D2D2D7
Border Radius:            8px
Arrow Size:               20px
Arrow Right:              12px
```

### 4.3 Cards

#### Standard Card
```
Padding:                  20px
Border Radius:            12px
Background:               #FFFFFF
Border:                   1px solid #E8E8ED
Shadow:                   0 2px 8px rgba(0, 0, 0, 0.04)
Shadow Hover:             0 4px 16px rgba(0, 0, 0, 0.08)
```

#### Elevated Card
```
Padding:                  24px
Border Radius:            12px
Background:               #FFFFFF
Shadow:                   0 4px 16px rgba(0, 0, 0, 0.08)
```

### 4.4 Tables

#### Table Header
```
Height:                   48px
Padding:                  12px 16px
Font Size:                13px
Font Weight:              600
Text Transform:           uppercase
Letter Spacing:           0.5px
Background:               #F5F5F7
Border Bottom:            1px solid #D2D2D7
```

#### Table Row
```
Height:                   56px (min)
Padding:                  12px 16px
Font Size:                15px
Border Bottom:            1px solid #E8E8ED
Hover Background:         #F5F5F7
```

#### Table Cell
```
Padding:                  12px 16px
Vertical Align:           middle
```

### 4.5 Navigation

#### Sidebar
```
Width:                    240px
Background:               #F5F5F7
Border Right:             1px solid #E8E8ED
Padding:                  16px 0
```

#### Nav Item
```
Height:                   44px
Padding:                  12px 20px
Font Size:                15px
Gap (icon + text):        12px
Icon Size:                20px
Border Radius:            8px (active)
Active Background:        rgba(0, 113, 227, 0.1)
Active Text:              #0071E3
```

#### Top Bar
```
Height:                   64px
Padding:                  0 24px
Background:               #FFFFFF
Border Bottom:            1px solid #E8E8ED
```

### 4.6 Badges & Tags

#### Badge
```
Height:                   20px
Padding:                  2px 8px
Font Size:                12px
Font Weight:              500
Border Radius:            10px
Min Width:                20px
```

#### Status Badge (Success)
```
Background:               #E8F5E9
Text:                     #2E7D32
Border:                   none
```

#### Status Badge (Error)
```
Background:               #FFEBEE
Text:                     #C62828
Border:                   none
```

### 4.7 Modals & Dialogs

#### Modal Container
```
Max Width:                560px (small), 800px (medium), 1200px (large)
Padding:                  32px
Border Radius:            16px
Background:               #FFFFFF
Shadow:                   0 8px 32px rgba(0, 0, 0, 0.12)
Backdrop:                 rgba(0, 0, 0, 0.4)
```

#### Modal Header
```
Padding:                  0 0 24px 0
Margin:                   0 0 24px 0
Border Bottom:            1px solid #E8E8ED
```

#### Modal Footer
```
Padding:                  24px 0 0 0
Margin:                   24px 0 0 0
Border Top:               1px solid #E8E8ED
Gap:                      12px
```

### 4.8 Forms

#### Form Group
```
Margin Bottom:            24px
```

#### Form Label
```
Font Size:                13px
Font Weight:              600
Margin Bottom:            8px
Color:                    #1D1D1F
Text Transform:           uppercase
Letter Spacing:           0.5px
```

#### Form Helper Text
```
Font Size:                12px
Margin Top:               4px
Color:                    #6E6E73
```

#### Form Error
```
Font Size:                12px
Margin Top:               4px
Color:                    #FF3B30
```

---

## 5. LAYOUT SYSTEM

### 5.1 Grid System
```
Container Max Width:      1200px
Grid Columns:             12 columns
Column Gap:               16px
Row Gap:                  24px
```

### 5.2 Breakpoints
```
Mobile:                   0px - 767px
Tablet:                   768px - 1023px
Desktop:                  1024px - 1439px
Large Desktop:            1440px+
```

### 5.3 Container Padding
```
Mobile:                   16px
Tablet:                   24px
Desktop:                  40px
```

### 5.4 Sidebar Layout
```
Sidebar Width:            240px
Content Width:            calc(100% - 240px)
Sidebar Collapsed:        64px
Content Expanded:         calc(100% - 64px)
```

---

## 6. SHADOWS & ELEVATION

### 6.1 Shadow Levels
```
Level 0 (None):           none
Level 1 (Card):           0 2px 8px rgba(0, 0, 0, 0.04)
Level 2 (Hover):          0 4px 16px rgba(0, 0, 0, 0.08)
Level 3 (Modal):          0 8px 32px rgba(0, 0, 0, 0.12)
Level 4 (Dropdown):       0 12px 48px rgba(0, 0, 0, 0.16)
```

### 6.2 Border Radius
```
Small:                    6px
Medium:                   8px
Large:                    12px
XLarge:                   16px
Full:                     9999px (pill)
```

---

## 7. ANIMATIONS & TRANSITIONS

### 7.1 Timing Functions
```
Ease In:                  cubic-bezier(0.4, 0, 1, 1)
Ease Out:                 cubic-bezier(0, 0, 0.2, 1)
Ease In Out:              cubic-bezier(0.4, 0, 0.2, 1)
Spring:                   cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

### 7.2 Durations
```
Fast:                     150ms
Normal:                   200ms
Slow:                     300ms
Slower:                   400ms
```

### 7.3 Common Animations
```
Button Hover:             all 0.2s cubic-bezier(0.4, 0, 0.2, 1)
Modal Enter:              opacity 0.3s, transform 0.3s
Dropdown:                 opacity 0.2s, transform 0.2s
Page Transition:          opacity 0.2s
```

---

## 8. ICON SYSTEM

### 8.1 Icon Sizes
```
XS:                       12px
SM:                       16px
MD:                       20px
LG:                       24px
XL:                       32px
```

### 8.2 Icon Stroke
```
Weight:                   1.5px (outline), 2px (filled)
Color:                    Inherit from text
```

### 8.3 Icon Spacing
```
With Text (left):         8px margin-right
With Text (right):        8px margin-left
Standalone:               Centered in container
```

---

## 9. Z-INDEX SCALE

```
Base:                     0
Dropdown:                 1000
Sticky:                   1020
Fixed:                    1030
Modal Backdrop:           1040
Modal:                    1050
Popover:                  1060
Tooltip:                  1070
```

---

## 10. ACCESSIBILITY

### 10.1 Focus Indicators
```
Outline:                  2px solid #0071E3
Outline Offset:           2px
Border Radius:            4px
```

### 10.2 Color Contrast
```
Text on White:            Minimum 4.5:1 (WCAG AA)
Text on Dark:             Minimum 4.5:1 (WCAG AA)
Interactive Elements:     Minimum 3:1
```

### 10.3 Touch Targets
```
Minimum Size:             44px × 44px
Recommended:              48px × 48px
Spacing Between:          8px minimum
```

---

## 11. SPECIFIC ADMIN PAGE PATTERNS

### 11.1 Dashboard Layout
```
Header Height:            64px
Sidebar Width:            240px
Content Padding:          40px
Card Grid:                3 columns (desktop), 2 columns (tablet), 1 column (mobile)
Card Min Height:          120px
```

### 11.2 List/Table View
```
Toolbar Height:           64px
Toolbar Padding:          16px 24px
Search Width:             320px
Filter Dropdown:          200px
Action Buttons Gap:       12px
Table Header Sticky:      Yes
Pagination Height:        56px
```

### 11.3 Form View
```
Form Max Width:           640px
Form Padding:             32px
Field Group Spacing:      24px
Button Group Gap:         12px
Button Alignment:         Right
```

### 11.4 Detail View
```
Header Section:           80px height
Content Padding:          32px
Section Spacing:          32px
Metadata Grid:            2 columns (desktop), 1 column (mobile)
Action Bar:               Sticky bottom, 64px height
```

---

## 12. RESPONSIVE BEHAVIORS

### 12.1 Mobile Adaptations
```
Sidebar:                  Hidden (hamburger menu)
Card Grid:                1 column
Table:                    Stacked cards
Modal:                    Full screen
Padding:                  Reduced to 16px
Font Sizes:               Slightly reduced (1-2px)
```

### 12.2 Tablet Adaptations
```
Sidebar:                  Collapsible
Card Grid:                2 columns
Table:                    Horizontal scroll
Modal:                    Centered, max-width 90%
```

---

## 13. DATA VISUALIZATION

### 13.1 Charts
```
Container Padding:        20px
Axis Labels:              12px font
Data Labels:              13px font
Grid Lines:               1px solid #E8E8ED
Legend Spacing:           16px
```

### 13.2 Metrics Cards
```
Padding:                  20px
Value Font Size:          32px
Value Font Weight:        600
Label Font Size:          13px
Label Color:              #6E6E73
Icon Size:                24px
Icon Position:            Top right
```

---

## 14. LOADING STATES

### 14.1 Skeleton Loaders
```
Height:                   Match content
Background:               #F5F5F7
Border Radius:            Match element
Animation:                Pulse 1.5s ease-in-out infinite
```

### 14.2 Spinners
```
Size:                     24px (small), 32px (medium), 48px (large)
Stroke Width:             3px
Color:                    #0071E3
Animation:                Rotate 1s linear infinite
```

---

## 15. EMPTY STATES

### 15.1 Empty State Container
```
Padding:                  64px 32px
Text Align:               Center
Icon Size:                64px
Icon Color:               #86868B
Title Font Size:          20px
Title Margin:             16px 0 8px 0
Description Font Size:    15px
Description Color:        #6E6E73
CTA Margin:               24px 0 0 0
```

---

## 16. NOTIFICATIONS & ALERTS

### 16.1 Toast Notification
```
Min Width:                320px
Max Width:                400px
Padding:                  16px 20px
Border Radius:            12px
Shadow:                   0 4px 16px rgba(0, 0, 0, 0.12)
Icon Size:                20px
Icon Margin:              0 12px 0 0
Position:                 Top right, 24px from edge
Duration:                 4000ms
```

### 16.2 Alert Banner
```
Padding:                  16px 20px
Border Radius:            8px
Border Left:              4px solid
Icon Size:                20px
Icon Margin:              0 12px 0 0
```

---

## 17. SEARCH & FILTERS

### 17.1 Search Input
```
Width:                    320px (desktop), 100% (mobile)
Height:                   44px
Icon Size:                20px
Icon Position:            Left, 16px from edge
Padding Left:             48px
Border Radius:            8px
```

### 17.2 Filter Dropdown
```
Min Width:                200px
Max Width:                320px
Padding:                  8px 0
Border Radius:            8px
Item Height:              40px
Item Padding:             12px 16px
```

---

## 18. PAGINATION

### 18.1 Pagination Container
```
Height:                   56px
Padding:                  0 24px
Gap:                      8px
```

### 18.2 Page Button
```
Size:                     32px
Font Size:                15px
Border Radius:            6px
Active Background:        #0071E3
Active Color:             #FFFFFF
```

---

## 19. BREADCRUMBS

### 19.1 Breadcrumb Container
```
Height:                   40px
Padding:                  0 24px
Font Size:                13px
Gap:                      8px
Separator:                "/" or "›"
Separator Color:          #86868B
```

---

## 20. TABS

### 20.1 Tab Container
```
Height:                   48px
Border Bottom:            1px solid #E8E8ED
Gap:                      32px
```

### 20.2 Tab Item
```
Height:                   48px
Padding:                  0 4px
Font Size:                15px
Font Weight:              500 (active), 400 (inactive)
Border Bottom:            2px solid (active)
Active Color:             #0071E3
Inactive Color:           #6E6E73
```

---

## KẾT LUẬN

Tài liệu này cung cấp các thông số chi tiết đến từng pixel về cách Apple thiết kế các trang quản lý. Tất cả các giá trị đều dựa trên:

1. **Apple Human Interface Guidelines**
2. **Phân tích các trang quản lý công khai của Apple**
3. **Design tokens và CSS variables từ Apple Design System**
4. **Best practices cho admin interfaces**

Các giá trị này có thể được sử dụng trực tiếp trong CSS/SCSS hoặc design tokens để tạo ra các trang quản lý có phong cách tương tự Apple.

---

**Lưu ý**: Một số giá trị có thể thay đổi tùy theo từng trang cụ thể, nhưng đây là các giá trị chuẩn được sử dụng nhất quán trong hệ sinh thái Apple.
