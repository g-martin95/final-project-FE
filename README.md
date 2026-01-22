# Frontend Final Project – Card Store

This project is a frontend web application developed as a university final project.
It simulates a small card store focused on collectible card game singles, with product browsing, cart management and basic admin features.

## Overview

The application allows users to:
- Browse a catalog of cards
- Filter products by category, set, rarity, color and availability
- View detailed information for each product
- Add items to a cart with stock control
- Log in as a user or admin

Admin users can:
- Add new products
- Edit existing products
- Delete products
- Manage product data while preserving stock consistency

## Technologies Used

- React
- Redux
- React Router
- Tailwind CSS
- JSON Server (mock backend)
- React Hot Toast

## Project Structure

- src/components/page – Application pages
- src/components/layout – Shared layout components (Navbar, Footer)
- src/redux – Redux store, reducers and actions
- db.json – Mock database used by JSON Server

## Running the Project

Install dependencies:

npm install

Start the frontend:

npm run dev

Start the mock backend:

npm run server

Frontend runs on http://localhost:5173  
Backend runs on http://localhost:3001

## Notes

- This project is for educational purposes only
- Authentication and authorization are simplified
- Product data and users are stored locally in db.json

## Author

Developed by Gianpiero Martinez as part of a university coursework project.
