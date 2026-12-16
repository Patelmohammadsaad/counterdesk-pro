// CounterDesk Pro - Restaurant Counter Billing Software
// Customer entry (name, mobile, table), menu, automatic bill, sales report.
// Frontend: React. Backend: ASP.NET Core API (C# / .NET).
// If the backend is off, demo data is used so the demo still works.

import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api";

const sampleMenu = [
  { id: 1, name: "Chai", price: 20, category: "Drink" },
  { id: 2, name: "Coffee", price: 40, category: "Drink" },
  { id: 3, name: "Samosa", price: 20, category: "Snack" },
  { id: 4, name: "Sandwich", price: 60, category: "Snack" },
  { id: 5, name: "Veg Biryani", price: 150, category: "Main Course" },
  { id: 6, name: "Paneer Butter Masala", price: 220, category: "Main Course" },
  { id: 7, name: "Butter Roti", price: 15, category: "Main Course" },
  { id: 8, name: "Dal Fry", price: 140, category: "Main Course" },
  { id: 9, name: "Cold Drink", price: 40, category: "Drink" },
  { id: 10, name: "Gulab Jamun", price: 50, category: "Sweet" }
];

const sampleBills = [
  { id: 1, customerName: "Aarav Shah", tableNo: 2, grandTotal: 84, items: [{ name: "Chai", qty: 2 }, { name: "Samosa", qty: 2 }] },
  { id: 2, customerName: "Meera Patel", tableNo: 5, grandTotal: 199.5, items: [{ name: "Veg Biryani", qty: 1 }, { name: "Cold Drink", qty: 1 }] },
  { id: 3, customerName: "Walk-in Customer", tableNo: 1, grandTotal: 105, items: [{ name: "Coffee", qty: 1 }, { name: "Sandwich", qty: 1 }] },
  { id: 4, customerName: "Karan Desai", tableNo: 4, grandTotal: 294, items: [{ name: "Paneer Butter Masala", qty: 1 }, { name: "Butter Roti", qty: 4 }] },
  { id: 5, customerName: "Walk-in Customer", tableNo: 6, grandTotal: 84, items: [{ name: "Chai", qty: 4 }] },
  { id: 6, customerName: "Sana Khan", tableNo: 3, grandTotal: 178.5, items: [{ name: "Dal Fry", qty: 1 }, { name: "Butter Roti", qty: 2 }] },
  { id: 7, customerName: "Walk-in Customer", tableNo: 7, grandTotal: 210, items: [{ name: "Sandwich", qty: 2 }, { name: "Cold Drink", qty: 2 }] },
  { id: 8, customerName: "Rohit Verma", tableNo: 8, grandTotal: 315, items: [{ name: "Veg Biryani", qty: 2 }] },
  { id: 9, customerName: "Walk-in Customer", tableNo: 2, grandTotal: 126, items: [{ name: "Samosa", qty: 4 }, { name: "Chai", qty: 2 }] },
  { id: 10, customerName: "Priya Nair", tableNo: 9, grandTotal: 189, items: [{ name: "Coffee", qty: 2 }, { name: "Gulab Jamun", qty: 2 }] },
  { id: 11, customerName: "Walk-in Customer", tableNo: 10, grandTotal: 441, items: [{ name: "Paneer Butter Masala", qty: 1 }, { name: "Dal Fry", qty: 1 }, { name: "Butter Roti", qty: 4 }] },
  { id: 12, customerName: "Nikhil Jain", tableNo: 3, grandTotal: 241.5, items: [{ name: "Chai", qty: 2 }, { name: "Samosa", qty: 2 }, { name: "Veg Biryani", qty: 1 }] }
];

