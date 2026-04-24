# SmartOps

SmartOps is a role-based task management dashboard built to help teams manage daily work in a clean and organized way. It includes task assignment, progress tracking, user management, activity logs, and role-based access for Admins, Managers, and Users.

**Note:** For assignment/demo purposes, role selection is available during registration so all features can be reviewed easily. In a production version, every new account would be created as a default `user`, and only admins would be allowed to promote users to higher roles.

---

# Live Demo

https://team-flow-smart-ops.vercel.app/

# GitHub Repository

https://github.com/RajeevJaryal/TeamFlow-SmartOPS

---

# Features

* Firebase Authentication (Login / Register)
* Role-based access control
* Admin, Manager, and User dashboards
* Create, edit, delete, and update tasks
* Assign tasks to team members
* Task status and priority management
* Global search for tasks and users
* User profile insights (assigned, completed, created tasks)
* Activity logs / audit trail
* Protected routes
* Fully responsive for mobile, tablet, and desktop
* Mobile drawer navigation with burger menu
* Responsive UI

---

# Tech Stack

* React.js
* Vite
* Redux Toolkit
* React Router DOM
* Firebase Authentication
* Cloud Firestore
* Tailwind CSS
* Lucide React
* React Hot Toast

---

# Firestore Database Structure

The project uses three main collections:

## users

Stores account and permission details.

Fields:

* uid
* name
* email
* role
* isActive
* createdAt

## tasks

Stores task records.

Fields:

* title
* description
* status
* priority
* assignedTo
* assignedToName
* dueDate
* tags
* createdBy
* createdAt

## activity_logs

Stores important actions for tracking.

Fields:

* action
* actorId
* actorName
* entityId
* entityType
* description
* timestamp

---

# How to Run Locally

## 1. Clone the repository

```bash
git clone your-repo-link
cd smartops
```

## 2. Install all dependencies

```bash
npm install
npm install react-router-dom
npm install @reduxjs/toolkit react-redux
npm install firebase
npm install react-hot-toast
npm install lucide-react
npm install -D tailwindcss@3 postcss autoprefixer
```

## 3. Create Tailwind config

```bash
npx tailwindcss init -p
```

## 4. Create `.env` file

Add your Firebase config:

```env
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## 5. Start the app

```bash
npm run dev
```

---

# Project Structure

```text
src/
 ├── components/
 ├── pages/
 ├── firebase/
 ├── store/
 ├── hooks/
 ├── utils/
```

* **components/** → Reusable UI components
* **pages/** → Main screens
* **firebase/** → Auth and Firestore logic
* **store/** → Redux state management
* **hooks/** → Custom hooks
* **utils/** → Helper functions

---

# Key Engineering Decisions

## Why Firebase?

Firebase was chosen to save development time and focus on product features. It provides authentication and a scalable cloud database without building a separate backend.

## Why Redux Toolkit?

The app has shared state across multiple pages (auth, users, tasks, logs). Redux Toolkit keeps that state organized and predictable.

## Why Role-Based Access?

Different users need different permissions. Admins manage users, managers track teams, and users focus on their assigned tasks.

---

# Trade-offs

* Firebase is fast to build with, but creates dependency on Firebase services.
* Some filtering is handled on the client side for simplicity.
* The current structure is optimized for clarity and speed rather than enterprise complexity.

---

# Scaling Strategy (10,000+ Users)

If usage grows significantly, the first challenges would be:

* Too many Firestore reads
* Large task lists loading at once
* Slower client-side filtering
* Bigger activity logs

## Improvements for Scale

* Add pagination
* Query only required data
* Add Firestore indexes
* Use Cloud Functions for server-side logic
* Cache dashboard summaries
* Improve security rules
* Add monitoring and analytics

---

# If I Had 2 More Days

I would improve:

* Notifications for task updates
* File attachments
* Better analytics dashboard
* More mobile polish
* Unit tests
* Loading skeletons
* Better empty states
* Keyboard shortcuts
* Smoother animations

---

# API Note

This project uses Firebase SDK directly instead of custom REST APIs.

Main operations include:

* Register
* Login
* Load users
* Create task
* Update task
* Delete task
* Change user role
* Toggle active status
* Create activity log
* Load activity logs

---

# Final Note

This project was built with the mindset of creating something practical and scalable, not just completing an assignment. The focus was clean structure, useful features, and decisions that make sense in a real product.

— Rajeev Kumar
