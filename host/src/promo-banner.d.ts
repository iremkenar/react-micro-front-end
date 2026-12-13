import type { DetailedHTMLProps, HTMLAttributes } from 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'promo-banner': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        text?: string;
      };
    }
  }
}
