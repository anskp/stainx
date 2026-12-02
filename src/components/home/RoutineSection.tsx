import { ROUTINE_MOMENTS } from '../../data/homeData';
import { useLanguage } from '../../context/LanguageContext';
import { BiText } from '../common/BiText';

export function RoutineSection() {
  const { t } = useLanguage();

  return (
    <section style={{ background: '#FFFFFF', padding: '96px 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 44px' }}>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: '#7D6226',
              marginBottom: '14px',
            }}
          >
            <BiText en="YOUR NEW RITUAL" ar="عادتك الجديدة" />
          </div>
          <h2
            className="h2"
            style={{
              margin: '0 0 12px',
              fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
              fontWeight: 800,
              fontSize: '48px',
              lineHeight: 1.08,
              color: '#182B4B',
            }}
          >
            <BiText en="Keep the chai. Skip the stain." ar="احتفظ بشايك. وتخلَّ عن البقع." />
          </h2>
          <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.6, color: '#2A3A56' }}>
            <BiText
              en="Five small moments a day. One tin in your pocket."
              ar="خمس لحظات صغيرة في اليوم. وعلبة واحدة في جيبك."
            />
          </p>
        </div>

        <div
          className="snap rtrow"
          style={{
            display: 'grid',
            gridAutoFlow: 'column',
            gridAutoColumns: 'minmax(220px, 1fr)',
            gap: '16px',
            overflowX: 'auto',
          }}
        >
          {ROUTINE_MOMENTS.map((item) => (
            <div
              key={item.time}
              className="card"
              style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <div style={{ borderRadius: '20px', overflow: 'hidden', aspectRatio: '3 / 4' }}>
                <img
                  src={item.img}
                  alt={item.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.14em', color: '#7D6226' }}>
                {t(item.time)}
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                  fontWeight: 700,
                  fontSize: '19px',
                  color: '#182B4B',
                  marginTop: '-6px',
                }}
              >
                {t(item.title)}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <a
            href="#updates"
            style={{
              background: '#182B4B',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '15px',
              padding: '15px 30px',
              borderRadius: '999px',
              textDecoration: 'none',
            }}
          >
            <BiText en="Get launch updates" ar="احصل على أخبار الإطلاق" />
          </a>
        </div>
      </div>
    </section>
  );
}
