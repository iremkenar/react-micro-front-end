declare module 'remote/Header' {
  import type { ComponentType } from 'react';
  const Header: ComponentType;
  export default Header;
}

declare module 'products/PromoBanner' {
  const PromoBanner: CustomElementConstructor;
  export default PromoBanner;
}

declare module 'products/ProductList' {
  import type { ComponentType } from 'react';
  const ProductList: ComponentType;
  export default ProductList;
}
