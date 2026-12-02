import { BiText } from '../common/BiText';

export function BannerSection() {
  return (
    <section className="band">
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          minHeight: '480px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            background: '#182B4B',
            borderRadius: '28px',
            padding: '40px 48px',
            textAlign: 'center',
            maxWidth: '520px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: '#C9A96A',
            }}
          >
            <span style={{ width: '32px', height: '1px', background: '#C9A96A' }} />
            <BiText en="BEFORE" ar="قبل" />
            <span style={{ width: '32px', height: '1px', background: '#C9A96A' }} />
          </div>

          <h2
            className="h2"
            style={{
              margin: 0,
              fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
              fontWeight: 800,
              fontSize: '44px',
              lineHeight: 1.1,
              color: '#FFFFFF',
            }}
          >
            <BiText en="Protect first. Sip freely." ar="احمِ أولًا. وارتشف بحرّية." />
          </h2>

          <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.6, color: '#BFD8CB' }}>
            <BiText
              en="A small daily habit for your smile, made for every cup."
              ar="عادة يومية صغيرة لابتسامتك، تناسب كل كوب."
            />
          </p>

          <a
            href="#how"
            style={{
              background: '#BFD8CB',
              color: '#182B4B',
              fontWeight: 700,
              fontSize: '15px',
              padding: '14px 28px',
              borderRadius: '999px',
              textDecoration: 'none',
            }}
          >
            <BiText en="See how it works" ar="اكتشف كيف يعمل" />
          </a>
        </div>
      </div>
    </section>
  );
}
