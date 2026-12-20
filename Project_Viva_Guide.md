# Cattle Farm Management - Viva Preparation Guide

This document explains the technical details of your project, including the technologies, packages, and folder structure used in both the Frontend and Backend. Use this to answer questions during your viva.

---

## 1. Project Overview
**Architecture:** RESTful API (Client-Server Architecture)
- **Frontend (Client):** React.js (Vite) - Handles the user interface.
- **Backend (Server):** Node.js & Express - Handles logic and database operations.
- **Database:** PostgreSQL - Stores all the data.
- **ORM:** Sequelize - Helps the backend talk to the database without writing raw SQL queries.

---

## 2. Backend (Server)
**Location:** `/server`

### A. Key Packages & Why We Use Them (`package.json`)

| Package | Why is it used? | How does it work? |
| :--- | :--- | :--- |
| **express** | **The Framework.** It allows us to create the server, define API routes (endpoints), and handle HTTP requests (GET, POST, etc.). | It listens on a port (e.g., 5000) and routes incoming requests to the correct controller. |
| **sequelize** | **Database Tool (ORM).** It maps JavaScript objects to database tables. We don't write SQL; we write Javascript. | We define "Models" (like Farm, Inventory) and Sequelize automatically creates the tables in PostgreSQL. |
| **pg** | **PostgreSQL Driver.** This is the connector that allows Node.js to actually "speak" to the installed PostgreSQL database. | Used internally by Sequelize to send queries to the database. |
| **cors** | **Security/Access.** "Cross-Origin Resource Sharing". By default, browsers block the React app (port 5173) from talking to the Server (port 5000). CORS allows this connection. | It acts as middleware that adds headers to the response saying "It's okay for the React app to access data here." |
| **dotenv** | **Security/Config.** Loads environment variables from a `.env` file. | Keeps sensitive info (like database passwords) out of the code. We use `process.env.DB_PASSWORD`. |
| **bcryptjs** | **Security.** Hashes passwords. | We never store plain passwords. When a user signs up, we hash it. When they login, we hash the input and compare it to the stored hash. |
| **jsonwebtoken** | **Authentication.** Generates a "Token" (JWT) when a user logs in. | The user sends this token with every request to prove they are logged in. The server verifies it. |
| **uuid** | **Unique IDs.** Generates unique strings. | Used if you need to create random unique identifiers for files or records. |
| **nodemon** | **Development Tool.** Automatically restarts the server when you save a file. | Saves time so you don't have to stop/start the server manually after every change. |

### B. Folder Structure (`/server/src`)

| Folder Name | Purpose |
| :--- | :--- |
| **config/** | Contains database configuration (connecting to PostgreSQL). |
| **models/** | **The "Schema".** Defines the structure of your data. E.g., `Farm.js` defines that a Farm has a `name`, `location`, etc. |
| **routes/** | **The "Map".** Defines the URLs. E.g., `farmRoutes.js` says that `GET /api/farm` should go to the `getFarm` controller. |
| **controllers/** | **The "Logic".** Functions that do the actual work. E.g., `farmController.js` will ask the Model for data and send it back to the user. |
| **middleware/** | Functions that run *between* the request and the controller. E.g., `authMiddleware.js` checks if the user has a valid Token. |
| **dtos/** | **Data Transfer Objects.** Filters data before sending it. E.g., removing a password from a User object before sending it to the frontend. |

### C. How the Backend Works (The Flow)
1. **Request:** Frontend sends a request to `GET /api/farm`.
2. **Route:** `server/index.js` sends it to `farmRoutes.js`.
3. **Middleware:** Checks if the user is logged in (if protected).
4. **Controller:** `farmController.js` runs.
5. **Model:** Controller calls `Farm.findByPk()` with the signed-in user’s farm ID.
6. **Database:** Sequelize gets data from PostgreSQL.
7. **Response:** Controller sends JSON data back to Frontend.

---

## 3. Frontend (Client)
**Location:** `/client`

### A. Key Packages & Why We Use Them (`package.json`)

| Package | Why is it used? | How does it work? |
| :--- | :--- | :--- |
| **vite** | **Build Tool.** It runs the React environment. It is much faster than the old "Create React App". | Bundles your code and serves it locally during development. |
| **react** & **react-dom** | **The Library.** Used to build the UI using "Components". | Allows us to write HTML-like code (JSX) inside JavaScript. |
| **react-router-dom** | **Navigation.** Allows switching between pages (Login, Dashboard, Inventory) without reloading the browser. | It matches the URL in the browser (e.g., `/dashboard`) to a specific Component. |
| **chart.js** & **react-chartjs-2** | **Visuals.** Used to draw graphs and charts. | We pass it data (e.g., "Milk Production per Month") and it renders a canvas chart. |
| **jspdf** & **jspdf-autotable** | **Reporting.** Used to generate PDF files. | Allows the user to download reports (like Financial Reports) directly from the browser. |
| **lucide-react** | **Icons.** Provides clean SVG icons (like the Cows, Dashboard, or User icons). | imported as components, e.g., `<UserIcon />`. |

### B. Folder Structure (`/client/src`)

| Folder Name | Purpose |
| :--- | :--- |
| **assets/** | Static files like images, logos. |
| **components/** | **Reusable Parts.** Small pieces of the UI used in multiple places (e.g., `Navbar`, `Sidebar`, `Button`). |
| **pages/** | **Full Views.** The main screens of the app (e.g., `LandingPage.jsx`, `Dashboard.jsx`, `Inventory.jsx`). |
| **utils/** | Helper functions (e.g., formatting dates, calculating totals). |
| **App.jsx** | The main container. This is where we define the **Routes** (which URL shows which Page). |
| **main.jsx** | The entry point. It attaches the React app to the HTML file. |

---

## 4. Common Viva Questions

**Q: Why separate Frontend and Backend?**
**A:** Separation of Concerns. The Frontend handles presentation (how it looks), and the Backend handles data integrity and security. This also allows the backend to serve other frontends (like a mobile app) in the future.

**Q: What is MVC?**
**A:** Model-View-Controller.
- **Model:** The data structure (Sequelize Models).
- **View:** The Frontend (React Pages).
- **Controller:** The Backend logic that connects them.

**Q: How do you secure the application?**
**A:**
1. **Passwords:** Hashed using `bcryptjs`.
2. **Access:** Validated using `jsonwebtoken` (JWT). APIs are protected so only logged-in users can access data.
3. **Environment:** Secrets stored in `.env`.

**Q: How does the data get from the database to the screen?**
**A:**
PostgreSQL -> Sequelize -> Controller -> JSON Response -> Axios/Fetch (Frontend) -> React State -> UI Component.
