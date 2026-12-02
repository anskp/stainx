import { BENEFITS } from '../../data/homeData';
import { useLanguage } from '../../context/LanguageContext';
import { BiText } from '../common/BiText';

export function BenefitsSection() {
  const { t } = useLanguage();

  return (
    <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '96px 24px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '24px',
          flexWrap: 'wrap',
          marginBottom: '44px',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: '#7D6226',
              marginBottom: '14px',
            }}
          >
            <BiText en="ONE PELLET" ar="حبة واحدة" />
          </div>
          <h2
            className="h2"
            style={{
              margin: 0,
              fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
              fontWeight: 800,
              fontSize: '48px',
              lineHeight: 1.08,
              color: '#182B4B',
            }}
          >
            <BiText en="One piece. Four jobs." ar="حبة واحدة. أربع مهام." />
          </h2>
        </div>

        <a
          href="#how"
          style={{
            background: '#182B4B',
            color: '#FFFFFF',
            fontWeight: 700,
            fontSize: '15px',
            padding: '14px 26px',
            borderRadius: '999px',
            textDecoration: 'none',
          }}
        >
          <BiText en="How it works" ar="كيف يعمل" />
        </a>
      </div>

      <div
        className="bengrid snap"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
        }}
      >
        {BENEFITS.map((item) => (
          <div
            key={item.num}
            className="card"
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ aspectRatio: '1 / 1', overflow: 'hidden' }}>
              <img
                src={item.img}
                alt={item.alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ padding: '22px 24px 26px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#7D6226', letterSpacing: '0.12em' }}>
                {item.num}
              </div>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                  fontWeight: 700,
                  fontSize: '22px',
                  color: '#182B4B',
                }}
              >
                {t(item.title)}
              </h3>
              <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.55, color: '#2A3A56' }}>
                {t(item.text)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
