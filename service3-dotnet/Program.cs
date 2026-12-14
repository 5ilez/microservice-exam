using Microsoft.Data.SqlClient;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors();
var app = builder.Build();
app.UseCors(p => p.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());

string connStr = builder.Configuration.GetConnectionString("DefaultConnection")!;
string masterConnStr = connStr.Replace("Database=OrderDb;", "Database=master;");

void InitDb() {
    try {
        using var masterConn = new SqlConnection(masterConnStr);
        masterConn.Open();
        new SqlCommand("IF DB_ID('OrderDb') IS NULL CREATE DATABASE OrderDb;", masterConn).ExecuteNonQuery();

        using var conn = new SqlConnection(connStr);
        conn.Open();
        string sql = @"
            IF OBJECT_ID('orders', 'U') IS NULL BEGIN
                CREATE TABLE orders (id INT IDENTITY(1,1) PRIMARY KEY, user_id INT, product_id INT, quantity INT);
                INSERT INTO orders (user_id, product_id, quantity) VALUES (1, 1, 2), (2, 2, 5);
            END";
        new SqlCommand(sql, conn).ExecuteNonQuery();
    } catch (Exception ex) {
        Console.WriteLine("DB chua san sang: " + ex.Message);
    }
}

app.MapGet("/api/orders", () => {
    InitDb();
    var list = new List<object>();
    using var conn = new SqlConnection(connStr);
    conn.Open();
    using var cmd = new SqlCommand("SELECT id, user_id, product_id, quantity FROM orders", conn);
    using var reader = cmd.ExecuteReader();
    while (reader.Read()) {
        list.Add(new {
            id = reader.GetInt32(0),
            user_id = reader.GetInt32(1),
            product_id = reader.GetInt32(2),
            quantity = reader.GetInt32(3)
        });
    }
    return Results.Ok(list);
});

app.Run();
