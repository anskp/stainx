import { useState } from 'react';
import { TIN_VIEWS } from '../../data/homeData';
import { useLanguage } from '../../context/LanguageContext';
import { BiText } from '../common/BiText';
import { CheckIcon } from '../common/Icons';

export function ProductSection() {
  const [tinIndex, setTinIndex] = useState(1);
  const { isRtl, t } = useLanguage();
  const currentTin = TIN_VIEWS[tinIndex];

  return (
    <section id="product" className="mint" style={{ padding: '96px 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div
          className="prod"
          style={{
            background: '#F7F3EA',
            borderRadius: '32px',
            padding: '40px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '48px',
            alignItems: 'center',
            maxWidth: '1100px',
          }}
        >
          <div style={{ flex: '1 1 380px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '24px',
                aspectRatio: '1 / 1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={currentTin.img}
                alt={t(currentTin.label)}
                style={{ width: '86%', height: '86%', objectFit: 'contain' }}
              />
            </div>

            <div className="prod-thumbs" style={{ display: 'flex', gap: '12px' }}>
              {TIN_VIEWS.map((view, idx) => (
                <button
                  key={view.label}
                  type="button"
                  onClick={() => setTinIndex(idx)}
                  aria-label={`${isRtl ? 'عرض: ' : 'Show '}${t(view.label)}`}
                  style={{
                    width: '84px',
                    height: '84px',
                    padding: '8px',
                    borderRadius: '16px',
                    background: '#FFFFFF',
                    border: `2px solid ${idx === tinIndex ? '#182B4B' : '#D9D2C2'}`,
                  }}
                >
                  <img src={view.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </button>
              ))}
            </div>
          </div>

          <div style={{ flex: '1 1 380px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div className="prod-badges" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <span
                style={{
                  background: '#182B4B',
                  color: '#C9A96A',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  padding: '7px 14px',
                  borderRadius: '999px',
                }}
              >
                <BiText en="PATENTED FORMULA" ar="تركيبة حاصلة على براءة اختراع" />
              </span>
              <span
                style={{
                  background: '#BFD8CB',
                  color: '#182B4B',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  padding: '7px 14px',
                  borderRadius: '999px',
                }}
              >
                <BiText en="PEPPERMINT" ar="النعناع" />
              </span>
            </div>

            <h2
              className="h2"
              style={{
                margin: 0,
                fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                fontWeight: 800,
                fontSize: '46px',
                lineHeight: 1.08,
                color: '#182B4B',
              }}
            >
              <BiText en="StainX Peppermint" ar="StainX بنكهة النعناع" />
            </h2>

            <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.65, color: '#2A3A56' }}>
              <BiText
                en="Cool, clean peppermint in a pocket tin. Chew one pellet before tea or coffee to help protect your smile from new stains and keep your breath fresh."
                ar="نعناع منعش ونظيف في علبة جيب. امضغ حبة واحدة قبل الشاي أو القهوة للمساعدة في حماية ابتسامتك من البقع الجديدة والحفاظ على انتعاش نَفَسك."
              />
            </p>

            <div
              className="prod-list"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                borderTop: '1px solid #D9D2C2',
                paddingTop: '18px',
                fontSize: '15px',
                color: '#2A3A56',
              }}
            >
              <span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <CheckIcon size={18} stroke="#182B4B" strokeWidth={2} />
                Chew one pellet before tea or coffee
              </span>
              <span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <CheckIcon size={18} stroke="#182B4B" strokeWidth={2} />
                Pocket tin, made to carry all day
              </span>
              <span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <CheckIcon size={18} stroke="#182B4B" strokeWidth={2} />
                Cool, clean peppermint flavour
              </span>
            </div>

            <a
              href="#updates"
              className="prod-cta"
              style={{
                alignSelf: 'flex-start',
                background: '#182B4B',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '16px',
                padding: '15px 30px',
                borderRadius: '999px',
                textDecoration: 'none',
              }}
            >
              <BiText en="Coming soon · Get launch updates" ar="قريبًا · احصل على أخبار الإطلاق" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
