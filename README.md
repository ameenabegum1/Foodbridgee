
# FoodBridge
### Smart Food Donation and Management Platform

FoodBridge is a full-stack web application that connects restaurants with NGOs to make surplus food donation and distribution more organized and accessible.

The platform enables restaurants to list surplus food, while NGOs can discover available donations, make reservations, and manage their collection activities.

FoodBridge aims to reduce food waste, improve food accessibility, and simplify coordination between food donors and organizations.

---

## 1. Project Overview

FoodBridge provides separate dashboards and workflows for restaurants and NGOs.

Restaurants can create and manage food donation listings, while NGOs can browse available food, search for suitable donations, and reserve items based on their requirements.

The application follows a client-server architecture, with a React frontend, Node.js and Express backend, and MongoDB database.

## 2. Features

### Authentication and User Management
- User registration and login.
- Separate user roles for restaurants and NGOs.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected routes and role-based access control.

### Restaurant Dashboard
- Create food donation listings.
- View and manage existing donations.
- Update donation information.
- Manage donation availability.
- View reservation activity.

### NGO Dashboard
- Browse available food donations.
- Search and filter donation listings.
- View donation details.
- Reserve available food items.
- Track reservation history and status.

### Donation Management
- Create, retrieve, update, and delete donation records.
- Manage food availability.
- Display food details and pickup information.
- Support coordination between restaurants and NGOs.

### Reservation Management
- Reserve available food donations.
- Maintain reservation records.
- Track reservation status.
- Validate pickup date and time information.

### Responsive Interface
- Dedicated dashboards for different user roles.
- Responsive layouts for different screen sizes.
- Consistent navigation and user interface components.

---

## 3. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JWT, bcrypt |
| API Communication | REST APIs |
| Development Tools | Visual Studio Code, Git, GitHub, Postman |
| AI-Assisted Development | Code0 |

---

## 4. Application Architecture

FoodBridge follows a client-server architecture.

The frontend communicates with the backend through REST APIs. The backend manages authentication, authorization, business logic, donation operations, and reservation workflows. MongoDB stores the application data.

```text
                  FOODBRIDGE
                       |
              React Frontend
                       |
             +---------+---------+
             |                   |
        Restaurant              NGO
        Dashboard            Dashboard
             |                   |
             +---------+---------+
                       |
                    REST APIs
                       |
               Node.js / Express
                       |
             +---------+---------+
             |                   |
        Authentication      Business Logic
             |                   |
             +---------+---------+
                       |
                     MongoDB
                       |
                  Data Storage
```

---

## 5. Project Structure

The application is organized into separate frontend and backend directories.

```text
Foodbridgee/
|
|-- client/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- assets/
|   |   |-- styles/
|   |   |-- services/
|   |   |-- App.js
|   |   |-- index.js
|   |-- package.json
|
|-- server/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- server.js
|   |-- package.json
|
|-- assets/
|   |-- foodbridge-homepage.webp
|   |-- login.webp
|   |-- registration.webp
|   |-- ngo-dashboard.webp
|   |-- restaurant-dashboard.webp
|   |-- browser-network-console.webp
|   |-- code0-development-review.webp
|
|-- .gitignore
|-- README.md
```

Note: The structure above is illustrative. Update it to reflect the actual folders and files in the repository.

---

