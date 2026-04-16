# React User Search Application

Ứng dụng React thực hành **useState**, **useEffect**, và **Context API** để quản lý theme và tìm kiếm users.

## ✨ Tính năng chính

- ✅ **React Hooks (useState, useEffect)**
  - `useState`: Quản lý query, loading, error, data
  - `useEffect`: Fetch API, filter data, update document title
  
- ✅ **Context API (useContext)**
  - Quản lý theme (Light/Dark) toàn ứng dụng
  - Áp dụng style thay đổi theo theme

- ✅ **Xử lý API & Error Handling**
  - Fetch từ JSONPlaceholder API
  - Hiển thị Loading state
  - Hiển thị Error message chi tiết
  - Cleanup với AbortController (tránh setState khi unmount)

- ✅ **Search & Filter**
  - Tìm kiếm theo: name, email, phone, city, username
  - Filter real-time khi nhập

- ✅ **Document Title Update**
  - Cập nhật browser tab title khi search
  - Hiển thị số kết quả tìm kiếm

## 📁 Cấu trúc dự án

```
src/
├── context/
│   └── ThemeContext.jsx      # Context cho theme management
├── components/
│   ├── Header.jsx            # Header + Theme toggle
│   ├── Header.css
│   ├── SearchBar.jsx         # Input search
│   ├── SearchBar.css
│   ├── DataList.jsx          # Danh sách users + logic useEffect
│   ├── DataList.css
│   ├── UserCard.jsx          # Card hiển thị thông tin user
│   └── UserCard.css
├── App.jsx                   # Component chính
├── App.css
├── main.jsx                  # Entry point
└── index.css                 # Global styles
```

## 🚀 Cách chạy

### Cài đặt dependencies
```bash
npm install
```

### Chạy dev server
```bash
npm run dev
```

Server sẽ chạy tại: `http://localhost:5173`

### Build production
```bash
npm run build
```

## 📚 Giải thích Hooks

### 1. useState trong DataList.jsx
```javascript
const [users, setUsers] = useState([]);              // Tất cả users từ API
const [filteredUsers, setFilteredUsers] = useState([]); // Users sau khi filter
const [loading, setLoading] = useState(true);       // Trạng thái loading
const [error, setError] = useState(null);           // Error message
```

### 2. useEffect Dependencies

**Effect 1: Fetch API (chạy 1 lần khi mount)**
```javascript
useEffect(() => {
  const fetchUsers = async () => { /* fetch code */ }
  fetchUsers();
  return () => { controller.abort(); } // Cleanup
}, []); // Dependency vô: chạy 1 lần khi component mount
```

**Effect 2: Filter users (chạy khi query thay đổi)**
```javascript
useEffect(() => {
  // Filter logic
}, [query, users]); // Dependencies: query + users
```

**Effect 3: Update document title (dependencies: query + filteredUsers)**
```javascript
useEffect(() => {
  document.title = `Search: "${query}" - ${count} result(s)`;
  return () => { document.title = 'User Search Application'; } // Cleanup
}, [query, filteredUsers]);
```

### 3. Context API (useContext)
```javascript
const { theme, toggleTheme } = useContext(ThemeContext);
```

## 🎨 Theme Management

ThemeContext cung cấp:
- `theme`: 'light' hoặc 'dark'
- `toggleTheme()`: Hàm toggle theme

Tất cả component dùng `useContext(ThemeContext)` để được cập nhật theme.

## 🛡️ Cleanup trong useEffect

Dùng `AbortController` để cancel fetch request:
```javascript
const controller = new AbortController();
let isMounted = true;

// Fetch request
fetch(url, { signal: controller.signal })

// Cleanup function
return () => {
  isMounted = false;
  controller.abort(); // Cancel pending requests
}
```

Điều này tránh lỗi **"Can't perform a React state update on an unmounted component"**.

## 📊 API Endpoint

- **URL**: `https://jsonplaceholder.typicode.com/users`
- **Phương thức**: GET
- **Dữ liệu trả về**: 10 users với fields: id, name, email, phone, website, company, address, ...

## 💡 Điểm chính cần nắm

1. **useState**: Lưu state, update UI
2. **useEffect dependencies**:
   - `[]` → Chạy 1 lần khi mount
   - `[dep1, dep2]` → Chạy khi dependencies thay đổi
   - Không gì → Chạy mỗi lần render (KHÔNG SỰ DỤNG)
3. **Cleanup function**: Hàm trả về từ useEffect để cleanup
4. **Context API**: Chia sẻ state toàn ứng dụng mà không prop drilling
5. **Error states**: Luôn handle loading, error, data states

---

**Tạo bởi**: Learning React Hooks & Context API  
**Ngành**: Educational Project
