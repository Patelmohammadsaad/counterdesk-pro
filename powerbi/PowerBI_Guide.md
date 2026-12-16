# Power BI Report Guide — Hotel Sales

The counter dashboard shows today's bills, today's sale and the
best-selling item. In Power BI Desktop, the same report is made
from the SQL tables.

## Steps in Power BI Desktop

1. Open Power BI Desktop.
2. Click **Get Data** → **SQL Server**.
3. Server: `localhost`, Database: `HotelDB`.
4. Select `Orders` and `OrderItems` tables and click **Load**.
5. Add the measures below, then add Card and Bar Chart visuals.

## DAX Measures

```DAX
Total Bills = COUNTROWS(Orders)

Total Sale = SUM(Orders[GrandTotal])

Average Bill = AVERAGE(Orders[GrandTotal])

Total Qty Sold = SUM(OrderItems[Qty])
```

## Visuals to Add

- **Card:** Total Bills
- **Card:** Total Sale
- **Card:** Average Bill
- **Bar Chart:** ItemName (axis) and Total Qty Sold (values)
  — this shows the best-selling item.

## Interview Line

"I prepared a Power BI style sales report: total bills, total sale
and a bar chart of the best-selling item. The counter dashboard
shows the same numbers live."
