-- CounterDesk Pro: SQL database design
-- In a real project, the C# API connects to these SQL Server tables.

-- Menu table: restaurant items and prices
CREATE TABLE MenuItems (
    Id INT PRIMARY KEY,
    Name VARCHAR(100),
    Price DECIMAL(10, 2),
    Category VARCHAR(50)
);

-- Orders table: one row for each bill
CREATE TABLE Orders (
    Id INT PRIMARY KEY,
    CustomerName VARCHAR(100),
    MobileNumber VARCHAR(15),
    TableNo INT,
    SubTotal DECIMAL(10, 2),
    Gst DECIMAL(10, 2),
    GrandTotal DECIMAL(10, 2)
);

-- OrderItems table: items in each bill
CREATE TABLE OrderItems (
    Id INT PRIMARY KEY,
    OrderId INT,
    ItemName VARCHAR(100),
    Price DECIMAL(10, 2),
    Qty INT
);

-- Add menu items
INSERT INTO MenuItems (Id, Name, Price, Category) VALUES (1, 'Chai', 20, 'Drink');
INSERT INTO MenuItems (Id, Name, Price, Category) VALUES (2, 'Coffee', 40, 'Drink');
INSERT INTO MenuItems (Id, Name, Price, Category) VALUES (3, 'Samosa', 20, 'Snack');
INSERT INTO MenuItems (Id, Name, Price, Category) VALUES (5, 'Veg Biryani', 150, 'Main Course');
INSERT INTO MenuItems (Id, Name, Price, Category) VALUES (6, 'Paneer Butter Masala', 220, 'Main Course');

-- View the full menu
SELECT * FROM MenuItems;

-- Create one bill (Table 2: 2 Chai + 2 Samosa = 80, GST 4, Total 84)
INSERT INTO Orders (Id, CustomerName, MobileNumber, TableNo, SubTotal, Gst, GrandTotal) VALUES (1, 'Ramesh Patel', '9876543210', 2, 80, 4, 84);
INSERT INTO OrderItems (Id, OrderId, ItemName, Price, Qty) VALUES (1, 1, 'Chai', 20, 2);
INSERT INTO OrderItems (Id, OrderId, ItemName, Price, Qty) VALUES (2, 1, 'Samosa', 20, 2);

-- View all bills
SELECT * FROM Orders;

-- Report: total bills and total sale
SELECT COUNT(*) AS TotalBills, SUM(GrandTotal) AS TotalSale FROM Orders;

-- Report: best selling item
SELECT ItemName, SUM(Qty) AS TotalQty
FROM OrderItems
GROUP BY ItemName
ORDER BY TotalQty DESC;
