# Weekly Progress Report

## Overview
This report summarizes what I learned and worked on during the past week.

## What I Learned
- React child-to-parent communication using callback props
- React lifecycle and side effects with `useEffect`
- Understanding Memoization concepts (`useCallback`, `useMemo`)
- `react-router-dom`: routing, protected routes, and redirects
- Persisting state with `localStorage`
- Basic Git/GitHub usage and creating my first repository

## Challenges
- Faced challenges implementing authentication and validation in a React application.

## Technical Decisions and Reasons
- Due to the absence of a backend server for user management, I decided to store users created via the signup form in `localStorage` to persist data across sessions.
- Although React Context could have been used for managing authentication state, I chose to pass props directly and use callback props to lift state up from child to parent, as the component hierarchy was shallow and prop drilling was not a significant issue.