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

Also add a special README section:

# 🔧 Debugging Lessons & Common Setup Errors

Document the real errors faced during development and how they were solved.

Include these exact issues:

## 1) Lombok + Maven Build Failure
Problem:
- getters/setters/builders missing
- annotation processing not working
- build failed on DTOs/entities

Fix:
- added maven-compiler-plugin
- configured annotationProcessorPaths
- upgraded Lombok to 1.18.36
- fixed JDK 22 compatibility

## 2) Boolean Field Naming Bug
Problem:
- `isOpen` generated incorrect Lombok methods
- service layer expected `isOpen()` / `setOpen()`

Fix:
- renamed field to `open`
- preserved API contract using `@JsonProperty("isOpen")`

## 3) JPA Entity Lombok Proxy Issue
Problem:
- `@Data` caused lazy loading + proxy equality issues

Fix:
- replaced with:
  - `@Getter`
  - `@Setter`
  - `@Builder`
  - constructors

## 4) MySQL Authentication Error
Problem:
- `Access denied for user 'root'@'localhost'`
- Spring Boot startup failed
- EntityManagerFactory failed

Fix:
- corrected:
  spring.datasource.password=password
- verified local MySQL root credentials
- application started successfully

## 5) Maven Command Not Found
Problem:
- `mvn` not recognized in PowerShell

Fix:
- used VS Code bundled Maven path:
  C:\Users\VINAYAK OJHA\.vscode\extensions\oracle.oracle-java-25.1.0\nbcode\java\maven\bin\mvn.cmd

Purpose of section:
- help future setup
- help recruiters see debugging ability
- help remember recurring environment issues

## 👨‍💻 Author
**VINAYAK OJHA** - [GitHub](https://github.com/your-username)

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details (placeholder).
