// The one place that records the interview's layout, navigation and theme answers.
export const APP_NAME = 'App';
export const NAV: 'sidebar' | 'topmenu' = 'sidebar';
export const THEMES: ('light' | 'dark')[] = ['light', 'dark']; // one entry = no switcher
export const VIEWPORTS = { mobile: { width: 390, height: 844 }, laptop: { width: 1440, height: 900 } };
// Add a screen here and in pages.tsx. It is then routed, linked and screenshotted automatically.
// Detail and form screens stay out of the menu: { path: '/things/:id', shot: '/things/1', name: 'thing', label: 'Thing', nav: false }
export const SCREENS: { path: string; name: string; label: string; nav?: false; shot?: string }[] = [
  { path: '/', name: 'home', label: 'Home' },
];
