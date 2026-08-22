# Product Management Admin Panel

A full-stack, secure, and responsive product management system built with the MERN stack. This application allows authorized administrators to manage product catalogs, complete with rich text descriptions and an interactive image gallery.

## Technical Stack

### Backend
*   **Environment:** Node.js, Express.js
*   **Database:** MongoDB with Mongoose ODM
*   **Authentication:** JSON Web Tokens (JWT) & bcryptjs
*   **Validation:** Joi schema validation
*   **Security:** Helmet.js, CORS

### Frontend
*   **Framework:** React.js (via Vite)
*   **Styling:** Tailwind CSS
*   **Routing:** React Router v7 (with Nested Layouts)
*   **HTTP Client:** Axios (with custom interceptors for Auth)
*   **Rich Text Editor:** React-Quill (React 19 compatible)
*   **Notifications:** React Hot Toast

## Key Features Implemented

1.  **Secure Authentication Flow:** 
    *   Encrypted passwords stored in MongoDB.
    *   JWT-based session management.
    *   Protected API endpoints and Frontend Routes (Global Auth State).
2.  **Comprehensive CRUD Operations:** 
    *   Create, Read, Update, and Delete products seamlessly.
3.  **Data Integrity & Validation:** 
    *   Strict backend validation using Joi for all inputs (Meta title, URLs, Prices).
    *   Custom validation logic ensuring `discountedPrice < regularPrice`.
4.  **Rich Text Integration:** 
    *   Integrated React-Quill for complex product descriptions (bold, italics, lists, links) resolving Vite/React 19 compatibility issues.
5.  **Interactive Image Slider:** 
    *   Custom-built React component allowing users to dynamically switch the main product view via gallery thumbnails.
    *   Failsafe logic for broken or missing image URLs.
6.  **Production-Grade Architecture:** 
    *   Clear separation of concerns (MVC backend, component-based frontend).
    *   Centralized Axios configuration for token management.
    *   Reusable UI components (`MainLayout`, `Navbar`, `Loader`).

## ⚙️ Installation & Setup Guide

### Prerequisites
*   Node.js (v18+)
*   MongoDB running locally or via MongoDB Atlas

### 1. Clone & Install Dependencies

```bash
# Clone the repository
git clone <your-repository-url>
cd ecom-admin-panel

# Install Backend Dependencies
cd backend
npm install

# Install Frontend Dependencies
cd ../frontend
npm install