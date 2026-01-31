# 🔐 Authentication System Documentation

## 📋 Tổng Quan

Hệ thống authentication đã được tích hợp giữa Frontend (html/js) và Backend (Spring Boot).

### Cấu Trúc:
```
frontend/
├── js/
│   ├── api.js      # HTTP Client + API Endpoints
│   ├── auth.js     # UI Modal + Form Handling
│   └── main.js     # Main application
└── index.html      # Import scripts

backend/ (Big_Size_Fashion)
├── controller/
│   └── AuthController.java      # /api/auth/* endpoints
├── dto/
│   ├── AuthRequest.java         # Login DTO
│   ├── UserRegisterRequest.java # Register DTO
│   └── AuthResponse.java        # Response DTO
└── service/
    └── UserService.java         # Business logic
```

---

## 🚀 Các API Endpoints

### 1. Login
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "userName": "johndoe",
  "password": "password123"
}
```

**Response (Success - 200):**
```json
{
  "code": "SUCCESS",
  "message": "Loggin Successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Usage in JavaScript:**
```javascript
// Via authApi
const response = await authApi.login('johndoe', 'password123');
if (response.code === 'SUCCESS') {
  console.log('Token:', response.data.token);
  // Token tự động được lưu vào localStorage
}

// Token sẽ tự động được thêm vào header cho các request sau
// Authorization: Bearer <token>
```

---

### 2. Register
**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "0123456789",
  "password": "password123"
}
```

**Response (Success - 200):**
```json
{
  "code": "SUCCESS",
  "message": "Register Successfully!",
  "data": null
}
```

**Usage in JavaScript:**
```javascript
// Via authApi
const response = await authApi.register(
  'John Doe',
  'john@example.com',
  '0123456789',
  'password123'
);
if (response.code === 'SUCCESS') {
  console.log('Registration successful!');
}
```

---

## 📱 Frontend Implementation

### File: `js/api.js`

**Class: ApiClient**
- Wrapper cho fetch API
- Tự động thêm JWT token vào header
- Xử lý error

**Methods:**
```javascript
// HTTP Methods
await ApiClient.get(endpoint)
await ApiClient.post(endpoint, data)
await ApiClient.put(endpoint, data)
await ApiClient.delete(endpoint)

// Token Management
ApiClient.setToken(token)
ApiClient.getToken()
ApiClient.clearToken()

// User Management
ApiClient.setUser(user)
ApiClient.getUser()
ApiClient.clearUser()

// Logout
ApiClient.logout()
```

**Module: authApi**
```javascript
// Login
await authApi.login(userName, password)

// Register
await authApi.register(fullName, email, phone, password)

// Check status
authApi.isAuthenticated()
authApi.getCurrentUser()

// Logout
authApi.logout()
```

---

### File: `js/auth.js`

**Class: AuthModule**
- Quản lý UI Modal
- Form validation
- Error handling

**Methods:**
```javascript
// Modal Management
authModule.openAuthModal()
authModule.closeAuthModal()
authModule.toggleForm(event)

// Form Handling
authModule.handleLogin(event)
authModule.handleRegister(event)

// UI Update
authModule.updateAuthUI()
```

**Events:**
- Click account button → mở Auth Modal
- Click close button → đóng modal
- Click outside modal → đóng modal
- Toggle link → chuyển login ↔ register

---

## 🔧 Cách Sử Dụng

### 1. Backend Configuration
Đảm bảo Backend (Spring Boot) đang chạy:
```bash
cd Big_Size_Fashion
./mvnw spring-boot:run
# Hoặc
mvn spring-boot:run
```

Server mặc định chạy ở `http://localhost:8080`

### 2. Frontend Integration
Tất cả đã được setup sẵn. Khi user click Account button:
1. Modal login/register sẽ hiện lên
2. Fill form và submit
3. JavaScript gọi API backend
4. Token được lưu tự động
5. UI được update

### 3. Sử dụng trong Code
```javascript
// Kiểm tra authentication
if (authApi.isAuthenticated()) {
  const user = authApi.getCurrentUser();
  console.log('Logged in as:', user.userName);
} else {
  authModule.openAuthModal();
}

// Logout
authApi.logout();
authModule.updateAuthUI();
```

---

## 🎨 UI Features

### Login Form
- Input: Username, Password
- Button: Login
- Toggle: "Register"

### Register Form
- Input: Full Name, Email, Phone, Password
- Button: Register
- Toggle: "Login"

### Features
- ✅ Input validation
- ✅ Loading state (button disabled)
- ✅ Error messages
- ✅ Success notifications
- ✅ Responsive design (mobile-friendly)
- ✅ Dark overlay backdrop
- ✅ Smooth animations

---

## 🔒 Security

### Token Storage
- JWT token lưu trong `localStorage` key `auth_token`
- Token tự động được thêm vào request header

### Token Expiration
- Backend controller sẽ validate token
- Nếu token hết hạn, user sẽ nhận lỗi 401
- Có thể implement refresh token logic nếu cần

### User Info Storage
- User info lưu trong `localStorage` key `user_info`
- Format: `{ userName: "..." }`

---

## 🐛 Troubleshooting

### CORS Error?
**Backend Controller thiếu @CrossOrigin?**
```java
@RestController
@RequestMapping("/api/auth")
@CrossOrigin("http://localhost:3000") // Thêm nếu cần
public class AuthController {
    ...
}
```

### API URL sai?
Kiểm tra `api.js` line 3:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

### Token không được gửi?
Kiểm tra `api.js` line 60+ - phần authorization header

---

## 📝 Mở Rộng

### Thêm Product API
```javascript
// Trong api.js - đã có placeholder
const response = await productApi.getAll();
```

### Thêm Logout Button
```javascript
const logoutBtn = document.createElement('button');
logoutBtn.textContent = 'Logout';
logoutBtn.addEventListener('click', () => {
  authApi.logout();
  authModule.updateAuthUI();
});
```

### Thêm Protected Routes
```javascript
// Kiểm trước khi redirect
if (!authApi.isAuthenticated()) {
  authModule.openAuthModal();
}
```

---

## 📊 Flow Diagram

```
User clicks Account Button
        ↓
  AuthModule.openAuthModal()
        ↓
  Modal + Forms display
        ↓
  User fills form + Click Login/Register
        ↓
  handleLogin() / handleRegister()
        ↓
  authApi.login() / authApi.register()
        ↓
  ApiClient.post() → fetch to Backend
        ↓
  Backend validates + responds
        ↓
  Token/Error returned
        ↓
  If success → Save token + Close modal
  If error → Show error message
```

---

## ✅ Testing

### Test Login
```javascript
// Console
await authApi.login('testuser', 'password')

// Kiểm tra token
AuthApi.getToken() // Should return token string
```

### Test Register
```javascript
// Console
await authApi.register('Test User', 'test@example.com', '0123456789', 'password')

// Kiểm tra response
// Should see "Register Successfully!" message
```

---

**Version:** 1.0
**Last Updated:** January 31, 2026
