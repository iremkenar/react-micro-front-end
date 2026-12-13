import { useEffect, useState } from 'react';

export default function Header() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const onAdd = () => setCount((current) => current + 1);
    window.addEventListener('cart:add', onAdd);
    return () => window.removeEventListener('cart:add', onAdd);
  }, []);

  return (
    <>
      <h1>Remote Header</h1>
      <p>Cart: {count}</p>
    </>
  );
}
