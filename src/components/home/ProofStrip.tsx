import { PROOF_ITEMS } from '../../data/homeData';
import { useLanguage } from '../../context/LanguageContext';
import { CheckIcon } from '../common/Icons';

export function ProofStrip() {
  const { t } = useLanguage();
  const translated = PROOF_ITEMS.map(t);
  const items = [...translated, ...translated];

  return (
    <div
      style={{
        background: '#BFD8CB',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        padding: '18px 0',
        borderBottom: '1px solid #D9D2C2',
      }}
    >
      <div className="tick" style={{ animationDuration: '46s' }}>
        {items.map((item, idx) => (
          <span
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0 36px',
              fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
              fontWeight: 700,
              fontSize: '16px',
              color: '#182B4B',
            }}
          >
            <CheckIcon size={18} stroke="#182B4B" strokeWidth={2} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
