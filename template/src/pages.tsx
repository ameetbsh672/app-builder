import Home from './screens/Home.tsx';

// Screen name (from config.ts) to component.
export const pages: Record<string, () => React.ReactNode> = { home: Home };
