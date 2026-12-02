import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ASSETS } from '../../data/assets';
import { HEADER_NAV_LINKS } from '../../data/navigation';
import { useLanguage } from '../../context/LanguageContext';
import { BiText } from '../common/BiText';
import { BellIcon, CloseIcon, GlobeIcon, MenuIcon } from '../common/Icons';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { isRtl, toggleLang } = useLanguage();

  const langLabel = isRtl ? 'English' : 'العربية';
  const langAria = isRtl ? 'Switch to English' : 'التبديل إلى العربية';
  const burgerLabel = isRtl
    ? menuOpen
      ? 'إغلاق القائمة'
      : 'فتح القائمة'
    : menuOpen
      ? 'Close menu'
      : 'Open menu';

  const isCurrentRoute = (routeKey: string) => {
    if (routeKey === 'story' && pathname === '/our-story') return true;
    if (routeKey === 'contact' && pathname === '/contact') return true;
    return false;
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div
        className="headband"
        aria-hidden="true"
        style={{ height: '80px', marginBottom: '-80px', background: '#182B4B' }}
      />
      <header className="sthead" style={{ background: 'transparent', position: 'sticky', top: 0, zIndex: 20 }}>
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 24px',
            height: '80px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
          }}
        >
          <Link
            to="/#top"
            aria-label="stainx home"
            className="glow glogo"
            style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
          >
            <img
              src={ASSETS.logoWhite}
              alt="stainx"
              style={{ height: '34px', width: 'auto', display: 'block' }}
            />
          </Link>

          <nav
            className="navlinks glow gnav"
            style={{
              display: 'flex',
              flexWrap: 'nowrap',
              whiteSpace: 'nowrap',
              gap: '32px',
              fontSize: '15px',
              fontWeight: 500,
            }}
          >
            {HEADER_NAV_LINKS.map((link) => {
              const active = isCurrentRoute(link.routeKey);
              return (
                <Link
                  key={link.routeKey}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  style={{
                    color: active ? '#BFD8CB' : '#F7F3EA',
                    textDecoration: 'none',
                  }}
                >
                  <BiText en={link.en} ar={link.ar} />
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="glow glang glang-h"
            onClick={toggleLang}
            aria-label={langAria}
            style={{
              height: '40px',
              padding: '0 16px',
              borderRadius: '999px',
              border: '1.5px solid rgba(247, 243, 234, 0.45)',
              background: 'rgba(247, 243, 234, 0.14)',
              color: '#F7F3EA',
              fontWeight: 600,
              fontSize: '14px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <GlobeIcon size={16} />
            {langLabel}
          </button>

          <a
            href="#updates"
            className="hidecta"
            style={{
              background: '#BFD8CB',
              color: '#182B4B',
              fontWeight: 700,
              fontSize: '14px',
              padding: '12px 22px',
              borderRadius: '999px',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              minHeight: '20px',
            }}
          >
            <BellIcon />
            Get launch updates
          </a>

          <button
            type="button"
            className="burger glow gburg"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={burgerLabel}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '999px',
              border: '1.5px solid rgba(247, 243, 234, 0.45)',
              background: 'rgba(247, 243, 234, 0.14)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {menuOpen && (
          <nav
            className="mnav"
            aria-label="Mobile menu"
            style={{
              background: '#182B4B',
              padding: '4px 24px 24px',
              display: 'flex',
              flexDirection: 'column',
              borderTop: '1px solid #2A3A56',
            }}
          >
            {HEADER_NAV_LINKS.map((link) => (
              <Link
                key={link.routeKey}
                to={link.to}
                onClick={closeMenu}
                style={{
                  color: '#FFFFFF',
                  fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                  fontWeight: 700,
                  fontSize: '20px',
                  textDecoration: 'none',
                  padding: '14px 0',
                  borderBottom: '1px solid #2A3A56',
                }}
              >
                <BiText en={link.en} ar={link.ar} />
              </Link>
            ))}

            <button
              type="button"
              className="mlang"
              onClick={toggleLang}
              aria-label={langAria}
              style={{
                marginTop: '20px',
                height: '50px',
                borderRadius: '999px',
                border: '1.5px solid rgba(247, 243, 234, 0.45)',
                background: 'rgba(247, 243, 234, 0.1)',
                color: '#F7F3EA',
                fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                fontWeight: 700,
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                cursor: 'pointer',
              }}
            >
              <GlobeIcon size={18} />
              {langLabel}
            </button>

            <a
              href="#updates"
              onClick={closeMenu}
              style={{
                marginTop: '12px',
                textAlign: 'center',
                background: '#BFD8CB',
                color: '#182B4B',
                fontWeight: 700,
                fontSize: '16px',
                padding: '15px',
                borderRadius: '999px',
                textDecoration: 'none',
              }}
            >
              <BiText en="Get launch updates" ar="احصل على أخبار الإطلاق" />
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
