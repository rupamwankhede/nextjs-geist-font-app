import { useEffect } from 'react';
import useUIStore from '../store/useUIStore';

export default function useDarkMode() {
  const theme = useUIStore((s) => s.theme);
  const setTheme = useUIStore((s) => s.setTheme);
  useEffect(() => {
    setTheme(theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

