# ShopEasy: Full Stack E-Commerce Application

A full stack e-commerce web app with JWT authentication, role-based access control,
shopping cart, transaction-safe checkout, and an admin dashboard.

## Features
- User registration and login with JWT and BCrypt password hashing
- Product catalog with search and category filter
- Shopping cart and checkout
- Transaction-safe ordering: stock validation, automatic stock reduction, rollback on failure
- Prices are read from the database on the server, so clients cannot tamper with them
- Order history for each user
- Admin dashboard: add/edit/delete products, view all orders, update order status
- Cancelling an order restores stock

## Tech Stack
| Layer | Technologies |
|---|---|
| Backend | Java 17, Spring Boot, Spring Web (REST), Spring Security, Spring Data JPA, Hibernate, JWT (jjwt), Bean Validation |
| Database | MySQL 8 |
| Frontend | HTML5, CSS3, JavaScript (ES6), Bootstrap 5, Fetch API |
| Tools | Maven, Eclipse, Postman, MySQL Workbench, Git |

## Architecture
`Controller → Service → Repository → MySQL`, using DTOs (Java records) for requests and responses,
a custom `OncePerRequestFilter` for JWT validation, and a `@RestControllerAdvice` for global error handling.

## Database
Tables: `users`, `products`, `orders`, `order_items`
(User 1—N Orders, Order 1—N OrderItems, Product 1—N OrderItems). Tables are created automatically by Hibernate.

## API Endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | Public |
| GET | `/api/products`, `/api/products/{id}`, `/api/products/search?keyword=` | Public |
| POST / PUT / DELETE | `/api/products` | Admin |
| POST | `/api/orders` | Logged in |
| GET | `/api/orders/my` | Logged in |
| GET | `/api/orders` | Admin |
| PUT | `/api/orders/{id}/status?status=SHIPPED` | Admin |

## Screenshots
| Login | Register |
|---|---|
| ![Login](screenshots/login.png) | ![Register](screenshots/register.png) |

| Shop | My Orders |
|---|---|
| ![Shop](screenshots/shop.png) | ![My Orders](screenshots/my-orders.png) |

| Admin: Products | Admin: Orders |
|---|---|
| ![Admin Products](screenshots/admin-products.png) | ![Admin Orders](screenshots/admin-orders.png) |

## Run Locally
1. Install **JDK 17** and **MySQL 8**, then create the database:
   ```sql
   CREATE DATABASE ecommerce_db;
   ```
2. Copy `src/main/resources/application-local.properties.example` to
   `src/main/resources/application-local.properties` and set your MySQL password and a JWT secret (32+ characters).
3. Run `EcommerceApplication` from your IDE, or run `mvn spring-boot:run`.
4. Open http://localhost:8080
5. Register a user, then make them an admin:
   ```sql
   UPDATE users SET role='ROLE_ADMIN' WHERE email='you@example.com';
   ```
   Log in again to get a token with the admin role.
6. Add sample products from the Admin page, or run:
   ```sql
   INSERT INTO products (name, description, price, stock, category, image_url) VALUES
   ('Wireless Mouse', 'Bluetooth mouse with 1600 DPI', 599, 25, 'Electronics', 'https://placehold.co/300x200?text=Mouse'),
   ('Mechanical Keyboard', 'RGB backlit, blue switches', 2499, 15, 'Electronics', 'https://placehold.co/300x200?text=Keyboard'),
   ('Running Shoes', 'Lightweight, breathable mesh', 1899, 30, 'Fashion', 'https://placehold.co/300x200?text=Shoes');
   ```

## Configuration (environment variables)
`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, `PORT`. These override the defaults in `application.properties`.

## Possible Improvements
- Refresh tokens and HttpOnly cookies instead of localStorage
- Optimistic locking (`@Version`) on products for concurrent purchases
- Pagination, payment gateway integration, unit and integration tests
