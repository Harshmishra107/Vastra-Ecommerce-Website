# 🛍️ Vastra — MERN E-Commerce Website

A modern full-stack **MERN e-commerce website** built with React.js, Node.js, Express.js, and MongoDB.

Vastra provides a complete online shopping experience with user authentication, product browsing, cart management, product management, and secure backend APIs.

## 🚀 Features

### 👤 User Features

* User registration and login
* JWT-based authentication
* Protected routes
* User profile management
* Browse products
* Search and filter products
* Product details
* Add products to cart
* Update cart quantities
* Remove products from cart

### 🛒 E-Commerce Features

* Product listing
* Product categories
* Product search
* Product details
* Shopping cart
* Product stock management
* Price management
* Responsive design

### 🔐 Admin Features

* Admin authentication
* Add new products
* Update products
* Delete products
* Manage product stock
* Manage product information

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router
* CSS
* JavaScript
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt

### Tools & Services

* Git & GitHub
* Postman
* Cloudinary
* VS Code

## 📁 Project Structure

```text
Vastra/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd Vastra
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

## 🔑 Environment Variables

Create a `.env` file inside the `backend` folder.

```env
PORT=5000

MONGO_URI=mongodb://localhost:27017/Vastra-Mern

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

> Never upload your `.env` file or expose your API keys publicly.

## ▶️ Running the Application

### Start Backend

```bash
cd backend
npm run dev
```

Or:

```bash
npm start
```

### Start Frontend

Open another terminal:

```bash
cd frontend
npm start
```

The application will normally be available at:

```text
Frontend: http://localhost:3000
Backend:  http://localhost:5000
```

## 🔄 Application Flow

```text
User
  │
  ▼
React Frontend
  │
  │ HTTP Requests
  ▼
Express.js API
  │
  ├── Authentication
  ├── Product APIs
  ├── Cart APIs
  └── Admin APIs
  │
  ▼
MongoDB
```

## 🔐 Authentication

Vastra uses **JWT (JSON Web Tokens)** for authentication.

The authentication flow is:

```text
Register/Login
      ↓
Backend validates credentials
      ↓
JWT Token generated
      ↓
Token sent to client
      ↓
Protected API requests
      ↓
Authentication Middleware
      ↓
Authorized User
```

Passwords are securely hashed using **bcrypt** before being stored in the database.

## 🧑‍💻 API Overview

### Authentication

| Method | Endpoint             | Description      |
| ------ | -------------------- | ---------------- |
| POST   | `/api/auth/register` | Register user    |
| POST   | `/api/auth/login`    | Login user       |
| GET    | `/api/auth/profile`  | Get user profile |

### Products

| Method | Endpoint            | Description      |
| ------ | ------------------- | ---------------- |
| GET    | `/api/products`     | Get all products |
| GET    | `/api/products/:id` | Get product      |
| POST   | `/api/products`     | Create product   |
| PUT    | `/api/products/:id` | Update product   |
| DELETE | `/api/products/:id` | Delete product   |

> API endpoints may vary depending on the current backend implementation.

## 📱 Responsive Design

The frontend is designed to provide a smooth experience across:

* 💻 Desktop
* 📱 Mobile
* 📟 Tablet

## 🖼️ Screenshots

Add screenshots of your application here:

```text
screenshots/
├── home.png
├── products.png
├── product-details.png
├── cart.png
├── login.png
└── admin-dashboard.png
```

Example:

```markdown
![Home Page](screenshots/home.png)
```

## 🔮 Future Improvements

* Online payment integration
* Order management
* Order tracking
* Product reviews and ratings
* Wishlist
* Advanced product filtering
* Email notifications
* Forgot password functionality
* Improved admin dashboard
* Deployment with CI/CD

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature/new-feature
```

3. Make your changes
4. Commit your changes

```bash
git commit -m "Add new feature"
```

5. Push the branch

```bash
git push origin feature/new-feature
```

6. Create a Pull Request

## 📄 License

This project is created for educational and portfolio purposes.

## 👨‍💻 Author

**Harsh Raj Mishra**

B.Tech — Computer Science & Engineering

---

⭐ If you like this project, consider giving it a star on GitHub!
