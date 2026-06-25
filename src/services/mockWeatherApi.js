// Mock Weather API
export const fetchCurrentWeather = async (city) => {
  // Simulate API delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        main: {
          temp: 28,
          humidity: 65,
          pressure: 1013,
        },
        weather: [
          {
            description: "partly cloudy",
          },
        ],
        wind: {
          speed: 12,
        },
        name: city || "Hyderabad",
      });
    }, 500);
  });
};