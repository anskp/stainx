import { useEffect } from 'react';
import { ASSETS } from '../data/assets';
import { BiText } from '../components/common/BiText';

export function OurStoryPage() {
  useEffect(() => {
    document.title = 'Our story — StainX';
  }, []);

  return (
    <>
      <section
        className="os-hero"
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '88px 24px 64px',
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
          STAINX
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
          <BiText en="Our Story" ar="قصتنا" />
        </h1>
      </section>

      <section id="journey" className="os-sec" style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px 96px' }}>
        <div className="os-journey" style={{ display: 'flex', flexWrap: 'wrap', gap: '56px', alignItems: 'center' }}>
          <div style={{ flex: '1 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
              <span style={{ width: '40px', height: '1px', background: '#7D6226' }} />
              <BiText en="THE JOURNEY" ar="الرحلة" />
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
              <BiText en="It Started With a Problem. And a Question." ar="بدأ الأمر بمشكلة. وسؤال." />
            </h2>

            <p className="os-p" style={{ margin: 0, fontSize: '17px', lineHeight: 1.7, color: '#2A3A56' }}>
              <BiText
                en="In her dental practice, Dr. Fathima Nuzha often met patients troubled by recurring tooth stains. Despite regular cleaning and polishing, the stains kept coming back."
                ar="في عيادتها لطب الأسنان، كانت Dr. Fathima Nuzha تلتقي كثيرًا بمرضى يعانون من تبقّع الأسنان المتكرر. ورغم التنظيف والتلميع المنتظمين، كانت البقع تعود من جديد."
              />
            </p>

            <p className="os-p" style={{ margin: 0, fontSize: '17px', lineHeight: 1.7, color: '#2A3A56' }}>
              <BiText
                en="For many, correcting them meant repeated dental visits, procedures that could feel uncomfortable, added expense and the inconvenience of constantly treating the same concern."
                ar="وبالنسبة إلى كثيرين، كان علاجها يعني زيارات متكررة للطبيب، وإجراءات قد تكون غير مريحة، وتكلفة إضافية، وعناء معالجة المشكلة نفسها مرة بعد مرة."
              />
            </p>

            <p className="os-p" style={{ margin: 0, fontSize: '17px', lineHeight: 1.7, color: '#2A3A56' }}>
              <BiText
                en="She noticed another gap: while there were ways to remove existing stains, there was no convenient everyday solution specifically designed to help prevent them from forming in the first place."
                ar="ولاحظت فجوة أخرى: ففي حين توجد طرق لإزالة البقع الموجودة، لم يكن هناك حل يومي سهل مصمَّم خصيصًا للمساعدة على منعها من التكوّن من الأساس."
              />
            </p>

            <blockquote
              className="os-quote"
              style={{
                margin: '8px 0 0',
                background: '#182B4B',
                color: '#FFFFFF',
                borderRadius: '24px',
                padding: '28px 32px',
                fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
                fontWeight: 700,
                fontSize: '24px',
                lineHeight: 1.35,
              }}
            >
              <BiText
                en="What if we could focus on prevention, rather than constantly correcting the problem?"
                ar="ماذا لو ركّزنا على الوقاية، بدلًا من علاج المشكلة باستمرار؟"
              />
            </blockquote>
          </div>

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
        </div>
      </section>

      <section id="mission" className="os-sec" style={{ background: '#EFE8D8', padding: '96px 24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <div style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
              <span style={{ width: '40px', height: '1px', background: '#7D6226' }} />
              <BiText en="OUR MISSION" ar="مهمتنا" />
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
              <BiText en="A Clinical Concern Became a Bigger Mission." ar="تحوّل همّ سريري إلى مهمة أكبر." />
            </h2>

            <p className="os-p" style={{ margin: 0, fontSize: '17px', lineHeight: 1.7, color: '#2A3A56' }}>
              <BiText
                en="Her patient’s frustrations became her motivation. Determined to explore a different approach, she began investigating the science behind tooth staining and preventive care."
                ar="أصبحت معاناة مرضاها دافعًا لها. وبعزمٍ على استكشاف نهج مختلف، بدأت تبحث في العلم وراء تبقّع الأسنان والعناية الوقائية."
              />
            </p>

            <p className="os-p" style={{ margin: 0, fontSize: '17px', lineHeight: 1.7, color: '#2A3A56' }}>
              <BiText
                en="Together with Ahamed Rameez, she set out to turn that clinical insight into an everyday innovation. Combining dental expertise, formulation research and commercial vision, they began developing a new approach to preventive stain care."
                ar="ومع Ahamed Rameez، انطلقت لتحويل تلك الرؤية السريرية إلى ابتكار يومي. فجمعا بين خبرة طب الأسنان وأبحاث التركيبات والرؤية التجارية، وبدآ في تطوير نهج جديد للعناية الوقائية من البقع."
              />
            </p>

            <p className="os-p" style={{ margin: 0, fontSize: '17px', lineHeight: 1.7, color: '#2A3A56' }}>
              <BiText
                en="Through research, experimentation and continuous refinement, that idea evolved into StainX."
                ar="ومن خلال البحث والتجربة والتحسين المستمر، تطورت تلك الفكرة لتصبح StainX."
              />
            </p>

            <p className="os-p" style={{ margin: 0, fontSize: '17px', lineHeight: 1.7, color: '#2A3A56' }}>
              <BiText
                en="What began as one dentist’s desire to help her patients became a bigger ambition: making preventive stain care accessible to people everywhere."
                ar="ما بدأ برغبة طبيبة أسنان واحدة في مساعدة مرضاها، أصبح طموحًا أكبر: جعل العناية الوقائية من البقع متاحة للناس في كل مكان."
              />
            </p>
          </div>
        </div>
      </section>

      <section id="join" className="os-sec" style={{ padding: '96px 24px' }}>
        <div
          className="os-join"
          style={{
            maxWidth: '880px',
            margin: '0 auto',
            background: '#182B4B',
            borderRadius: '32px',
            padding: '56px 48px',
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
              color: '#C9A96A',
            }}
          >
            <span style={{ width: '32px', height: '1px', background: '#C9A96A' }} />
            <BiText en="WHY IT MATTERS" ar="لماذا يهمّ ذلك" />
            <span style={{ width: '32px', height: '1px', background: '#C9A96A' }} />
          </div>

          <p className="os-p" style={{ margin: 0, fontSize: '19px', lineHeight: 1.6, color: '#BFD8CB', maxWidth: '620px' }}>
            <BiText
              en="Because enjoying your favourite tea or coffee shouldn’t have to come at the expense of your smile."
              ar="لأن الاستمتاع بشايك أو قهوتك المفضلة لا ينبغي أن يكون على حساب ابتسامتك."
            />
          </p>

          <h2
            className="h2"
            style={{
              margin: 0,
              fontFamily: "'Plus Jakarta Sans', Cairo, sans-serif",
              fontWeight: 800,
              fontSize: '44px',
              lineHeight: 1.1,
              color: '#FFFFFF',
            }}
          >
            <BiText en="And that’s how StainX was born." ar="وهكذا وُلدت StainX." />
          </h2>

          <a
            href="#updates"
            style={{
              marginTop: '6px',
              background: '#BFD8CB',
              color: '#182B4B',
              fontWeight: 700,
              fontSize: '15px',
              padding: '14px 28px',
              borderRadius: '999px',
              textDecoration: 'none',
            }}
          >
            <BiText en="Get launch updates" ar="احصل على أخبار الإطلاق" />
          </a>
        </div>
      </section>
    </>
  );
}
