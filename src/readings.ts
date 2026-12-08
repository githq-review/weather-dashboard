export interface Reading {
    time: string;
    temperatureC: number;
    humidityPct: number;
    pressureHpa: number;
    windSpeedMs: number;
    rainMm: number;
}

export interface ReadingsQuery {
    hours: number;
}

/** The station's readings of the last hours, oldest first. */
export async function fetchReadings(station: string, query: ReadingsQuery): Promise<Reading[]> {
    const response = await fetch(`/api/stations/${station}/readings?hours=${query.hours}`);
    if (!response.ok) {
        throw new Error(`Readings answered ${response.status}`);
    }
    return response.json();
}
