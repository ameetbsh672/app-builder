import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { APP_NAME, NAV, SCREENS, THEMES } from './config.ts';
import { pages } from './pages.tsx';
import './styles.css';

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    return THEMES.find(t => t === saved) ?? THEMES.find(t => t === system) ?? THEMES[0];
  });
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('theme', theme); }, [theme]);
  return (
    <div className={`shell ${NAV}`}>
      <nav>
        <strong>{APP_NAME}</strong>
        {SCREENS.filter(s => s.nav !== false).map(s => <NavLink key={s.path} to={s.path} end>{s.label}</NavLink>)}
        {THEMES.length > 1 && <button className="theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}</button>}
      </nav>
      <main>
        <Routes>
          {SCREENS.map(s => { const Page = pages[s.name]; return <Route key={s.path} path={s.path}
            element={Page ? <Page /> : <><h1>{s.label}</h1><p className="muted">Not built yet.</p></>} />; })}
        </Routes>
      </main>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>);
