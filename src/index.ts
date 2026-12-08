import { drawTemperatureChart } from './charts.js';
import { fetchReadings } from './readings.js';

const station = new URLSearchParams(location.search).get('station') ?? 'backyard';

const latest = (await fetchReadings(station, { hours: 1 })).at(-1);
if (latest) {
    document.querySelector('#temperature')!.textContent = `${latest.temperatureC.toFixed(1)} °C`;
    document.querySelector('#humidity')!.textContent = `${latest.humidityPct.toFixed(0)} %`;
    document.querySelector('#wind')!.textContent = `${latest.windSpeedMs.toFixed(1)} m/s`;
}

drawTemperatureChart(document.querySelector('#chart')!, await fetchReadings(station, { hours: 24 }));
