import { ThemeProvider } from 'next-themes';
import CricketCinematicScenePage from './pages/CricketCinematicScenePage';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <CricketCinematicScenePage />
    </ThemeProvider>
  );
}

export default App;
