const features = [
  { name: 'X', label: 'X Coordinate', min: 1, max: 9, step: 1 },
  { name: 'Y', label: 'Y Coordinate', min: 2, max: 9, step: 1 },
  { name: 'month', label: 'Month', min: 1, max: 12, step: 1 },
  { name: 'day', label: 'Day of the Week', min: 1, max: 7, step: 1 },
  { name: 'FFMC', label: 'FFMC Index', min: 18.7, max: 96.2, step: 0.1 },
  { name: 'DMC', label: 'DMC Index', min: 1.1, max: 291.3, step: 0.1 },
  { name: 'DC', label: 'DC Index', min: 7.9, max: 860.6, step: 0.1 },
  { name: 'ISI', label: 'ISI Index', min: 0, max: 56.1, step: 0.1 },
  { name: 'temp', label: 'Temperature (°C)', min: 2.2, max: 33.3, step: 0.1 },
  { name: 'RH', label: 'Relative Humidity (%)', min: 15, max: 100, step: 1 },
  { name: 'wind', label: 'Wind Speed (km/h)', min: 0.4, max: 9.4, step: 0.1 },
  { name: 'rain', label: 'Rainfall (mm)', min: 0, max: 6.4, step: 0.1 },
  { name: 'oxygen', label: 'Oxygen Level (%)', min: 12.42, max: 43.19, step: 0.01 }
];

const slidersContainer = document.getElementById('sliders');

features.forEach(feature => {
  const group = document.createElement('div');
  group.className = 'slider-group';

  const initialValue = ((+feature.min + +feature.max) / 2).toFixed(2);

  group.innerHTML = `
    <label for="${feature.name}">
      ${feature.label}: <span id="${feature.name}Value">${initialValue}</span>
    </label>
    <input 
      type="range" 
      id="${feature.name}" 
      name="${feature.name}" 
      min="${feature.min}" 
      max="${feature.max}" 
      step="${feature.step}" 
      value="${initialValue}" 
    />
  `;

  slidersContainer.appendChild(group);

  const slider = group.querySelector('input');
  const valueDisplay = group.querySelector('span');

  slider.addEventListener('input', () => {
    valueDisplay.textContent = slider.value;
  });
});

document.getElementById('predictionForm').addEventListener('submit', async e => {
  e.preventDefault();

  const inputData = {};
  features.forEach(f => {
    inputData[f.name] = parseFloat(document.getElementById(f.name).value);
  });

  try {
    const response = await fetch('/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inputData)
    });

    if (!response.ok) throw new Error('Failed to fetch prediction.');

    const prediction = await response.json();
    document.getElementById('result').textContent = '🔥 Prediction: ' + JSON.stringify(prediction);

  } catch (error) {
    document.getElementById('result').textContent = '❌ Error: ' + error.message;
  }
});
