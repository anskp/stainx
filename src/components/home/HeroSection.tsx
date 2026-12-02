import { BiText } from '../common/BiText';

export function HeroSection() {
  return (
    <section id="top" className="hero">
      <div
        className="hero-in"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '72px 24px',
          minHeight: '620px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div
          className="herostack"
          style={{ maxWidth: '560px', display: 'flex', flexDirection: 'column', gap: '22px' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: '#7D6226',
            }}
          >
            <span style={{ width: '40px', height: '1px', background: '#7D6226' }} />
            <BiText en="BEFORE THE SIP" ar="قبل الرشفة" />
          </div>

          <h1
            className="h1 herotxt"
            style={{
              margin: 0,
              fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
              fontWeight: 800,
              fontSize: '72px',
              lineHeight: 1.04,
              letterSpacing: '-0.02em',
              color: '#182B4B',
            }}
          >
            <BiText en="Chew before you sip." ar="امضغ قبل أن ترتشف." />
          </h1>

          <p className="herotxt" style={{ margin: 0, fontSize: '17px', lineHeight: 1.6, color: '#2A3A56' }}>
            <BiText
              en="A peppermint gum that helps protect your enamel against new tea and coffee stains — chewed before the first sip, not scrubbed at after."
              ar="علكة بنكهة النعناع تساعد على حماية مينا أسنانك من بقع الشاي والقهوة الجديدة — تُمضغ قبل الرشفة الأولى، لا أن تُزال بالفرك بعدها."
            />
          </p>

          <div className="herobtns" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <a
              href="#how"
              style={{
                background: '#182B4B',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '16px',
                padding: '16px 30px',
                borderRadius: '999px',
                textDecoration: 'none',
              }}
            >
              <BiText en="See how it works" ar="اكتشف كيف يعمل" />
            </a>
            <a
              href="#science"
              className="herosci"
              style={{
                border: '1.5px solid #182B4B',
                color: '#182B4B',
                fontWeight: 600,
                fontSize: '16px',
                padding: '14.5px 28px',
                borderRadius: '999px',
                textDecoration: 'none',
              }}
            >
              <BiText en="The science" ar="العلم" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
