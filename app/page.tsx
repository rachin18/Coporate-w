"use client";

import React, { useState } from 'react';

interface MenuItem { id: number; name: string; price: number; cal: number; }
interface CartItem extends MenuItem { qty: number; }
interface Order { id: string; items: CartItem[]; total: number; status: string; }

const MENU: MenuItem[] = [
  { id: 1, name: "Baja Crisp Chicken Bowl", price: 11.50, cal: 540 },
  { id: 2, name: "Smoked Turkey & Avocado Club", price: 9.25, cal: 480 },
  { id: 3, name: "Cold Brew Oat Latte", price: 4.75, cal: 120 },
  { id: 4, name: "Warm Sea Salt Brownie", price: 3.50, cal: 310 }
];

export default function Cafeteria() {
  const [balance, setBalance] = useState<number>(45.00);
  const [cart, setCart] = useState<{ [key: number]: CartItem }>({});
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [reloadAmount, setReloadAmount] = useState<string>('');

  const handleReload = () => {
    setError(null);
    const amount = parseFloat(reloadAmount);
    if (isNaN(amount) || amount <= 0) {
      setError("Enter a valid amount.");
      return;
    }
    setBalance(prev => prev + amount);
    setReloadAmount('');
  };

  const addToCart = (item: MenuItem) => {
    setCart(p => ({ ...p, [item.id]: { ...item, qty: (p[item.id]?.qty || 0) + 1 } }));
  };

  const removeFromCart = (id: number) => {
    setCart(p => {
      const copy = { ...p };
      if (!copy[id]) return p;
      copy[id].qty--;
      if (copy[id].qty <= 0) delete copy[id];
      return copy;
    });
  };

  const checkout = () => {
    setError(null);
    const total = Object.values(cart).reduce((s, i) => s + (i.price * i.qty), 0);
    if (balance < total) {
      setError("Insufficient badge funds!");
      return;
    }
    setBalance(prev => prev - total);
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = { id: orderId, items: Object.values(cart), total, status: "Received 📥" };
    setOrders(prev => [newOrder, ...prev]);
    setCart({});

    setTimeout(() => {
      setOrders(curr => curr.map(o => o.id === orderId ? { ...o, status: "Preparing 👨‍🍳" } : o));
    }, 4000);
  };

  const getCartTotal = () => Object.values(cart).reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div style={{ maxWidth: '450px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ background: '#0f172a', color: '#fff', padding: '20px', borderRadius: '16px', display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '16px' }}>Marcus Vance</h2>
          <span style={{ fontSize: '12px', color: '#94a3b8' }}>EMP-9941</span>
        </div>
        <div style={{ background: 'rgba(16,185,129,0.2)', padding: '8px 12px', borderRadius: '20px', color: '#10b981', fontWeight: 'bold' }}>
          💳 ${balance.toFixed(2)}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="number" 
          placeholder="Amount..." 
          value={reloadAmount} 
          onChange={e => setReloadAmount(e.target.value)}
          style={{ flexGrow: 1, padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
        />
        <button onClick={handleReload} style={{ padding: '10px 16px', background: '#0f172a', color: '#fff', borderRadius: '8px', border: 'none', fontWeight: 'bold' }}>Reload</button>
      </div>

      {error && <div style={{ color: '#ef4444', background: '#fee2e2', padding: '10px', borderRadius: '8px', textAlign: 'center', marginBottom: '15px', fontSize: '14px' }}>⚠️ {error}</div>}

      {orders.length > 0 && (
        <div style={{ background: '#fff', padding: '15px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
          <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 'bold', tracking: '1px' }}>KITCHEN STATUS</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px' }}>
            <span style={{ fontWeight: 'bold' }}>{orders[0].id}</span>
            <span style={{ background: '#334155', color: '#fff', padding: '2px 8px', borderRadius: '6px', fontSize: '12px' }}>{orders[0].status}</span>
          </div>
        </div>
      )}

      <h3>Today's Selections</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {MENU.map(item => (
          <div key={item.id} style={{ background: '#fff', padding: '15px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #e2e8f0' }}>
            <div>
              <h4 style={{ margin: 0, fontSize: '14px' }}>{item.name}</h4>
              <span style={{ fontSize: '12px', color: '#64748b' }}>${item.price.toFixed(2)}</span>
            </div>
            {cart[item.id] ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => removeFromCart(item.id)} style={{ padding: '5px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>-</button>
                <span>{cart[item.id].qty}</span>
                <button onClick={() => addToCart(item)} style={{ padding: '5px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>+</button>
              </div>
            ) : (
              <button onClick={() => addToCart(item)} style={{ background: '#0f172a', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: 'bold', fontSize: '12px' }}>Add</button>
            )}
          </div>
        ))}
      </div>

      {getCartTotal() > 0 && (
        <div style={{ marginTop: '20px', background: '#fff', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <span style={{ fontWeight: 'bold' }}>Total Due:</span>
            <span style={{ fontWeight: 'black', fontSize: '18px' }}>${getCartTotal().toFixed(2)}</span>
          </div>
          <button onClick={checkout} style={{ w: '100%', width: '100%', padding: '14px', background: '#10b981', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', fontSize: '14px' }}>Deduct Badge Funds</button>
        </div>
      )}
    </div>
  );
}
