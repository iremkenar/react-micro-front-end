import { lazy, Suspense } from 'react';

const Header = lazy(() => import('remote/Header'));
const ProductList = lazy(() => import('products/ProductList'));

export function App() {
  return (
    <>
      <Suspense fallback={<p>Loading...</p>}>
        <Header />
      </Suspense>
      <Suspense fallback={<p>Loading...</p>}>
        <ProductList />
      </Suspense>
    </>
  );
}

export default App;
