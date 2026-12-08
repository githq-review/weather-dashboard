import type { Reading } from './readings.js';

const WIDTH = 640;
const HEIGHT = 200;

/** Draws the readings' temperature as a line, oldest on the left. */
export function drawTemperatureChart(canvas: HTMLCanvasElement, readings: Reading[]) {
    const context = canvas.getContext('2d');
    if (!context || readings.length < 2) {
        return;
    }
    const temperatures = readings.map(reading => reading.temperatureC);
    const min = Math.min(...temperatures);
    const max = Math.max(...temperatures);
    context.clearRect(0, 0, WIDTH, HEIGHT);
    context.beginPath();
    temperatures.forEach((temperature, index) => {
        const x = (index / (temperatures.length - 1)) * WIDTH;
        const y = HEIGHT - ((temperature - min) / (max - min || 1)) * HEIGHT;
        context.lineTo(x, y);
    });
    context.stroke();
}
