import { useEffect } from 'react';
import styles from './WeatherDisplay.module.css';

function WeatherDisplay({ weather, forecast }) {
  if (!weather || !weather.weather || !weather.weather[0]) return null;

  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;
  const sunrise = new Date(weather.sys.sunrise * 1000).toLocaleTimeString();
  const sunset = new Date(weather.sys.sunset * 1000).toLocaleTimeString();

  useEffect(() => {
    const elements = document.querySelectorAll(`.${styles.weatherCard}, .${styles.temp}, .${styles.details}`);
    elements.forEach(el => el.classList.add(styles.fadeIn));
  }, []);

  return (
    <div className={styles.weatherCard}>
      <h1 className={styles.city}>{weather.name}</h1>
      <div className={styles.iconContainer}>
        <img 
          src={iconUrl} 
          alt={weather.weather[0].description} 
          className={styles.weatherIcon} 
          onError={(e) => { e.target.src = 'https://via.placeholder.com/128?text=Icon'; }} 
        />
      </div>
      <p className={styles.temp}>{Math.round(weather.main.temp)}°C</p>
      <p className={styles.description}>{weather.weather[0].description}</p>
      <div className={styles.details}>
        <div>Humidity: <span>{weather.main.humidity}%</span></div>
        <div>Wind: <span>{weather.wind.speed} m/s</span></div>
        <div>Sunrise: <span>{sunrise}</span></div>
        <div>Sunset: <span>{sunset}</span></div>
      </div>
      {forecast && forecast[0] && (
        <div className={styles.forecast}>
          <h2>Next 3 Hours:</h2>
          <p>{Math.round(forecast[0].main.temp)}°C - {forecast[0].weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default WeatherDisplay;