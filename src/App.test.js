import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import App from './App';

test('test1', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  expect(App.sum(2, 2)).toBe(4);
});

test('test2', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  const Elm = screen.getByText('searchBar');
  expect(Elm).toBeInTheDocument();
  expect(App.sum(2, 2)).toBe(4);
});
