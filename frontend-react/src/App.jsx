import { useEffect, useState } from 'react';

export default function App() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8001/api/users').then(r => r.json()).then(setUsers).catch(console.error);
    fetch('http://localhost:8002/api/products').then(r => r.json()).then(setProducts).catch(console.error);
    fetch('http://localhost:8003/api/orders').then(r => r.json()).then(setOrders).catch(console.error);
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>Microservice Dashboard (React 18)</h2>

      <h3>1. Users (Laravel 13 + MySQL 8)</h3>
      <table border="1" cellPadding="8">
        <thead><tr><th>ID</th><th>Name</th><th>Password</th></tr></thead>
        <tbody>{users.map(u => <tr key={u.id}><td>{u.id}</td><td>{u.name}</td><td>{u.password}</td></tr>)}</tbody>
      </table>

      <h3>2. Products (Node.js 26 + SQLite)</h3>
      <table border="1" cellPadding="8">
        <thead><tr><th>ID</th><th>Name</th><th>Price</th></tr></thead>
        <tbody>{products.map(p => <tr key={p.id}><td>{p.id}</td><td>{p.name}</td><td>{p.price}</td></tr>)}</tbody>
      </table>

      <h3>3. Orders (ASP.NET Core 8 + SQL Server 2022)</h3>
      <table border="1" cellPadding="8">
        <thead><tr><th>ID</th><th>User ID</th><th>Product ID</th><th>Quantity</th></tr></thead>
        <tbody>{orders.map(o => <tr key={o.id}><td>{o.id}</td><td>{o.user_id}</td><td>{o.product_id}</td><td>{o.quantity}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
