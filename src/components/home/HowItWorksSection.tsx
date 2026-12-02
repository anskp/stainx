import { useState } from 'react';
import { HOW_STEPS } from '../../data/homeData';
import { useLanguage } from '../../context/LanguageContext';
import { BiText } from '../common/BiText';
import { NextArrowIcon, PrevArrowIcon } from '../common/Icons';

export function HowItWorksSection() {
  const [step, setStep] = useState(0);
  const { isRtl, t } = useLanguage();
  const current = HOW_STEPS[step];

  return (
    <section id="how" style={{ maxWidth: '1280px', margin: '0 auto', padding: '96px 24px' }}>
      <div
        style={{
          fontSize: '12px',
          fontWeight: 600,
          letterSpacing: '0.2em',
          color: '#7D6226',
          marginBottom: '14px',
        }}
      >
        <BiText en="HOW IT WORKS" ar="كيف يعمل" />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', alignItems: 'center' }}>
        <div
          style={{
            flex: '1 1 560px',
            minWidth: 0,
            borderRadius: '28px',
            overflow: 'hidden',
            aspectRatio: '4 / 3',
            background: '#182B4B',
          }}
        >
          <img
            src={current.img}
            alt={current.alt}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        <div
          className="stepcol"
          style={{
            flex: '1 1 380px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
          }}
        >
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
              fontWeight: 700,
              fontSize: '15px',
              color: '#7D6226',
              letterSpacing: '0.08em',
            }}
          >
            0{step + 1} / 04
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
            {t(current.title)}
          </h2>

          <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.65, color: '#2A3A56', minHeight: '90px' }}>
            {t(current.text)}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <button
              type="button"
              onClick={() => setStep((prev) => (prev + 3) % 4)}
              aria-label="Previous step"
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '999px',
                border: '1.5px solid #182B4B',
                background: 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PrevArrowIcon stroke="#182B4B" />
            </button>

            <div style={{ display: 'flex', gap: '8px' }}>
              {HOW_STEPS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStep(idx)}
                  aria-label={`${isRtl ? 'الخطوة ' : 'Step '}${idx + 1}`}
                  style={{
                    height: '10px',
                    border: 'none',
                    borderRadius: '999px',
                    padding: 0,
                    transition: 'all .3s',
                    width: idx === step ? '32px' : '10px',
                    background: idx === step ? '#182B4B' : '#D9D2C2',
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStep((prev) => (prev + 1) % 4)}
              aria-label="Next step"
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '999px',
                border: 'none',
                background: '#182B4B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <NextArrowIcon stroke="#FFFFFF" />
            </button>
          </div>

          <a
            href="#science"
            style={{
              alignSelf: 'flex-start',
              background: '#BFD8CB',
              color: '#182B4B',
              fontWeight: 700,
              fontSize: '15px',
              padding: '14px 26px',
              borderRadius: '999px',
              textDecoration: 'none',
            }}
          >
            <BiText en="Explore the science" ar="اكتشف العلم" />
          </a>
        </div>
      </div>
    </section>
  );
}
