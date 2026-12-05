import type { IconType } from "react-icons";

import {
  WiDaySunny,
  WiDayCloudy,
  WiCloudy,
  WiFog,
  WiSprinkle,
  WiSleet,
  WiRain,
  WiRainWind,
  WiSnow,
  WiThunderstorm,
  WiNa,
} from "react-icons/wi";
import { getWeatherCondition, type WeatherIconName } from "../../utils/weatherCode";
import styles from "./WeatherIcon.module.scss";

interface WeatherIconProps {
  code: number;
}

const weatherIcons: Record<WeatherIconName, IconType> = {
  sun: WiDaySunny,
  "partly-cloudy": WiDayCloudy,
  cloud: WiCloudy,
  fog: WiFog,
  drizzle: WiSprinkle,
  sleet: WiSleet,
  rain: WiRain,
  "heavy-rain": WiRainWind,
  snow: WiSnow,
  thunderstorm: WiThunderstorm,
  unknown: WiNa,
};

export function WeatherIcon({ code }: WeatherIconProps) {
  const { icon, description } = getWeatherCondition(code);

  const Icon = weatherIcons[icon];

  return <Icon className={styles.weatherIcon} role="img" aria-label={description} />;
}
