# 🍔 Crave - Food Delivery App

A full-stack food delivery web application built with Spring Boot and plain HTML/CSS/JavaScript.

## 🚀 Tech Stack

- **Backend:** Java 17, Spring Boot 3.4.5, Spring Data JPA, Hibernate
- **Frontend:** HTML, CSS, JavaScript (Vanilla)
- **Database:** MySQL 8.0
- **Server:** Apache Tomcat (embedded)

## ✨ Features

- User registration and login
- Browse 500+ food items across 10 categories
- Search food by name
- Filter food by category (Pizza, Burger, Sushi, Salad, Dessert, etc.)
- Shopping cart with item management
- Checkout page
- Order tracking page
- User profile page
- Responsive design

## 📁 Project Structure

```
food-delivery-app/
├── src/
│   ├── main/
│   │   ├── java/com/antigravity/food_delivery_app/
│   │   │   ├── controller/
│   │   │   │   ├── FoodItemController.java   # Food API endpoints
│   │   │   │   └── UserController.java       # Auth API endpoints
│   │   │   ├── model/
│   │   │   │   ├── FoodItem.java
│   │   │   │   └── User.java
│   │   │   ├── repository/
│   │   │   │   ├── FoodItemRepository.java
│   │   │   │   └── UserRepository.java
│   │   │   ├── DataLoader.java               # Seeds 550 food items on startup
│   │   │   └── FoodDeliveryAppApplication.java
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html       # Login / Register page
│   │       │   ├── home.html        # Main menu page
│   │       │   ├── checkout.html    # Checkout page
│   │       │   ├── tracking.html    # Order tracking page
│   │       │   ├── profile.html     # User profile page
│   │       │   ├── css/
│   │       │   └── js/
│   │       └── application.properties
└── pom.xml
```

## ⚙️ Setup & Run

### Prerequisites
- Java 17+
- MySQL 8.0
- Maven (or use the included `mvnw.cmd`)

### 1. Configure Database
Update `src/main/resources/application.properties` with your MySQL credentials:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/food_app_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_password
```

### 2. Run the App
```bash
.\mvnw.cmd spring-boot:run
```

### 3. Open in Browser
```
http://localhost:8080
```

The database will be auto-created and seeded with 550 food items on first run.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/foods` | Get all food items |
| GET | `/api/foods?search={query}` | Search food by name |
| GET | `/api/foods?category={category}` | Filter by category |
| GET | `/api/foods/categories` | Get all categories |
| POST | `/api/users/register` | Register a new user |
| POST | `/api/users/login` | Login user |

## 📸 Pages

| Page | URL |
|------|-----|
| Login / Register | `http://localhost:8080` |
| Home / Menu | `http://localhost:8080/home.html` |
| Checkout | `http://localhost:8080/checkout.html` |
| Order Tracking | `http://localhost:8080/tracking.html` |
| Profile | `http://localhost:8080/profile.html` |
