export const WEATHER_ICONS = {
  '01d':'☀️','01n':'🌙','02d':'⛅','02n':'⛅',
  '03d':'☁️','03n':'☁️','04d':'☁️','04n':'☁️',
  '09d':'🌧️','09n':'🌧️','10d':'🌦️','10n':'🌧️',
  '11d':'⛈️','11n':'⛈️','13d':'❄️','13n':'❄️',
  '50d':'🌫️','50n':'🌫️',
};

export function wIcon(code) { return WEATHER_ICONS[code] ?? '🌡️'; }

export function formatDay(dateStr) {
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
  });
}

export function getRecommendations(data) {
  const tips = [];
  if (data.temp >= 40)  tips.push({ icon: '🌡️', text: 'Extreme heat — stay indoors, stay hydrated' });
  else if (data.temp >= 35) tips.push({ icon: '☀️', text: 'Very hot — limit outdoor exposure, drink water' });
  else if (data.temp >= 25) tips.push({ icon: '🌤️', text: 'Warm day — great for outdoor activities' });
  else if (data.temp >= 15) tips.push({ icon: '🌥️', text: 'Pleasant weather — perfect for sightseeing' });
  else if (data.temp >= 5)  tips.push({ icon: '🧥', text: 'Cool — a jacket is recommended' });
  else                       tips.push({ icon: '🥶', text: 'Cold — dress in warm layers' });

  if (data.humidity > 80) tips.push({ icon: '💧', text: 'High humidity — stay cool and hydrated' });
  if (data.wind_speed > 10) tips.push({ icon: '💨', text: 'Strong winds — secure loose outdoor items' });
  if (data.description?.includes('rain')) tips.push({ icon: '☂️', text: 'Rain expected — carry an umbrella' });
  if (data.description?.includes('snow')) tips.push({ icon: '❄️', text: 'Snow conditions — drive carefully' });
  if (data.description?.includes('thunder')) tips.push({ icon: '⛈️', text: 'Thunderstorm warning — stay indoors' });
  return tips;
}
