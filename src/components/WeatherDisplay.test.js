import { render, screen } from '@testing-library/react';
import React from 'react'; // Add this line
import WeatherDisplay from './WeatherDisplay';

test('renders weather data correctly', () => {
  const weather = {
    name: 'Pretoria',
    main: { temp: 25, humidity: 60 },
    weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
    sys: { sunrise: Date.now() / 1000, sunset: Date.now() / 1000 + 43200 },
    wind: { speed: 3.5 }
  };
  const forecast = [{ main: { temp: 24 }, weather: [{ description: 'clear sky' }], dt_txt: new Date().toISOString() }];

  render(<WeatherDisplay weather={weather} forecast={forecast} />);
  expect(screen.getByText('Pretoria')).toBeInTheDocument();
  expect(screen.getByText('25°C')).toBeInTheDocument();
  expect(screen.getByText('Humidity: 60%')).toBeInTheDocument();
  expect(screen.getByText('Next 3 Hours:')).toBeInTheDocument();
});

test('handles missing forecast gracefully', () => {
  const weather = {
    name: 'Pretoria',
    main: { temp: 25, humidity: 60 },
    weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
    sys: { sunrise: Date.now() / 1000, sunset: Date.now() / 1000 + 43200 },
    wind: { speed: 3.5 }
  };

  render(<WeatherDisplay weather={weather} forecast={null} />);
  expect(screen.getByText('Pretoria')).toBeInTheDocument();
  expect(screen.queryByText('Next 3 Hours:')).not.toBeInTheDocument();
});