const products = [
  { id: 1, name: 'Product 1' },
  { id: 2, name: 'Product 2' },
  { id: 3, name: 'Product 3' },
];

export default function ProductList() {
  return (
    <ul>
      {products.map(({ id, name }) => (
        <li key={id}>
          {name}{' '}
          <button
            onClick={() =>
              window.dispatchEvent(new CustomEvent('cart:add', { detail: { id } }))
            }
          >
            Add to cart
          </button>
        </li>
      ))}
    </ul>
  );
}
