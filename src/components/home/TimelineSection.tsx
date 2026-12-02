import { useRef } from 'react';
import { ASSETS } from '../../data/assets';
import { TIMELINE_MOMENTS } from '../../data/homeData';
import { useLanguage } from '../../context/LanguageContext';
import { BiText } from '../common/BiText';
import { NextArrowIcon, PrevArrowIcon } from '../common/Icons';

export function TimelineSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { t } = useLanguage();

  const scrollTrack = (offset: number) => {
    trackRef.current?.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section style={{ background: '#182B4B', padding: '96px 0' }}>
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '24px',
          flexWrap: 'wrap',
          marginBottom: '40px',
        }}
      >
        <div style={{ maxWidth: '620px' }}>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: '#C9A96A',
              marginBottom: '14px',
            }}
          >
            <BiText en="BETWEEN SIPS" ar="بين الرشفات" />
          </div>
          <h2
            className="h2"
            style={{
              margin: '0 0 14px',
              fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
              fontWeight: 800,
              fontSize: '48px',
              lineHeight: 1.08,
              color: '#FFFFFF',
            }}
          >
            <BiText en="Your day is full of stain moments." ar="يومك مليء بلحظات التبقّع." />
          </h2>
          <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.6, color: '#BFD8CB' }}>
            <BiText
              en="Most care starts after the stain. Every cup between brushes is a new chance for colour to settle on enamel."
              ar="تبدأ معظم العناية بعد ظهور البقعة. وكل كوب بين مرات التنظيف فرصة جديدة لاستقرار اللون على المينا."
            />
          </p>
        </div>

        <div className="tlarrows" style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            onClick={() => scrollTrack(-340)}
            aria-label="Previous"
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '999px',
              border: '1.5px solid #8FA6C8',
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <PrevArrowIcon stroke="#F7F3EA" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(340)}
            aria-label="Next"
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '999px',
              border: '1.5px solid #8FA6C8',
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <NextArrowIcon stroke="#F7F3EA" />
          </button>
        </div>
      </div>

      <div
        id="tl"
        ref={trackRef}
        className="snap tlrow"
        style={{
          display: 'flex',
          gap: '20px',
          overflowX: 'auto',
          padding: '0 max(24px, calc((100% - 1232px) / 2))',
          scrollPaddingLeft: 'max(24px, calc((100% - 1232px) / 2))',
        }}
      >
        {TIMELINE_MOMENTS.map((item) => (
          <div
            key={item.time}
            className="card"
            style={{
              flex: '0 0 300px',
              minWidth: 0,
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              aspectRatio: '4 / 5',
            }}
          >
            <img
              src={item.img}
              alt={item.alt}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                left: '14px',
                right: '14px',
                bottom: '14px',
                background: '#182B4B',
                borderRadius: '16px',
                padding: '16px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.14em', color: '#C9A96A' }}>
                {t(item.time)}
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                  fontWeight: 700,
                  fontSize: '19px',
                  color: '#FFFFFF',
                }}
              >
                {t(item.title)}
              </div>
              <div style={{ fontSize: '14px', lineHeight: 1.5, color: '#BFD8CB' }}>
                {t(item.text)}
              </div>
            </div>
          </div>
        ))}

        <div
          className="card"
          style={{
            flex: '0 0 340px',
            minWidth: 0,
            position: 'relative',
            borderRadius: '24px',
            overflow: 'hidden',
            aspectRatio: '4 / 5',
            border: '2px solid #C9A96A',
          }}
        >
          <img
            src={ASSETS.timelineFixTin}
            alt="Open StainX tin on sage paper beside a glass of chai"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              padding: '26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div
              style={{
                alignSelf: 'flex-start',
                background: '#C9A96A',
                color: '#182B4B',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                padding: '6px 12px',
                borderRadius: '999px',
              }}
            >
              <BiText en="THE FIX" ar="الحل" />
            </div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                fontWeight: 800,
                fontSize: '28px',
                lineHeight: 1.15,
                color: '#182B4B',
              }}
            >
              <BiText en="One pellet before each cup." ar="حبة واحدة قبل كل كوب." />
            </div>
          </div>
          <a
            href="#how"
            style={{
              position: 'absolute',
              left: '20px',
              right: '20px',
              bottom: '20px',
              textAlign: 'center',
              background: '#182B4B',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '15px',
              padding: '14px',
              borderRadius: '999px',
              textDecoration: 'none',
            }}
          >
            <BiText en="See how it works" ar="اكتشف كيف يعمل" />
          </a>
        </div>

        <div style={{ flex: '0 0 4px' }} />
      </div>
    </section>
  );
}
