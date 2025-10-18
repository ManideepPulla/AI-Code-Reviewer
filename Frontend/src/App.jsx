
import { useState } from 'react';
import './App.css'
import Home from './components/Home'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };
  return (
    <div className={`${isDarkMode ? 'bg-background' : 'bg-gray-300'} text-white h-screen w-screen p-4 overflow-hidden`}>
  <Home isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
</div>
  )
}

export default App
