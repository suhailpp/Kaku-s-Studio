import { BrowserRouter } from 'react-router';
import { MotionConfig } from 'motion/react';
import { Layout } from './components/Layout/Layout';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </MotionConfig>
  );
}
