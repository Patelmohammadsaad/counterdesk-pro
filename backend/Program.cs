// CounterDesk Pro API
// Backend built with ASP.NET Core (.NET) and C#.
// React counter screen calls these API endpoints.

using CounterDeskPro.Api;

var builder = WebApplication.CreateBuilder(args);

// CORS allows the React app (different port) to call this API.
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});

var app = builder.Build();
app.UseCors("AllowReact");

// Restaurant menu. In a real project this comes from SQL Server
// (see database/database.sql).
var menu = new List<MenuItem>
{
    new MenuItem { Id = 1, Name = "Chai", Price = 20, Category = "Drink" },
    new MenuItem { Id = 2, Name = "Coffee", Price = 40, Category = "Drink" },
    new MenuItem { Id = 3, Name = "Samosa", Price = 20, Category = "Snack" },
    new MenuItem { Id = 4, Name = "Sandwich", Price = 60, Category = "Snack" },
    new MenuItem { Id = 5, Name = "Veg Biryani", Price = 150, Category = "Main Course" },
    new MenuItem { Id = 6, Name = "Paneer Butter Masala", Price = 220, Category = "Main Course" },
    new MenuItem { Id = 7, Name = "Butter Roti", Price = 15, Category = "Main Course" },
    new MenuItem { Id = 8, Name = "Dal Fry", Price = 140, Category = "Main Course" },
    new MenuItem { Id = 9, Name = "Cold Drink", Price = 40, Category = "Drink" },
    new MenuItem { Id = 10, Name = "Gulab Jamun", Price = 50, Category = "Sweet" }
};

// Saved bills. Sample bills so the report and history show data from the start.
var orders = new List<Order>
{
    new Order
    {
        Id = 1, CustomerName = "Aarav Shah", MobileNumber = "", TableNo = 2,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Chai", Price = 20, Qty = 2 },
            new OrderItem { Name = "Samosa", Price = 20, Qty = 2 }
        },
        SubTotal = 80, Gst = 4.0, GrandTotal = 84
    },
    new Order
    {
        Id = 2, CustomerName = "Meera Patel", MobileNumber = "", TableNo = 5,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Veg Biryani", Price = 150, Qty = 1 },
            new OrderItem { Name = "Cold Drink", Price = 40, Qty = 1 }
        },
        SubTotal = 190, Gst = 9.5, GrandTotal = 199.5
    },
    new Order
    {
        Id = 3, CustomerName = "Walk-in Customer", MobileNumber = "", TableNo = 1,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Coffee", Price = 40, Qty = 1 },
            new OrderItem { Name = "Sandwich", Price = 60, Qty = 1 }
        },
        SubTotal = 100, Gst = 5.0, GrandTotal = 105
    },
    new Order
    {
        Id = 4, CustomerName = "Karan Desai", MobileNumber = "", TableNo = 4,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Paneer Butter Masala", Price = 220, Qty = 1 },
            new OrderItem { Name = "Butter Roti", Price = 15, Qty = 4 }
        },
        SubTotal = 280, Gst = 14.0, GrandTotal = 294
    },
    new Order
    {
        Id = 5, CustomerName = "Walk-in Customer", MobileNumber = "", TableNo = 6,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Chai", Price = 20, Qty = 4 }
        },
        SubTotal = 80, Gst = 4.0, GrandTotal = 84
    },
    new Order
    {
        Id = 6, CustomerName = "Sana Khan", MobileNumber = "", TableNo = 3,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Dal Fry", Price = 140, Qty = 1 },
            new OrderItem { Name = "Butter Roti", Price = 15, Qty = 2 }
        },
        SubTotal = 170, Gst = 8.5, GrandTotal = 178.5
    },
    new Order
    {
        Id = 7, CustomerName = "Walk-in Customer", MobileNumber = "", TableNo = 7,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Sandwich", Price = 60, Qty = 2 },
            new OrderItem { Name = "Cold Drink", Price = 40, Qty = 2 }
        },
        SubTotal = 200, Gst = 10.0, GrandTotal = 210
    },
    new Order
    {
        Id = 8, CustomerName = "Rohit Verma", MobileNumber = "", TableNo = 8,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Veg Biryani", Price = 150, Qty = 2 }
        },
        SubTotal = 300, Gst = 15.0, GrandTotal = 315
    },
    new Order
    {
        Id = 9, CustomerName = "Walk-in Customer", MobileNumber = "", TableNo = 2,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Samosa", Price = 20, Qty = 4 },
            new OrderItem { Name = "Chai", Price = 20, Qty = 2 }
        },
        SubTotal = 120, Gst = 6.0, GrandTotal = 126
    },
    new Order
    {
        Id = 10, CustomerName = "Priya Nair", MobileNumber = "", TableNo = 9,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Coffee", Price = 40, Qty = 2 },
            new OrderItem { Name = "Gulab Jamun", Price = 50, Qty = 2 }
        },
        SubTotal = 180, Gst = 9.0, GrandTotal = 189
    },
    new Order
    {
        Id = 11, CustomerName = "Walk-in Customer", MobileNumber = "", TableNo = 10,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Paneer Butter Masala", Price = 220, Qty = 1 },
            new OrderItem { Name = "Dal Fry", Price = 140, Qty = 1 },
            new OrderItem { Name = "Butter Roti", Price = 15, Qty = 4 }
        },
        SubTotal = 420, Gst = 21.0, GrandTotal = 441
    },
    new Order
    {
        Id = 12, CustomerName = "Nikhil Jain", MobileNumber = "", TableNo = 3,
        Items = new List<OrderItem>
        {
            new OrderItem { Name = "Chai", Price = 20, Qty = 2 },
            new OrderItem { Name = "Samosa", Price = 20, Qty = 2 },
            new OrderItem { Name = "Veg Biryani", Price = 150, Qty = 1 }
        },
        SubTotal = 230, Gst = 11.5, GrandTotal = 241.5
    }
};

// GET the full menu for the counter screen
app.MapGet("/api/menu", () => menu);

// GET all saved bills
app.MapGet("/api/orders", () => orders);

// POST: save a new bill from the counter.
// The backend calculates the total itself, so the bill is always correct.
app.MapPost("/api/orders", (Order order) =>
{
    if (order.Items == null || order.Items.Count == 0)
    {
        return Results.BadRequest("Order is empty. Please add items first.");
    }

    if (string.IsNullOrWhiteSpace(order.CustomerName))
    {
        order.CustomerName = "Walk-in Customer";
    }

    order.Id = orders.Count == 0 ? 1 : orders.Max(o => o.Id) + 1;
    order.SubTotal = order.Items.Sum(i => i.Price * i.Qty);
    order.Gst = Math.Round(order.SubTotal * 0.05, 2);   // 5% GST
    order.GrandTotal = order.SubTotal + order.Gst;

    orders.Add(order);
    return Results.Created("/api/orders/" + order.Id, order);
});

// GET sales report for the dashboard (Power BI style report)
app.MapGet("/api/orders/report", () =>
{
    var allItems = orders.SelectMany(o => o.Items);
    var bestItem = allItems
        .GroupBy(i => i.Name)
        .Select(g => new { Name = g.Key, TotalQty = g.Sum(i => i.Qty) })
        .OrderByDescending(x => x.TotalQty)
        .FirstOrDefault();

    var report = new
    {
        TotalBills = orders.Count,
        TotalSale = orders.Sum(o => o.GrandTotal),
        BestSellingItem = bestItem
    };
    return Results.Ok(report);
});

app.Run();
