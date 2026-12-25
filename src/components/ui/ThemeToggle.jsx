import { useTheme } from '../../hooks/useTheme';

export default function ThemeToggle() {
  const { isDarkMode, toggleTheme } = useTheme();
  const label = isDarkMode ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-fg-2 transition-colors hover:bg-raised hover:text-fg cursor-pointer lg:h-8 lg:w-8"
    >
      <i className={`${isDarkMode ? 'ri-sun-line' : 'ri-moon-line'} text-[18px] leading-none`} aria-hidden="true"></i>
    </button>
  );
}
