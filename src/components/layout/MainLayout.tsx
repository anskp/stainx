import { Outlet } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Footer } from './Footer';
import { Header } from './Header';
import { TickerBar } from './TickerBar';

export function MainLayout() {
  const { isRtl, dir } = useLanguage();

  return (
    <div
      className={isRtl ? 'rtl' : 'ltr'}
      dir={dir}
      style={{ width: '100%', overflowX: 'clip' }}
    >
      <TickerBar />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
