namespace CounterDeskPro.Api
{
    // One item on the restaurant menu. Example: Chai, price 20.
    public class MenuItem
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public double Price { get; set; }
        public string Category { get; set; }
    }

    // One line in a bill. Example: 2 Chai = 40 rupees.
    public class OrderItem
    {
        public string Name { get; set; }
        public double Price { get; set; }
        public int Qty { get; set; }
    }

    // One full bill for one customer and table.
    public class Order
    {
        public int Id { get; set; }
        public string CustomerName { get; set; }
        public string MobileNumber { get; set; }
        public int TableNo { get; set; }
        public List<OrderItem> Items { get; set; }
        public double SubTotal { get; set; }
        public double Gst { get; set; }
        public double GrandTotal { get; set; }
    }
}
