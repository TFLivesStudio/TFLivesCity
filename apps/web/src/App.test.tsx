import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { App } from './App';

it('renders the development entry point without claiming game functionality', () => {
  const html = renderToStaticMarkup(<App />);
  expect(html).toContain('TFLCity');
  expect(html).toContain('Comprobando servidor');
  expect(html).toContain('todavía no contiene el juego');
});
