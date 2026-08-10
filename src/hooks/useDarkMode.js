import { useTheme } from '../context/ThemeContext';

export function useDarkMode() {
  const { theme, toggleTheme } = useTheme();
  
  const isDarkMode = theme === 'dark';

  return {
    isDarkMode,
    toggleDarkMode: toggleTheme,
    theme,
  };
}