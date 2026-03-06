import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex gap-2">
      <button
        aria-label="Chế độ sáng"
        className={`p-2 rounded ${theme === 'light' ? 'bg-blue-500 text-white' : 'bg-muted text-foreground'}`}
        onClick={() => setTheme('light')}
      >
        <Sun className="h-5 w-5" />
      </button>
      <button
        aria-label="Chế độ tối"
        className={`p-2 rounded ${theme === 'dark' ? 'bg-blue-500 text-white' : 'bg-muted text-foreground'}`}
        onClick={() => setTheme('dark')}
      >
        <Moon className="h-5 w-5" />
      </button>
    </div>
  )
}
