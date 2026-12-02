import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../../data/assets';
import { FOOTER_EXPLORE_LINKS, SOCIAL_LINKS } from '../../data/navigation';
import { useLanguage } from '../../context/LanguageContext';
import { BiText } from '../common/BiText';
import { SocialIcon } from '../common/Icons';

export function Footer() {
  const [subbed, setSubbed] = useState(false);
  const [email, setEmail] = useState('');
  const { isRtl } = useLanguage();

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubbed(true);
  };

  return (
    <footer
      id="updates"
      className="ft"
      style={{ background: '#0E1A30', color: '#F7F3EA', padding: '80px 0 40px' }}
    >
      <div
        className="ftin"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '56px',
        }}
      >
        <div
          className="fttop"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', justifyContent: 'space-between' }}
        >
          <div
            style={{
              flex: '1 1 380px',
              minWidth: 0,
              maxWidth: '460px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <img
              src={ASSETS.logoWhite}
              className="ftlogo"
              alt="stainx"
              style={{ height: '44px', width: 'auto', display: 'block', alignSelf: 'flex-start' }}
            />
            <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: '#C9A96A' }}>
              <BiText en="PREVENTIVE ORAL CARE" ar="العناية الوقائية بالفم" />
            </div>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: '#BFD8CB' }}>
              <BiText
                en="Launch news and smile tips, once a month. No spam."
                ar="أخبار الإطلاق ونصائح للابتسامة، مرة في الشهر. بلا رسائل مزعجة."
              />
            </p>

            {!subbed ? (
              <form
                className="ftform"
                onSubmit={handleSubscribe}
                style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}
              >
                <label
                  htmlFor="em"
                  style={{
                    position: 'absolute',
                    width: '1px',
                    height: '1px',
                    overflow: 'hidden',
                    clip: 'rect(0 0 0 0)',
                  }}
                >
                  <BiText en="Email address" ar="البريد الإلكتروني" />
                </label>
                <input
                  id="em"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isRtl ? 'بريدك الإلكتروني' : 'Your email'}
                  style={{
                    flex: '1 1 220px',
                    minWidth: 0,
                    height: '50px',
                    borderRadius: '999px',
                    border: '1.5px solid #8FA6C8',
                    background: 'transparent',
                    color: '#FFFFFF',
                    padding: '0 20px',
                    fontSize: '15px',
                    fontFamily: 'inherit',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    height: '50px',
                    padding: '0 26px',
                    borderRadius: '999px',
                    border: 'none',
                    background: '#BFD8CB',
                    color: '#182B4B',
                    fontWeight: 700,
                    fontSize: '15px',
                  }}
                >
                  <BiText en="Subscribe" ar="اشترك" />
                </button>
              </form>
            ) : (
              <p style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: '#BFD8CB' }}>
                <BiText en="Thanks — you're on the list." ar="شكرًا — أصبحت ضمن القائمة." />
              </p>
            )}
          </div>

          <div className="ftcols" style={{ display: 'flex', gap: '64px', flexWrap: 'wrap', fontSize: '15px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: '#8FA6C8' }}>
                <BiText en="EXPLORE" ar="استكشف" />
              </div>
              {FOOTER_EXPLORE_LINKS.map((link) => (
                <Link key={link.to} to={link.to} style={{ color: '#F7F3EA', textDecoration: 'none' }}>
                  <BiText en={link.en} ar={link.ar} />
                </Link>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: '#8FA6C8' }}>
                <BiText en="SUPPORT" ar="الدعم" />
              </div>
              <Link to="/contact" style={{ color: '#F7F3EA', textDecoration: 'none' }}>
                <BiText en="Contact" ar="اتصل بنا" />
              </Link>
              <Link to="/#faq" style={{ color: '#F7F3EA', textDecoration: 'none' }}>
                <BiText en="Privacy policy" ar="سياسة الخصوصية" />
              </Link>
              <Link to="/#faq" style={{ color: '#F7F3EA', textDecoration: 'none' }}>
                <BiText en="Terms" ar="الشروط" />
              </Link>
            </div>

            <div className="ftfollow" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', color: '#8FA6C8' }}>
                <BiText en="FOLLOW" ar="تابعنا" />
              </div>
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="soc"
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: '#F7F3EA',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <SocialIcon name={social.icon} />
                  <span className="soclbl">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="ftlegal"
          style={{
            borderTop: '1px solid #2A3A56',
            paddingTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px',
            justifyContent: 'space-between',
            fontSize: '13px',
            color: '#8FA6C8',
          }}
        >
          <span>
            <BiText
              en="© 2026 StainX Private Limited · Mangalore, India"
              ar="© 2026 StainX Private Limited · مانغالور، الهند"
            />
          </span>
          <span>
            <BiText
              en="StainX is a preventive oral-care gum. It is not a medicine or a smoking-cessation aid."
              ar="StainX علكة للعناية الوقائية بالفم. وهي ليست دواءً ولا وسيلة للإقلاع عن التدخين."
            />
          </span>
        </div>
      </div>
    </footer>
  );
}
