import { LanguageProvider } from './i18n/LanguageContext.jsx';
import { ThemeProvider } from './theme/ThemeContext.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import RecentWorks from './components/RecentWorks.jsx';
import Services from './components/Services.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen overflow-x-hidden bg-white text-[#0d1116] dark:bg-[#0d1116] dark:text-white transition-colors duration-300">
          <Navbar />
          <Hero />
          <About />
          <RecentWorks />
          <Services />
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
