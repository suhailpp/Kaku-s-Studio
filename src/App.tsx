import { BrowserRouter } from 'react-router';
import { MotionConfig } from 'motion/react';
import { Layout } from './components/Layout/Layout';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* basename lets the same build run at "/" or under a sub-path like GitHub Pages' "/Kaku-s-Studio/". */}
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Layout />
      </BrowserRouter>
    </MotionConfig>
  );
}
