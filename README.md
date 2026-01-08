# React Authentication Mini App (Refactored)

This is the **refactored version** of a React mini project implementing frontend authentication and user management, with improved component structure and hooks usage.

## Features
- Signup and login forms with controlled inputs  
- Client-side authentication using custom `useAuth` hook  
- Users management with `useUsers` hook:
  - View all users
  - Delete a user
  - Delete all users
- Protected dashboard route with `react-router-dom`
- Clean component architecture:
  - `auth` and `users` folders for separation of concerns
  - Container / Presentational pattern
  - Composition over prop-drilling
- State persistence using `localStorage`
- Logout functionality

## Tech Stack
- React 18
- React Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`)
- React Router DOM
- Bootstrap for styling
- `localStorage` for data persistence

## Project Structure
```
src/
 ├── App.jsx
 ├── main.jsx
 ├── components/
 │    ├── auth/
 │    │    ├── LoginForm.jsx
 │    │    └── SignUpForm.jsx
 │    └── users/
 │         ├── DashboardView.jsx
 │         ├── UserItem.jsx
 │         └── UserList.jsx
 ├── hooks/
 │    ├── useAuth.js
 │    └── useUsers.js
 ├── pages/
 │    ├── DashboardPage.jsx
 │    ├── LoginPage.jsx
 │    └── SignupPage.jsx
 └── assets/
```

## Installation & Running the Project

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/Register-Form.git
   cd Register-Form
   ```
2. **Checkout the refactor branch:**
   ```bash
   git fetch
   git checkout refactor
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Start the development server:**
   ```bash
   npm run dev
   ```
5. **Open the app in your browser:**
   ```bash
   npm run dev
   ```

## Usage

- Navigate to `/signup` to create a new user
- Login at `/login` using your credentials
- Visit `/dashboard` to view the list of users
- Delete individual users or all users
- Logout to return to login page

## Notes

- Frontend-only project; no backend server is used
- All data is stored in `localStorage`
- Designed for learning purposes (not production ready)

## Author

Mohammad JAME
