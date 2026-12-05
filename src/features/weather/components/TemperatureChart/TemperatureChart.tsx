import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  type ChartOptions,
} from "chart.js";

import { Line } from "react-chartjs-2";
import type { HourlyWeather } from "../../types/weather.types";
import styles from "./TemperatureChart.module.scss";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

interface TemperatureChartProps {
  weather: HourlyWeather;
  currentTime: string;
}

const chartOptions: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,
  animation: false,

  interaction: {
    mode: "index",
    intersect: false,
  },

  layout: {
    padding: 0,
  },

  scales: {
    x: {
      display: false,
    },

    y: {
      grace: "10%",

      ticks: {
        display: false,
        count: 4,
      },

      border: {
        display: false,
      },

      grid: {
        color: "rgba(255, 255, 255, 0.5)",
        drawTicks: false,
      },
    },
  },

  plugins: {
    tooltip: {
      enabled: true,
      displayColors: false,

      callbacks: {
        label: (context) => `${context.parsed.y} °C`,
      },
    },
  },
};

export function TemperatureChart({ weather, currentTime }: TemperatureChartProps) {
  const startIndex = weather.time.findIndex((time) => time >= currentTime);

  const start = startIndex === -1 ? 0 : startIndex;
  const end = start + 24;

  const chartData = {
    labels: weather.time.slice(start, end).map((time) => time.slice(11, 16)),

    datasets: [
      {
        data: weather.temperature_2m.slice(start, end),
        borderColor: "#ffffff",
        borderWidth: 1,
        pointRadius: 0,
        pointHoverRadius: 3,
        tension: 0.4,
        fill: false,
      },
    ],
  };

  return (
    <section className={styles.temperatureChart}>
      <Line
        data={chartData}
        options={chartOptions}
        role="img"
        aria-label="A következő 24 óra várható hőmérséklete"
      />
    </section>
  );
}