function App() {
  const [menu, setMenu] = useState(sampleMenu);
  const [cart, setCart] = useState([]);          // items in the current bill
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [tableNo, setTableNo] = useState(1);
  const [bills, setBills] = useState(sampleBills);
  const [lastBill, setLastBill] = useState(null);
  const [backendOn, setBackendOn] = useState(false);
  const [showAllHistory, setShowAllHistory] = useState(false);

  // Page opens: load menu and old bills from the .NET API.
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const menuResponse = await fetch(API_URL + "/menu");
      const orderResponse = await fetch(API_URL + "/orders");
      if (!menuResponse.ok || !orderResponse.ok) throw new Error("API error");
      setMenu(await menuResponse.json());
      setBills(await orderResponse.json());
      setBackendOn(true);
    } catch (error) {
      setBackendOn(false);   // demo data will be used
    }
  }

  // Click a menu item: add 1 qty to the bill.
  function addItem(item) {
    const found = cart.find((c) => c.id === item.id);
    if (found) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c)));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  }

  function changeQty(id, change) {
    setCart(
      cart
        .map((c) => (c.id === id ? { ...c, qty: c.qty + change } : c))
        .filter((c) => c.qty > 0)
    );
  }

  // Bill calculation: item total, then 5% GST, then grand total.
  const subTotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const gst = Math.round(subTotal * 0.05 * 100) / 100;
  const grandTotal = subTotal + gst;

  // Make the bill: save the order and clear the counter for the next customer.
  async function makeBill() {
    if (cart.length === 0) return;

    const order = {
      customerName: customerName.trim() || "Walk-in Customer",
      mobileNumber: mobileNumber.trim(),
      tableNo: Number(tableNo),
      items: cart.map((c) => ({ name: c.name, price: c.price, qty: c.qty })),
      subTotal: subTotal,
      gst: gst,
      grandTotal: grandTotal
    };

    let savedBill = { ...order, id: bills.length + 1 };
    try {
      const response = await fetch(API_URL + "/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
      });
      if (response.ok) savedBill = await response.json();
    } catch (error) {
      // Backend off: bill is saved in the page only.
    }

    setBills([...bills, savedBill]);
    setLastBill(savedBill);
    setCart([]);
    setCustomerName("");
    setMobileNumber("");
  }

  // Dashboard numbers (sales report).
  const totalBills = bills.length;
  const totalSale = bills.reduce((sum, b) => sum + b.grandTotal, 0);

  const itemQty = {};
  bills.forEach((bill) => {
    (bill.items || []).forEach((item) => {
      itemQty[item.name] = (itemQty[item.name] || 0) + item.qty;
    });
  });
  const bestItem = Object.entries(itemQty).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1>CounterDesk Pro</h1>
          <p className="subtitle">Restaurant Counter Billing Software</p>
        </div>
      </header>

      <section className="panel entry-panel">
        <h2>Customer Entry</h2>
        <div className="entry-grid">
          <label>
            Customer Name
            <input
              type="text"
              placeholder="Enter customer name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </label>
          <label>
            Mobile Number
            <input
              type="tel"
              placeholder="Enter mobile number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
          </label>
          <label>
            Table No.
            <input
              type="number"
              min="1"
              value={tableNo}
              onChange={(e) => setTableNo(e.target.value)}
            />
          </label>
        </div>
      </section>

      <div className="counter">
        <section className="panel menu-panel">
          <h2>Menu</h2>
          <div className="menu-grid">
            {menu.map((item) => (
              <button className="menu-item" key={item.id} onClick={() => addItem(item)}>
                <span className="menu-name">{item.name}</span>
                <span className="menu-cat">{item.category}</span>
                <span className="menu-price">₹{item.price}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="panel bill-panel">
          <div className="bill-head">
            <h2>Bill</h2>
            {lastBill && <span className="bill-no">Bill No. {lastBill.id}</span>}
          </div>
          <p className="bill-customer">
            Customer: {customerName.trim() || "Walk-in Customer"}
          </p>
          <p className="bill-meta">Table No. {tableNo}</p>

          {cart.length === 0 && <p className="empty">No items added yet. Select items from the menu.</p>}

          {cart.map((c) => (
            <div className="bill-row" key={c.id}>
              <span className="bill-name">{c.name}</span>
              <span className="qty-box">
                <button className="qty-btn" onClick={() => changeQty(c.id, -1)}>-</button>
                {c.qty}
                <button className="qty-btn" onClick={() => changeQty(c.id, 1)}>+</button>
              </span>
              <span className="bill-amount">₹{c.price * c.qty}</span>
            </div>
          ))}

          <div className="totals">
            <div><span>Sub Total</span><span>₹{subTotal}</span></div>
            <div><span>GST (5%)</span><span>₹{gst}</span></div>
            <div className="grand"><span>Total</span><span>₹{grandTotal}</span></div>
          </div>

          <button className="bill-btn" onClick={makeBill} disabled={cart.length === 0}>
            Generate Bill
          </button>

          {lastBill && (
            <div className="last-bill">
              Bill No. {lastBill.id} generated — {lastBill.customerName}, Table {lastBill.tableNo}, Total ₹{lastBill.grandTotal}
            </div>
          )}
        </section>
      </div>

      <h2 className="report-title">Sales Report</h2>
      <section className="cards">
        <div className="card card-green"><span>Today's Bills</span><strong>{totalBills}</strong></div>
        <div className="card card-orange"><span>Today's Sale</span><strong>₹{totalSale}</strong></div>
        <div className="card card-green"><span>Best Selling Item</span><strong>{bestItem ? bestItem[0] : "-"}</strong></div>
      </section>


      <h2 className="report-title">Bill History</h2>
      <section className="panel history-panel">
        {(showAllHistory ? [...bills].reverse() : [...bills].reverse().slice(0, 10)).map((bill) => (
          <div className="history-row" key={bill.id}>
            <span className="history-bill">Bill No. {bill.id}</span>
            <span className="history-customer">{bill.customerName || "Walk-in Customer"}</span>
            <span className="history-table">Table {bill.tableNo}</span>
            <span className="history-items">
              {(bill.items || []).map((item) => item.name + " x" + item.qty).join(", ")}
            </span>
            <span className="history-total">₹{bill.grandTotal}</span>
          </div>
        ))}
        {bills.length === 0 && <p className="empty">No bills yet.</p>}
        {bills.length > 10 && (
          <button className="history-btn" onClick={() => setShowAllHistory(!showAllHistory)}>
            {showAllHistory ? "Show Last 10" : "View All History"}
          </button>
        )}
      </section>

      <footer className="footer">
        Counter billing software for restaurants • C# • .NET • React • SQL • Power BI
        {backendOn ? " • Connected to .NET API" : " • Demo data (backend off)"}
      </footer>
    </div>
  );
}

export default App;
