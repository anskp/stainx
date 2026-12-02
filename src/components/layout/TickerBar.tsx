import { Fragment } from 'react';
import { TICKER_ITEMS } from '../../data/navigation';
import { useLanguage } from '../../context/LanguageContext';

export function TickerBar() {
  const { t } = useLanguage();
  const translated = TICKER_ITEMS.map(t);
  const tickerRepeated = [...translated, ...translated, ...translated, ...translated];

  return (
    <div
      style={{
        background: '#0E1A30',
        color: '#BFD8CB',
        fontSize: '13px',
        fontWeight: 600,
        letterSpacing: '0.04em',
        padding: '10px 0',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
      }}
    >
      <div className="tick">
        {tickerRepeated.map((item, idx) => (
          <Fragment key={idx}>
            <span style={{ padding: '0 28px' }}>{item}</span>
            <span style={{ color: '#C9A96A' }}>•</span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
