import { useState, useEffect } from 'react';
import WeatherDisplay from './components/WeatherDisplay';
import styles from './App.module.css';

function App() {
  const [location, setLocation] = useState({ lat: null, lon: null });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);

  const API_KEY = '5c8fc37a7d1688f175207d060b5534d9'; // Replace with your valid key

  const getLocation = () => {
    setLoading(true);
    setError(null);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ lat: latitude, lon: longitude });
          fetchWeather(latitude, longitude);
        },
        (err) => {
          setError(`Geolocation error: ${err.message}`);
          setLoading(false);
        }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
      setLoading(false);
    }
  };

  const fetchWeather = async (lat, lon) => {
  try {
    const currentRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
    console.log('Current API Response:', currentRes);
    if (!currentRes.ok) throw new Error(`HTTP error! Status: ${currentRes.status} - ${await currentRes.text()}`);
    const currentData = await currentRes.json();
    setWeather(currentData);

    const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
    console.log('Forecast API Response:', forecastRes);
    if (!forecastRes.ok) throw new Error(`HTTP error! Status: ${forecastRes.status} - ${await forecastRes.text()}`);
    const forecastData = await forecastRes.json();
    setForecast(forecastData.list.slice(0, 1));
  } catch (err) {
    setError(`Fetch error: ${err.message}`);
    // Fallback mock data
    setWeather({
      name: 'Fallback City',
      main: { temp: 25, humidity: 60 },
      weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
      sys: { sunrise: Date.now() / 1000, sunset: Date.now() / 1000 + 43200 },
      wind: { speed: 3.5 }
    });
    setForecast([{
      main: { temp: 24 },
      weather: [{ description: 'clear sky' }],
      dt_txt: new Date().toISOString()
    }]);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    getLocation();
  }, []);

  return (
    <div className={styles.app}>
      {loading && (
        <div className={styles.loading}></div>
      )}
      {error && <p className={styles.error}>{error}</p>}
      {location && !error && weather && <WeatherDisplay weather={weather} forecast={forecast} />}
      <button
        onClick={getLocation}
        className={styles.refreshButton}
      >
        Refresh
      </button>
    </div>
  );
}

export default App;