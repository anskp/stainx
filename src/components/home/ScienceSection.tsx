import { BiText } from '../common/BiText';

export function ScienceSection() {
  return (
    <section id="science" className="sci" style={{ padding: 0 }}>
      <div
        className="sci-in"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '110px 24px',
          minHeight: '520px',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div className="sci-box" style={{ maxWidth: '520px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: '#C9A96A' }}>
            <BiText en="THE SCIENCE" ar="العلم" />
          </div>
          <h2
            className="h2"
            style={{
              margin: 0,
              fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
              fontWeight: 800,
              fontSize: '48px',
              lineHeight: 1.08,
              color: '#FFFFFF',
            }}
          >
            <BiText
              en="A light protective layer, before the stain."
              ar="طبقة واقية خفيفة، قبل ظهور البقعة."
            />
          </h2>
          <p
            className="sci-p"
            style={{
              margin: 0,
              fontSize: '15px',
              lineHeight: 1.65,
              color: '#F7F3EA',
              textShadow:
                '0 0 1px #0E1A30, 1px 1px 0 #0E1A30, -1px -1px 0 #0E1A30, 1px -1px 0 #0E1A30, -1px 1px 0 #0E1A30',
            }}
          >
            <BiText
              en="As you chew, StainX forms a light protective layer on your enamel that helps hold back the colour compounds in tea and coffee. Toothpaste cleans after. StainX protects before."
              ar="أثناء المضغ، يكوّن StainX طبقة واقية خفيفة على مينا أسنانك تساعد على صدّ مركّبات اللون في الشاي والقهوة. معجون الأسنان ينظّف بعد ذلك. أما StainX فيحمي قبل ذلك."
            />
          </p>
        </div>
      </div>
    </section>
  );
}
