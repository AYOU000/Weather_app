export interface WeatherRecord {
  _id: string;
  queryRaw: string;
  queryType: "city" | "zip" | "gps";
  startDate?: string;
  endDate?: string;
  weatherPayload?: {
    current?: {
      temperature_2m: number;
      apparent_temperature: number;
      relative_humidity_2m: number;
      wind_speed_10m: number;
      weather_code: number;
    };
    daily?: {
      time: string[];
      temperature_2m_max: number[];
      temperature_2m_min: number[];
      precipitation_probability_max: number[];
      weather_code: number[];
    };
  };
  mediaPayload?: {
    items?: Array<{
      id: { videoId: string };
      snippet: {
        title: string;
        description: string;
        thumbnails: { medium: { url: string } };
      };
    }>;
  };
  createdAt: string;
}