## 6. Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/ameenabegum1/Foodbridgee.git
```

Navigate to the project directory:

```bash
cd Foodbridgee
```

### Step 2: Install Frontend Dependencies

```bash
cd client
npm install
```

### Step 3: Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the server directory.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Replace the placeholder values with your own configuration.

Do not upload `.env` files, database credentials, JWT secrets, or other sensitive information to GitHub.

### Step 5: Start the Backend

From the server directory, execute the development command configured in `server/package.json`.

For example:

```bash
npm run dev
```

### Step 6: Start the Frontend

Open another terminal and navigate to the client directory.

```bash
cd client
npm run dev
```

Use the actual scripts defined in the frontend and backend `package.json` files if they differ from these examples.

---

## 7. Application Workflow

### Restaurant Workflow

1. Register or log in as a restaurant.
2. Access the restaurant dashboard.
3. Create a food donation listing.
4. Enter food details and pickup information.
5. Manage donation availability.
6. Review reservation activity.

### NGO Workflow

1. Register or log in as an NGO.
2. Access the NGO dashboard.
3. Browse available food donations.
4. Search or filter suitable listings.
5. View donation details.
6. Reserve available food items.
7. Track reservation status and history.

---

## 8. API Overview

The backend provides REST API endpoints for communication between the frontend and server.

| Module | Responsibility |
|---|---|
| Authentication | Registration, login, and token-based authentication |
| Users | User information and role management |
| Donations | Creating, retrieving, updating, and deleting donations |
| Reservations | Creating and managing food reservations |

The exact API routes, request formats, and response structures are maintained in the backend source code.

---

## 9. Security Considerations

The application incorporates security practices such as:

- Password hashing before storing user credentials.
- JWT-based authentication.
- Protected backend routes.
- Role-based authorization.
- Environment variables for sensitive configuration.
- Server-side validation of application operations.

---

## 10. Testing and Verification

The application should be tested across frontend, backend, and integration workflows.

Important test scenarios include:

- User registration and login.
- Invalid credential handling.
- Protected route access.
- Role-based dashboard access.
- Food donation creation and retrieval.
- Donation search and filtering.
- Reservation creation and status updates.
- Pickup date and time validation.
- Responsive behavior across screen sizes.

Run the linting, build, and test commands configured in the respective `package.json` files.

---

## 11. Code0-Assisted Development

Code0 was used as an AI-assisted development tool during the FoodBridge development and improvement process.

The workflow involved reviewing the existing codebase, investigating application behavior, preparing implementation plans, examining proposed changes, and verifying development outcomes.

The following activities describe the areas of work involving Code0.

### Activity 1: Project Analysis

**Objective:** Understand the existing project structure and identify relevant frontend and backend components.

**Code0 contribution:** Assisted with reviewing the project structure and examining the existing implementation.

**Independent verification:** Reviewed relevant source files and checked the existing application behavior.

**Outcome:** Established the areas requiring attention before making changes.

### Activity 2: Authentication and Authorization Debugging

**Objective:** Investigate authentication and authorization issues affecting application workflows.

**Code0 contribution:** Assisted with examining authentication requests, backend middleware, and related implementation paths.

**Independent verification:** Reviewed authentication logic and tested relevant flows without exposing credentials or secret values.

**Outcome:** Identified areas requiring further investigation and validation.

### Activity 3: Frontend UI Review and Planning

**Objective:** Improve the usability and consistency of the FoodBridge interface.

**Code0 contribution:** Assisted with inspecting the existing frontend and preparing a structured UI improvement plan.

**Independent verification:** Reviewed the proposed changes against existing React routes, API integrations, authentication behavior, and responsive requirements.

**Outcome:** Established a controlled implementation plan while preserving existing application functionality.

### Activity 4: NGO Dashboard Sidebar Restoration

**Objective:** Restore the earlier NGO dashboard sidebar layout while preserving existing functionality.

**Code0 contribution:** Assisted with investigating the existing layout and preparing a focused restoration plan.

**Independent verification:** Reviewed the proposed scope against donation management, reservations, authentication, date and time handling, and responsive behavior.

**Outcome:** Defined a focused restoration approach without unnecessary changes to unrelated components.

### Activity 5: Documentation and Project Review

**Objective:** Prepare the project for technical review and handover.

**Code0 contribution:** Assisted with organizing technical documentation and identifying the information needed for the project README.

**Independent verification:** Reviewed documented features, setup instructions, project structure, and development activities against the repository.

**Outcome:** Prepared structured project documentation for technical evaluation.

Note: Update these activities to reflect the work actually completed with Code0. Distinguish between proposed plans, implemented changes, and independently verified results.

---

## 12. Challenges and Learnings

Working on FoodBridge provided practical experience in:

- Frontend and backend integration.
- REST API development and communication.
- Authentication and role-based authorization.
- MongoDB data management.
- Donation and reservation workflows.
- Date and time validation.
- Responsive dashboard development.
- Debugging and testing application behavior.
- Technical documentation.
- AI-assisted software development and independent code verification.

---

## 13. Future Enhancements

Potential improvements include:

- Real-time donation and reservation notifications.
- Email notifications for reservation updates.
- Food donation expiry reminders.
- Advanced donation search and filtering.
- Analytics for food donations and waste reduction.
- Location-based donation discovery.
- Production deployment and monitoring.

---

## 14. Conclusion

FoodBridge demonstrates how a full-stack web application can support coordination between food donors and organizations.

By providing donation management, reservation workflows, authentication, and dedicated dashboards, the platform aims to make surplus food distribution more organized and accessible.

The project also provides practical experience in full-stack development, debugging, application testing, technical documentation, and AI-assisted development.

---

## 15. Project Information

**Project Name:** FoodBridge

**Description:** Smart Food Donation and Management Platform

**Repository:** [GitHub - FoodBridge](https://github.com/ameenabegum1/Foodbridgee)

**Development Environment:** Visual Studio Code

**AI-Assisted Development Tool:** Code0

---

# 16. Screenshots and Development Evidence

This section presents selected screenshots of the FoodBridge application and evidence of Code0-assisted development.

## A. FoodBridge Application

### 1. Application Interface

![FoodBridge Application Homepage](assets/foodbridge-homepage.webp)

### 2. Login Page

![FoodBridge Login Page](assets/login.webp)

### 3. Registration Page

![FoodBridge Registration Page](assets/registration.webp)

### 4. NGO Dashboard

![FoodBridge NGO Dashboard](assets/ngo-dashboard.webp)

### 5. Restaurant Dashboard

![FoodBridge Restaurant Dashboard](assets/restaurant-dashboard.webp)

---

## B. Development and Debugging Evidence

### 6. Browser Network and Console

![Browser Network and Console](assets/browser-network-console.webp)

### 7. Code0 Project Analysis and Development Review

![Code0 Development Review](assets/code0-development-review.webp)

---

**FoodBridge – Connecting Surplus Food with Communities in Need.**
