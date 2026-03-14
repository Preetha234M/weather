# Weather Application

A modern, responsive React weather application that displays current weather, historical data, and detailed weather information for any location.

## Features

✅ **Current Weather Display** - View real-time weather conditions including temperature, humidity, wind speed, and more
✅ **Weather History** - Access historical weather data for the past week
✅ **Detailed Analytics** - Explore comprehensive weather metrics including UV index, visibility, pressure, and more
✅ **Location Search** - Search for any location with real-time suggestions
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
✅ **Modern UI** - Clean, intuitive interface with smooth animations

## Project Structure

```
weather-app/
├── src/
│   ├── components/          # React components
│   │   ├── SearchBar.tsx
│   │   ├── CurrentWeather.tsx
│   │   ├── WeatherHistory.tsx
│   │   └── WeatherDetails.tsx
│   ├── styles/              # Component styles
│   │   ├── SearchBar.css
│   │   ├── CurrentWeather.css
│   │   ├── WeatherHistory.css
│   │   └── WeatherDetails.css
│   ├── api/                 # API integration
│   │   └── weatherApi.ts
│   ├── types/               # TypeScript types
│   │   └── weatherTypes.ts
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Project dependencies
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── README.md                # This file
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd weather-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up API Key:**
   - Create a `.env` file in the project root
   - Copy the contents from `.env.example`
   - Replace `YOUR_API_KEY_HERE` with your actual Weather API key
   
   ```bash
   VITE_WEATHER_API_KEY=your_actual_api_key_here
   ```

### API Integration

This application uses the **WeatherAPI** service. To get your API key:

1. Visit [weatherapi.com](https://www.weatherapi.com)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add it to your `.env` file

### Running the Application

**Development Server:**
```bash
npm run dev
```

The application will start at `http://localhost:5173`

**Build for Production:**
```bash
npm run build
```

**Preview Production Build:**
```bash
npm run preview
```

## Available Features

### 1. **Search for Locations**
- Use the search bar to find weather for any location
- Get real-time suggestions as you type
- Press Enter or click the search button to fetch weather data

### 2. **Current Weather Tab**
- Display current temperature and conditions
- Show "feels like" temperature
- Display humidity, wind speed, UV index, visibility, and pressure metrics
- Weather icons based on current conditions

### 3. **History Tab**
- View weather data for the past 7 days
- See average temperatures for each day
- Check historical weather conditions

### 4. **Details Tab**
- Comprehensive weather information
- All available weather metrics in an easy-to-read grid layout
- Additional insights like pressure and UV index

## Technologies Used

- **Frontend Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **HTTP Client:** Axios
- **Styling:** CSS3 with animations
- **API:** WeatherAPI

## Component Details

### SearchBar Component
- Handles location search input
- Provides real-time suggestions
- Supports keyboard navigation (Enter to search)

### CurrentWeather Component
- Displays main weather card
- Shows current temperature and conditions
- Displays weather metrics in a responsive grid

### WeatherHistory Component
- Shows historical weather data
- Displays data in card format
- Responsive grid layout

### WeatherDetails Component
- Comprehensive weather metrics
- Organized in an easy-to-scan grid
- Each metric includes an icon and label

## Styling Features

- **Gradient backgrounds** for modern aesthetic
- **Smooth animations** on component mount
- **Responsive design** that adapts to different screen sizes
- **Hover effects** for better interactivity
- **Shadow effects** for depth and hierarchy

## Environment Variables

Create a `.env` file in the project root:

```
VITE_WEATHER_API_KEY=your_api_key_here
```

## ESLint Configuration

To extend ESLint configuration and catch more issues, update `eslintrc.cjs`:

```javascript
const react = require('eslint-plugin-react')

module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:@typescript-eslint/recommended'
  ],
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }]
  }
}
```

## Troubleshooting

### API Key Issues
- Verify that your API key is correctly added to the `.env` file
- Make sure the key hasn't expired (check on weatherapi.com)
- Ensure you're using the correct endpoint

### Port Already in Use
If port 5173 is already in use, you can specify a different port:
```bash
npm run dev -- --port 3000
```

### Missing Dependencies
If you encounter missing module errors, reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Future Enhancements

- [ ] Add more detailed weather information (pollen count, air quality index)
- [ ] Implement weather alerts and warnings
- [ ] Add weather radar and satellite imagery
- [ ] Create custom weather dashboards
- [ ] Add dark mode support
- [ ] Implement location favorites/bookmarks
- [ ] Add weather comparison between multiple locations
- [ ] Integrate weather forecasts with calendar events
- [ ] Add notifications for severe weather alerts

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please check the [WeatherAPI documentation](https://www.weatherapi.com/docs/) or refer to the React and Vite documentation.

---

**Happy coding! 🌤️**
