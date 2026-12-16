# CounterDesk Pro — Restaurant Counter Billing Software

A full stack restaurant counter billing application. The counter person
enters the customer name, mobile number and table number, selects menu
items, and the bill is calculated automatically with GST. A sales
dashboard and bill history complete the counter workflow.

![CounterDesk Pro](Project_Image.png)

## Features

- Customer entry — name, mobile number and table number
- Menu grid with categories and prices; click to add items to the bill
- Quantity + / − controls with automatic Sub Total, 5% GST and Total
- Generate Bill — saves the order through the .NET API and shows the bill number
- Sales Report — today's bills, today's sale and best selling item
- Bill History — last 10 bills, with a View All History button for the full list
- Full-width desktop layout and a clean mobile view
- Works with demo data if the backend is off

## Tech Stack

- **Frontend:** React (Vite)
- **Backend:** ASP.NET Core Web API (C# / .NET)
- **Database design:** SQL Server tables and queries (`database/database.sql`)
- **Reporting:** Power BI guide with DAX measures (`powerbi/PowerBI_Guide.md`)

## Architecture

```
React Counter Screen  --->  ASP.NET Core API (C# / .NET)  --->  SQL Server
   (entry + menu + bill)        (bill calculation)              (tables)
```

The backend recalculates the subtotal, GST and grand total itself, so
the saved bill is always correct.

## Project Structure

- `frontend/` — React app: customer entry, menu, bill panel, sales
  report and bill history.
- `backend/` — ASP.NET Core Web API in C#: menu, orders and sales
  report endpoints.
- `database/database.sql` — SQL Server tables (`MenuItems`, `Orders`,
  `OrderItems`) and report queries.
- `powerbi/PowerBI_Guide.md` — Power BI sales report steps and DAX.

## How to Run

**Backend (.NET API):**

```
cd backend
dotnet run
```

API runs at `http://localhost:5000`

**Frontend (React):**

```
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in the browser.

## API Endpoints

- `GET /api/menu` — full menu
- `GET /api/orders` — all saved bills
- `POST /api/orders` — save a new bill
- `GET /api/orders/report` — total bills, total sale, best selling item
