import { Link } from 'react-router-dom';
import { ASSETS } from '../../data/assets';
import { PARTNER_LOGOS } from '../../data/homeData';
import { BiText } from '../common/BiText';
import { RightArrowIcon } from '../common/Icons';

export function FoundersSection() {
  return (
    <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '96px 24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', alignItems: 'center' }}>
        <figure
          style={{
            flex: '0 1 420px',
            minWidth: 0,
            width: '100%',
            maxWidth: '420px',
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <img
            src={ASSETS.coFounders}
            alt="StainX co-founders Dr. Fathima Nuzha and Ahamed Rameez"
            style={{
              width: '100%',
              aspectRatio: '4 / 5',
              objectFit: 'cover',
              borderRadius: '28px',
              display: 'block',
            }}
          />
          <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
            <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                  fontWeight: 800,
                  fontSize: '18px',
                  color: '#182B4B',
                }}
              >
                Dr. Fathima Nuzha
              </span>
              <span style={{ fontSize: '13px', color: '#7D6226', fontWeight: 600 }}>
                <BiText en="Co-founder" ar="شريك مؤسس" />
              </span>
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', textAlign: 'right' }}>
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                  fontWeight: 800,
                  fontSize: '18px',
                  color: '#182B4B',
                }}
              >
                Ahamed Rameez
              </span>
              <span style={{ fontSize: '13px', color: '#7D6226', fontWeight: 600 }}>
                <BiText en="Co-founder" ar="شريك مؤسس" />
              </span>
            </span>
          </figcaption>
        </figure>

        <div style={{ flex: '1 1 460px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: '#7D6226' }}>
            <BiText en="WHO'S BEHIND IT" ar="من يقف وراءه" />
          </div>
          <h2
            className="h2"
            style={{
              margin: 0,
              fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
              fontWeight: 800,
              fontSize: '44px',
              lineHeight: 1.1,
              color: '#182B4B',
            }}
          >
            <BiText
              en="Built by dental expertise, tested in the lab."
              ar="صُنع بخبرة في طب الأسنان، واختُبر في المختبر."
            />
          </h2>
          <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.65, color: '#2A3A56' }}>
            <BiText
              en="StainX was founded by Dr. Fathima Nuzha, a dental professional passionate about innovation in preventive oral care, and Ahamed Rameez, an entrepreneur with over a decade of experience in business and management. Together, they combine dental expertise and business vision to create innovative solutions that make everyday oral care smarter and more accessible."
              ar="تأسست StainX على يد Dr. Fathima Nuzha، وهي متخصصة في طب الأسنان وشغوفة بالابتكار في العناية الوقائية بالفم، وAhamed Rameez، رائد أعمال لديه أكثر من عشر سنوات من الخبرة في الأعمال والإدارة. معًا، يجمعان بين خبرة طب الأسنان والرؤية التجارية لابتكار حلول تجعل العناية اليومية بالفم أذكى وأكثر سهولة."
            />
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '12px',
              marginTop: '8px',
            }}
          >
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.alt}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  height: '96px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '12px 16px',
                  boxSizing: 'border-box',
                }}
              >
                <img
                  src={partner.img}
                  alt={partner.alt}
                  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block' }}
                />
              </div>
            ))}
          </div>

          <Link
            to="/our-story"
            className="storybtn"
            style={{
              alignSelf: 'flex-start',
              marginTop: '8px',
              background: '#182B4B',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '15px',
              padding: '14px 28px',
              borderRadius: '999px',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            Read our story
            <RightArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
