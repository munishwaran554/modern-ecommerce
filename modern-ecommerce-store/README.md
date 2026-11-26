# NovaMart — Modern E-commerce Demo

A responsive Amazon-inspired shopping storefront built with React and Vite. It demonstrates product browsing, search, category filters, sorting, a shopping cart, quantity controls, wishlist hearts, and a demo checkout.

## Requirements
- Node.js (LTS recommended)
- Visual Studio Code

## Run in VS Code
1. Download and extract `modern-ecommerce-store.zip`.
2. Open VS Code.
3. Select **File → Open Folder** and choose the extracted `modern-ecommerce-store` folder.
4. Open **Terminal → New Terminal**.
5. Confirm the terminal is inside the project folder. It should contain `package.json`.
6. Run:

   ```bash
   npm install
   npm run dev
   ```

7. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Features
- Responsive modern storefront
- Product cards with images, ratings, discounts and prices in INR
- Search products by name
- Filter by category
- Sort by featured, price, and rating
- Add products to cart
- Increase/decrease quantities and remove products
- Cart count and subtotal / delivery calculation
- Cart contents persist in browser local storage
- Wishlist heart toggle
- Demo checkout confirmation
- Newsletter form demo

## Important notes
- This is a front-end learning project. Checkout is simulated; it does not collect payments, create real orders, or connect to a delivery service.
- Product images and Google Fonts are loaded from the internet, so those visual assets require an internet connection.
- To add real user accounts, inventory, order management, and secure payments, connect a backend/database and a payment provider. Never store card details directly in this frontend.

## Common npm issue: `ENOENT` / `package.json` not found
This means the terminal is not in the project folder. Run `dir` on Windows and make sure `package.json` appears in the list. If it does not, use `cd` to enter the extracted `modern-ecommerce-store` folder, then run `npm install`.
