import { useEffect } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { BiText } from '../components/common/BiText';
import { CheckIcon, InstagramIcon, LocationPinIcon, MailIcon } from '../components/common/Icons';

const FORMSPREE_FORM_ID = 'mbgonwek';

export function ContactPage() {
  const [state, handleSubmit, reset] = useForm(FORMSPREE_FORM_ID);

  useEffect(() => {
    document.title = 'Contact us — StainX';
  }, []);

  const inputStyle = {
    height: '50px',
    borderRadius: '14px',
    border: '1.5px solid #C9C0AD',
    background: '#FFFFFF',
    color: '#0E1A30',
    padding: '0 16px',
    fontSize: '15px',
    fontFamily: 'inherit',
    boxSizing: 'border-box' as const,
    width: '100%',
  };

  return (
    <>
      <section
        className="os-hero"
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '88px 24px 48px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.2em',
            color: '#7D6226',
          }}
        >
          <span style={{ width: '32px', height: '1px', background: '#7D6226' }} />
          <BiText en="CONTACT US" ar="اتصل بنا" />
          <span style={{ width: '32px', height: '1px', background: '#7D6226' }} />
        </div>

        <h1
          className="os-h1"
          style={{
            margin: 0,
            fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
            fontWeight: 800,
            fontSize: '72px',
            lineHeight: 1.04,
            letterSpacing: '-0.02em',
            color: '#182B4B',
          }}
        >
          <BiText en="Get in touch" ar="تواصل معنا" />
        </h1>

        <p className="os-tag" style={{ margin: 0, fontSize: '20px', lineHeight: 1.55, color: '#2A3A56', maxWidth: '640px' }}>
          <BiText
            en="Questions about StainX, partnerships or launch plans? Write to us. We read every message and reply as soon as we can."
            ar="هل لديك أسئلة عن StainX أو شراكات أو خطط الإطلاق؟ راسلنا. نقرأ كل رسالة ونردّ في أقرب وقت ممكن."
          />
        </p>
      </section>

      <section className="os-sec" style={{ maxWidth: '1280px', margin: '0 auto', padding: '16px 24px 96px' }}>
        <div className="ct-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'stretch' }}>
          <div
            className="ct-card"
            style={{
              flex: '1 1 400px',
              minWidth: 0,
              background: '#EFE8D8',
              borderRadius: '28px',
              padding: '40px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <h2
              className="h2"
              style={{
                margin: 0,
                fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                fontWeight: 800,
                fontSize: '36px',
                lineHeight: 1.15,
                color: '#182B4B',
              }}
            >
              <BiText en="Speak with our team" ar="تحدّث مع فريقنا" />
            </h2>
            <p className="os-p" style={{ margin: '0 0 8px', fontSize: '16px', lineHeight: 1.65, color: '#2A3A56' }}>
              <BiText
                en="Email is the quickest way to reach us. You can also find us on Instagram."
                ar="البريد الإلكتروني هو أسرع طريقة للوصول إلينا. يمكنك أيضًا إيجادنا على إنستغرام."
              />
            </p>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', padding: '20px 0', borderBottom: '1px solid #D9D2C2' }}>
              <div
                style={{
                  flex: 'none',
                  width: '48px',
                  height: '48px',
                  borderRadius: '999px',
                  background: '#182B4B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MailIcon />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
                <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.16em', color: '#7D6226' }}>
                  <BiText en="EMAIL" ar="البريد الإلكتروني" />
                </div>
                <a
                  href="mailto:stainxgum@gmail.com"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                    fontWeight: 800,
                    fontSize: '19px',
                    color: '#182B4B',
                    textDecoration: 'none',
                    overflowWrap: 'anywhere',
                  }}
                >
                  stainxgum@gmail.com
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', padding: '20px 0', borderBottom: '1px solid #D9D2C2' }}>
              <div
                style={{
                  flex: 'none',
                  width: '48px',
                  height: '48px',
                  borderRadius: '999px',
                  background: '#182B4B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <InstagramIcon size={22} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
                <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.16em', color: '#7D6226' }}>
                  <BiText en="INSTAGRAM" ar="إنستغرام" />
                </div>
                <a
                  href="https://www.instagram.com/stainxgum/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                    fontWeight: 800,
                    fontSize: '19px',
                    color: '#182B4B',
                    textDecoration: 'none',
                    overflowWrap: 'anywhere',
                  }}
                >
                  @stainxgum
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', padding: '20px 0', borderBottom: '1px solid #D9D2C2' }}>
              <div
                style={{
                  flex: 'none',
                  width: '48px',
                  height: '48px',
                  borderRadius: '999px',
                  background: '#182B4B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <LocationPinIcon />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
                <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.16em', color: '#7D6226' }}>
                  <BiText en="BASED IN" ar="مقرّنا" />
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                    fontWeight: 800,
                    fontSize: '19px',
                    color: '#182B4B',
                    textDecoration: 'none',
                    overflowWrap: 'anywhere',
                  }}
                >
                  <BiText en="Mangalore, Karnataka, India" ar="مانغالور، كارناتاكا، الهند" />
                </div>
                <div style={{ fontSize: '14px', color: '#2A3A56' }}>StainX Private Limited</div>
              </div>
            </div>
          </div>

          <div
            className="ct-card"
            style={{
              flex: '1 1 480px',
              minWidth: 0,
              background: '#FFFFFF',
              borderRadius: '28px',
              padding: '40px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h2
                className="h2"
                style={{
                  margin: 0,
                  fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                  fontWeight: 800,
                  fontSize: '36px',
                  lineHeight: 1.15,
                  color: '#182B4B',
                }}
              >
                <BiText en="Send us a message" ar="أرسل لنا رسالة" />
              </h2>
              <p className="os-p" style={{ margin: 0, fontSize: '16px', lineHeight: 1.65, color: '#2A3A56' }}>
                <BiText
                  en="Fill this in and press Send. We read every message and reply as soon as we can."
                  ar="املأ النموذج ثم اضغط إرسال. نقرأ كل رسالة ونردّ في أقرب وقت ممكن."
                />
              </p>
            </div>

            {state.succeeded ? (
              <div
                role="status"
                style={{
                  background: '#EFE8D8',
                  borderRadius: '20px',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  alignItems: 'flex-start',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '999px',
                    background: '#BFD8CB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CheckIcon size={22} stroke="#182B4B" strokeWidth={2.25} />
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                    fontWeight: 800,
                    fontSize: '22px',
                    color: '#182B4B',
                  }}
                >
                  <BiText en="Thanks — we'll get back to you." ar="شكرًا — سنتواصل معك قريبًا." />
                </div>
                <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: '#2A3A56' }}>
                  <BiText
                    en="Your message has been sent to our team. We'll reply as soon as we can."
                    ar="تم إرسال رسالتك إلى فريقنا. سنردّ عليك في أقرب وقت ممكن."
                  />
                </p>
                <button
                  type="button"
                  onClick={reset}
                  style={{
                    background: '#182B4B',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '14px',
                    padding: '12px 24px',
                    borderRadius: '999px',
                    border: 'none',
                  }}
                >
                  <BiText en="Send another message" ar="إرسال رسالة أخرى" />
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ display: 'none' }}
                />

                <div className="ct-row2" style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ flex: '1 1 0', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label htmlFor="cfirst" style={{ fontSize: '14px', fontWeight: 600, color: '#182B4B' }}>
                      <BiText en="First name" ar="الاسم الأول" />
                    </label>
                    <input
                      id="cfirst"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      required
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ flex: '1 1 0', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label htmlFor="clast" style={{ fontSize: '14px', fontWeight: 600, color: '#182B4B' }}>
                      <BiText en="Last name" ar="اسم العائلة" />
                    </label>
                    <input
                      id="clast"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      required
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label htmlFor="cemail" style={{ fontSize: '14px', fontWeight: 600, color: '#182B4B' }}>
                    <BiText en="Email" ar="البريد الإلكتروني" />
                  </label>
                  <input
                    id="cemail"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    style={inputStyle}
                  />
                  <div style={{ fontSize: '13px', color: '#B42318' }}>
                    <ValidationError prefix="Email" field="email" errors={state.errors} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label htmlFor="cmsg" style={{ fontSize: '14px', fontWeight: 600, color: '#182B4B' }}>
                    <BiText en="How can we help?" ar="كيف يمكننا مساعدتك؟" />
                  </label>
                  <textarea
                    id="cmsg"
                    name="message"
                    rows={6}
                    required
                    style={{
                      borderRadius: '14px',
                      border: '1.5px solid #C9C0AD',
                      background: '#FFFFFF',
                      color: '#0E1A30',
                      padding: '14px 16px',
                      fontSize: '15px',
                      fontFamily: 'inherit',
                      lineHeight: 1.5,
                      boxSizing: 'border-box',
                      width: '100%',
                      resize: 'vertical',
                    }}
                  />
                  <div style={{ fontSize: '13px', color: '#B42318' }}>
                    <ValidationError prefix="Message" field="message" errors={state.errors} />
                  </div>
                </div>

                <div style={{ fontSize: '14px', color: '#B42318' }}>
                  <ValidationError errors={state.errors} />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  style={{
                    alignSelf: 'flex-start',
                    background: '#182B4B',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '15px',
                    padding: '15px 30px',
                    borderRadius: '999px',
                    border: 'none',
                    opacity: state.submitting ? 0.7 : 1,
                    cursor: state.submitting ? 'not-allowed' : 'pointer',
                  }}
                >
                  {state.submitting ? (
                    <BiText en="Sending..." ar="جارٍ الإرسال..." />
                  ) : (
                    <BiText en="Send message" ar="إرسال الرسالة" />
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
