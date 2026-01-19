# Sales Dashboard – Next.js

A simple sales dashboard built using **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Recharts**.  
This project demonstrates a basic dashboard layout following an atomic component structure and displays mock sales data using charts.

---

## 🚀 Features

- Dashboard page with sales visualization
- Bar chart showing yearly sales for:
  - 2022
  - 2023
  - 2024
- Reusable chart component
- Responsive UI using Tailwind CSS
- Built with Next.js App Router

---

## 🧱 Project Structure (Atomic Principle)

app/
├── page.tsx # Home page
├── dashboard/
│ └── page.tsx # Dashboard page
components/
└── charts/
└── SalesChart.tsx # Reusable chart component

- **SalesChart** acts as an atomic reusable component
- **Dashboard page** composes the UI using the chart component

---

## 📊 Sales Data

Sales data is **mocked** (Kaggle-style random values) for demonstration purposes:

- 2022 – 45,000
- 2023 – 62,000
- 2024 – 81,000

This satisfies the requirement to visualize yearly sales data.

---

## 🛠️ Tech Stack

- **Next.js 15**
- **TypeScript**
- **Tailwind CSS**
- **Recharts**
- **React**

---

## ▶️ How to Run the Project Locally

```bash
npm install
npm run dev

Then open:

http://localhost:3000/dashboard

🌱 Possible Enhancements

The following features can be added for future improvement:

Custom sales threshold filter input

API integration to fetch real sales data

Support for multiple chart types (line, pie, etc.)

👤 Author

Jahnavi Chinthanippula

📌 Notes

This project was created as part of a Frontend Internship Assessment and focuses on clarity, structure, and correct use of modern frontend tools.


---

## ✅ Step 3: Save the file
If using **nano**:
- Press `Ctrl + O` → Enter
- Press `Ctrl + X`

If using editor:
- Just **Save (Ctrl + S)**

---

## ✅ Step 4: Commit & Push

Run these commands in terminal:

```bash
git add README.md
git commit -m "Add project README"
git push origin main
