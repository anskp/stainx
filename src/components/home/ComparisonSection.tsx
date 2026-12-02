import { COMPARE_HEADS, COMPARE_ROWS } from '../../data/homeData';
import { useLanguage } from '../../context/LanguageContext';
import { BiText } from '../common/BiText';
import { CheckIcon, CrossIcon } from '../common/Icons';

export function ComparisonSection() {
  const { t } = useLanguage();

  return (
    <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '96px 24px' }}>
      <div
        style={{
          fontSize: '12px',
          fontWeight: 600,
          letterSpacing: '0.2em',
          color: '#7D6226',
          marginBottom: '14px',
        }}
      >
        <BiText en="SIDE BY SIDE" ar="جنبًا إلى جنب" />
      </div>

      <h2
        className="h2"
        style={{
          margin: '0 0 40px',
          fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
          fontWeight: 800,
          fontSize: '48px',
          lineHeight: 1.08,
          color: '#182B4B',
          maxWidth: '720px',
        }}
      >
        <BiText
          en="Everything else works after. StainX works before."
          ar="كل شيء آخر يعمل بعد ذلك. أما StainX فيعمل قبل ذلك."
        />
      </h2>

      <div className="cmphint" style={{ display: 'none', fontSize: '13px', fontWeight: 600, color: '#7D6226', margin: '-24px 0 12px' }}>
        <BiText en="Swipe to compare →" ar="اسحب للمقارنة ←" />
      </div>

      <div className="cmpwrap" style={{ overflowX: 'auto', background: '#FFFFFF', borderRadius: '28px', padding: '12px' }}>
        <table className="cmp" style={{ width: '100%', minWidth: '860px', borderCollapse: 'collapse', fontSize: '15px' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '18px', width: '220px' }} />
              {COMPARE_HEADS.map((head, idx) => (
                <th
                  key={head.name}
                  style={{
                    padding: '18px 12px',
                    verticalAlign: 'bottom',
                    ...(idx === 0
                      ? { background: '#182B4B', color: '#FFFFFF', borderRadius: '18px 18px 0 0' }
                      : { color: '#182B4B' }),
                  }}
                >
                  <img
                    src={head.img}
                    alt=""
                    style={{
                      width: '92px',
                      height: '92px',
                      objectFit: 'contain',
                      display: 'block',
                      margin: '0 auto 10px',
                    }}
                  />
                  <div style={{ fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif", fontWeight: 700, fontSize: '15px' }}>
                    {t(head.name)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {COMPARE_ROWS.map((row) => (
              <tr key={row.label} style={{ borderTop: '1px solid #D9D2C2' }}>
                <td style={{ padding: '18px', fontWeight: 600, color: '#182B4B' }}>{t(row.label)}</td>
                {row.cells.map((cell, idx) => (
                  <td
                    key={idx}
                    style={{
                      padding: '18px 12px',
                      textAlign: 'center',
                      verticalAlign: 'middle',
                      ...(idx === 0
                        ? { background: '#BFD8CB', color: '#182B4B', fontWeight: 700 }
                        : { color: '#2A3A56' }),
                    }}
                  >
                    {cell === true && (
                      <CheckIcon
                        size={22}
                        stroke={idx === 0 ? '#182B4B' : '#2A3A56'}
                        strokeWidth={2.25}
                        ariaLabel="Yes"
                      />
                    )}
                    {cell === false && <CrossIcon />}
                    {typeof cell === 'string' && <span>{t(cell)}</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
