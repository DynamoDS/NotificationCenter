import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../../src/App';

describe('App', () => {
  it('renders nothing until notifications are loaded', () => {
    expect(renderToStaticMarkup(<App />)).toBe('');
  });
});
