import { useState } from 'react';
import { ASSETS } from '../../data/assets';
import { FAQ_CATEGORIES } from '../../data/homeData';
import { useLanguage } from '../../context/LanguageContext';
import { BiText } from '../common/BiText';
import { ChevronDownIcon } from '../common/Icons';

export function FaqSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);
  const { t } = useLanguage();

  const currentCategory = FAQ_CATEGORIES[activeTab];

  return (
    <section id="faq" style={{ background: '#FFFFFF', padding: '96px 0' }}>
      <div
        className="faqwrap"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '56px',
          alignItems: 'flex-start',
        }}
      >
        <div
          className="faqhead"
          style={{ flex: '0 1 380px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}
        >
          <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: '#7D6226' }}>
            <BiText en="FAQ" ar="الأسئلة الشائعة" />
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
            <BiText en="Questions, answered." ar="أسئلتك، وإجاباتها." />
          </h2>
          <img
            className="faqimg"
            src={ASSETS.faqDesktop}
            alt="Open StainX tin on crushed ice with mint leaves"
            style={{ width: '100%', borderRadius: '24px', display: 'block' }}
          />
          <img
            className="faqimg-m"
            src={ASSETS.faqMobile}
            alt="Open StainX tin on crushed ice with mint leaves"
            style={{ display: 'none', width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: '18px' }}
          />
        </div>

        <div style={{ flex: '1 1 520px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="faqtabs" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {FAQ_CATEGORIES.map((category, idx) => {
              const selected = idx === activeTab;
              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => {
                    setActiveTab(idx);
                    setOpenIndex(0);
                  }}
                  style={{
                    padding: '11px 20px',
                    borderRadius: '999px',
                    fontSize: '14px',
                    fontWeight: 600,
                    minHeight: '44px',
                    border: '1.5px solid #182B4B',
                    background: selected ? '#182B4B' : 'transparent',
                    color: selected ? '#FFFFFF' : '#182B4B',
                  }}
                >
                  {t(category.name)} <span style={{ opacity: 0.7 }}>{category.items.length}</span>
                </button>
              );
            })}
          </div>

          <div className="faqlist" style={{ display: 'flex', flexDirection: 'column' }}>
            {currentCategory.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} style={{ borderBottom: '1px solid #D9D2C2' }}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex((prev) => (prev === idx ? -1 : idx))}
                    style={{
                      width: '100%',
                      background: 'none',
                      border: 'none',
                      padding: '22px 0',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '16px',
                      textAlign: 'left',
                      fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                      fontWeight: 700,
                      fontSize: '18px',
                      color: '#182B4B',
                    }}
                  >
                    {t(item.q)}
                    <ChevronDownIcon
                      style={{
                        flex: 'none',
                        transition: 'transform .25s',
                        transform: isOpen ? 'rotate(180deg)' : 'none',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <p
                      style={{
                        margin: '0 0 22px',
                        fontSize: '16px',
                        lineHeight: 1.65,
                        color: '#2A3A56',
                        maxWidth: '640px',
                      }}
                    >
                      {t(item.a)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <a
            id="contact"
            className="faqcta"
            href="mailto:stainxgum@gmail.com"
            style={{
              alignSelf: 'flex-start',
              border: '1.5px solid #182B4B',
              color: '#182B4B',
              fontWeight: 600,
              fontSize: '15px',
              padding: '13px 24px',
              borderRadius: '999px',
              textDecoration: 'none',
            }}
          >
            <BiText
              en="Still curious? Contact us · stainxgum@gmail.com"
              ar="هل لديك المزيد من الأسئلة؟ تواصل معنا · stainxgum@gmail.com"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
