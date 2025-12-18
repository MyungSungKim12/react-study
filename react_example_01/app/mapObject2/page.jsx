'use client'

import { useState } from 'react';

export default function Home() {
  const [cart, setCart] = useState([{ id: 1, name: "사과", price: 1000, count: 1 }]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // 1. 등록 기능
  const cartAdd = () => {
    if (!name || !price) return;

    const newCartItem = {
      id: Date.now(),
      name: name,
      // parseInt를 사용하여 안전하게 숫자로 변환합니다.
      price: parseInt(price) || 0, 
      count: 1
    };

    setCart([...cart, newCartItem]);
    setName("");
    setPrice("");
  };

  // 2. 수량 조절 기능 (map 활용)
  const updateCount = (id, amount) => {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        const newCount = item.count + amount;
        // 수량이 1 미만이 되지 않게 방어
        return { ...item, count: newCount < 1 ? 1 : newCount };
      }
      return item;
    });
    setCart(updatedCart);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 쇼핑 카트</h2>
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input 
          placeholder="품목명" 
          onChange={(e) => setName(e.target.value)} 
          value={name} 
        />
        <input 
          placeholder="가격" 
          type="number" 
          onChange={(e) => setPrice(e.target.value)} 
          value={price} 
        />
        <button onClick={cartAdd}>등록</button>
      </div>

      <ul>
        {cart.map((list, index) => (
          <li key={list.id} style={{ marginBottom: "15px", listStyle: "none", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
            {index + 1}. <strong>{list.name}</strong> | 
            가격: {list.price.toLocaleString()}원 | 
            수량: {list.count}개
            
            <button onClick={() => updateCount(list.id, 1)} style={{ marginLeft: "10px" }}>+</button>
            <button onClick={() => updateCount(list.id, -1)}>-</button>
          </li>
        ))}
      </ul>
      
      <div style={{ marginTop: "20px", fontSize: "1.2rem", color: "blue" }}>
        <strong>총 합계: </strong>
        {cart.reduce((acc, cur) => acc + (cur.price * cur.count), 0).toLocaleString()}원
      </div>
    </div>
  );
}