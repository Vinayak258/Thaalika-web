# THAALIKA 🍱 - Mess Management & Meal Subscription Platform

THAALIKA is a comprehensive full-stack solution designed to bridge the gap between students and mess owners. It streamlines mess operations, subscription management, and provides a seamless ordering experience for students.

## 🚀 Key Features

### For Students
- **Meal Subscriptions**: Subscribe to various meal plans (Daily, Weekly, Monthly).
- **Daily Ordering**: Pre-order meals based on the daily menu.
- **Order History**: Track past orders and current subscription status.
- **Dashboard**: Real-time overview of meals remaining and recent activity.

### For Mess Owners
- **Menu Management**: Update and manage daily menus.
- **Subscription Tracking**: Monitor active student subscriptions and revenue.
- **Order Fulfillment**: Track daily meal orders and manage pickup status.
- **Analytics**: Built-in analytics for growth and revenue tracking.

### For Administrators
- **Platform Management**: Oversee all messes and users.
- **Moderation**: Approve or suspend messes based on platform guidelines.
- **Global Analytics**: High-level overview of platform growth and performance.

## 🛠 Tech Stack

- **Frontend**: React.js, Vite, TypeScript, Tailwind CSS, Axios.
- **Backend**: Java, Spring Boot, Spring Security (JWT), Spring Data JPA.
- **Database**: MySQL.
- **Documentation**: Swagger/OpenAPI (SpringDoc).

## 📂 Project Structure

```text
Thaalika/
├── backend/            # Spring Boot Application
│   ├── src/            # Source code
│   └── pom.xml         # Maven dependencies
├── frontend/           # React + Vite Application
│   ├── src/            # Components, Services, Hooks
│   ├── public/         # Static assets
│   └── package.json    # NPM dependencies
└── README.md           # Documentation
```

## ⚙️ Setup Instructions

### Backend Setup
1. Navigate to the `backend/` directory.
2. Create `src/main/resources/application-local.properties` (or use `application-example.properties` as a guide).
3. Set your database credentials:
   ```properties
   spring.datasource.username=your_root
   spring.datasource.password=your_password
   app.jwt.secret=your_64_char_secure_secret
   ```
4. Run the application using Maven:
   ```bash
   mvn spring-boot:run
   ```
5. API Docs: `http://localhost:8080/swagger-ui.html`

### Frontend Setup
1. Navigate to the `frontend/` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` based on `.env.example`:
   ```env
   VITE_API_BASE_URL=http://localhost:8080/api
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Database Setup
1. Create a MySQL database named `thaalika_db`.
2. The Spring Boot application will automatically generate the schema on first run (`ddl-auto=update`).

---

## 👨‍💻 Author
**VINAYAK OJHA** - [GitHub](https://github.com/your-username)

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details (placeholder).
