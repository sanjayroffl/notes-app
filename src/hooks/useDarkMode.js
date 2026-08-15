import { useTheme } from './useTheme';

export function useDarkMode() {
  const { theme, toggleTheme } = useTheme();
  
  const isDarkMode = theme === 'dark';

  return {
    isDarkMode,
    toggleDarkMode: toggleTheme,
    theme,
  };
}