import { lazy, Suspense } from 'react';
import 'products/PromoBanner';

const Header = lazy(() => import('remote/Header'));
const ProductList = lazy(() => import('products/ProductList'));

export function App() {
  return (
    <>
      <Suspense fallback={<p>Loading...</p>}>
        <Header />
      </Suspense>
      <promo-banner text="Free shipping today" />
      <Suspense fallback={<p>Loading...</p>}>
        <ProductList />
      </Suspense>
    </>
  );
}

export default App;
