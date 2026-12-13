import { lazy, Suspense } from 'react';

const Header = lazy(() => import('remote/Header'));

export function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Header />
    </Suspense>
  );
}

export default App;
