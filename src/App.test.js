import { render, screen, waitFor } from '@testing-library/react';
import App from './App';
import { useState, useEffect } from 'react';

beforeAll(() => {
  Object.defineProperty(navigator, 'geolocation', {
    value: {
      getCurrentPosition: jest.fn().mockImplementation((success) =>
        success({
          coords: { latitude: -25.704054899096796, longitude: 28.020235272379075 }
        })
      )
    },
    writable: true
  });
});

global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({
      name: 'Pretoria',
      main: { temp: 25, humidity: 60 },
      weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
      sys: { sunrise: Date.now() / 1000, sunset: Date.now() / 1000 + 43200 },
      wind: { speed: 3.5 }
    })
  })
);

test('renders loading spinner initially', () => {
  render(<App />);
  const loadingElement = screen.getByRole('img');
  expect(loadingElement).toBeInTheDocument();
});

test('displays weather data after loading', async () => {
  render(<App />);
  await waitFor(() => {
    const cityElement = screen.getByText('Pretoria');
    expect(cityElement).toBeInTheDocument();
  });
  const tempElement = screen.getByText('25°C');
  expect(tempElement).toBeInTheDocument();
});

test('shows error if geolocation fails', () => {
  navigator.geolocation.getCurrentPosition.mockImplementation((success, error) =>
    error({ code: 2, message: 'Permission denied' })
  );
  render(<App />);
  const errorElement = screen.getByText(/Geolocation error/);
  expect(errorElement).toBeInTheDocument();
});