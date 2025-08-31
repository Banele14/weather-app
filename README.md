# Weather App

A modern, responsive single-page application (SPA) that fetches and displays real-time weather conditions based on the user's GPS location using the OpenWeatherMap API. Developed as part of a web application practical code test, this project emphasizes clean code, responsive design, and error handling with a minimalist UI, animations, and fallback data.

## Table of Contents
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Screenshots](#screenshots)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [Testing](#testing)

## Features
- Requests user location on launch and fetches weather data from OpenWeatherMap API.
- Displays temperature, humidity, wind speed, sunrise/sunset times, and a 3-hour forecast.
- Shows a loading spinner during data fetching.
- Handles location, network, and API errors with user-friendly messages and fallback data (defaults to Pretoria, South Africa).
- Refresh button to re-fetch location and weather data.
- Responsive design for mobile, tablet, and desktop views, with touch support and orientation handling.
- Custom animations (e.g., pulsing temperature, floating icon, sliding card entry).
- Gradient background with hover effects for interactivity.

## Technologies Used
- **React**: For building the dynamic UI and managing state.
- **Vite**: For fast development, bundling, and serving the app.
- **CSS Modules**: For scoped, responsive styling without external frameworks.
- **OpenWeatherMap API**: For real-time weather data.
- **Geolocation API**: For user location detection.

## Screenshots
![Location Prompt](screenshots/weather-app-location-prompt.png)  
*Screenshot showing the browser prompt to grant location access.*

![Location Allowed](screenshots/weather-app.png)  
*Screenshot showing weather data when location access is allowed.*

![Location Denied](screenshots/weather-app-location-error.png)  
*Screenshot showing error message and fallback data when location access is denied.*

## Prerequisites
Before you begin, ensure you have the following installed and configured:
- **Node.js**: Version 14.x or higher (includes npm). Download from [nodejs.org](https://nodejs.org/) and verify with `node -v` and `npm -v`.
- **Git**: For cloning the repository. Install from [git-scm.com](https://git-scm.com/) and verify with `git --version`.
- **Internet Connection**: Required to fetch weather data from the OpenWeatherMap API.
- **API Key**: Sign up at [openweathermap.org](https://openweathermap.org/api) to obtain a free API key (may take up to 2 hours to activate).
- **Web Browser**: Chrome, Safari, Firefox, or any modern browser with geolocation support.

## Installation
1. Clone the repository and navigate to the project directory:
   ```bash
   git clone https://github.com/Banele14/weather-app.git
   cd weather-app

2. Install dependencies:
   ```bash
   npm install

3. Configure the API Key:
   -  Sign up at openweathermap.org to get a free API key.
   -  Open src/App.jsx and replace the API key with your key on line 12.
   -  Note: The key may take up to 2 hours to activate.

4. Start the development server:
   ```bash
   npm run dev 

5. Open the app in your browser at http://localhost:5173/ and allow geolocation access for local weather. If denied, the   app falls back to Pretoria.

## Usage

- The app automatically requests your location and fetches weather data on launch.
- If location access is denied or an error occurs, a message is shown, and fallback data is used.
- Click "Refresh" to re-fetch data.
- Tested on Chrome, Safari, Firefox, and mobile devices (iPhone, Android) with responsive adjustments.

## Testing

- Unit testing is in progress using Jest and React Testing Library. The setup is configured with jest.config.cjs, setupTests.js, and initial test files (App.test.js, WeatherDisplay.test.js). Due to time constraints, running npm test may show errors (e.g., "React is not defined"). This is an ongoing effort, with plans to complete and expand test coverage post-submission.
