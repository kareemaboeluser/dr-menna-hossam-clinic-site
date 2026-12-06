import React, { useEffect } from 'react';
import tools from './assets/tools.jpg';

const SERVICES = [
  { ar: 'علاج الجذور', lat: 'Root canal' },
  { ar: 'فحص الأسنان', lat: 'Dental check-up' },
  { ar: 'تبييض الأسنان', lat: 'Teeth whitening' },
];

export function App() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('m-js');
    const els = Array.from(document.querySelectorAll('.m-rv'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('m-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('m-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="m" dir="rtl" lang="ar">
      <a className="m-skip" href="#services">
        تخطَّ إلى الخدمات
      </a>

      <main className="m-poster">
        <header className="m-head">
          <p className="m-place">مدينة نصر — القاهرة</p>
          <h1 className="m-name">د. منة حسام</h1>
          <p className="m-role">عيادة أسنان</p>
        </header>

        <div className="m-rule" aria-hidden="true">
          <span />
        </div>

        <figure className="m-plate m-rv">
          <img
            src={tools}
            alt="أدوات أسنان معقمة على طاولة العيادة: ملقط، وحوامل، وعلبة أدوات."
            width={1200}
            height={802}
          />
          <figcaption>
            أدوات أسنان — صورة توضيحية من ويكيميديا كومنز، رخصة CC BY 2.0، وليست من عيادة الطبيبة.
          </figcaption>
        </figure>

        <section className="m-services" id="services">
          <h2 className="m-label">الخدمات</h2>
          <ul className="m-list">
            {SERVICES.map((s) => (
              <li className="m-item m-rv" key={s.ar}>
                <h3>{s.ar}</h3>
                <p>{s.lat}</p>
              </li>
            ))}
          </ul>
          <p className="m-note">الخدمات الثلاث كما وردت في الموقع القديم للعيادة.</p>
        </section>

        <div className="m-rule" aria-hidden="true">
          <span />
        </div>

        <section className="m-contact">
          <h2 className="m-label">الحجز</h2>
          <a className="m-tel" href="tel:+201067813206" dir="ltr">
            0106 781 3206
          </a>
          <p className="m-contact-line">
            الحجز على الرقم أعلاه. العيادة في مدينة نصر، القاهرة.
            <br />
            المواعيد غير منشورة على الموقع القديم.
          </p>
          <p className="m-links">
            <a href="mailto:mennaallah.hossam@dentistry.cu.edu.eg" dir="ltr">
              mennaallah.hossam@dentistry.cu.edu.eg
            </a>
            <span aria-hidden="true">·</span>
            <a href="https://www.facebook.com/Dr.mennahossam/" rel="noopener noreferrer" target="_blank">
              صفحة العيادة على فيسبوك
            </a>
          </p>
        </section>
      </main>

      <footer className="m-foot">
        <p>Dr. Menna Hossam Dental Clinic</p>
        <p className="m-fine">
          تصميم عرض غير رسمي. النصوص والبيانات من الموقع القديم للعيادة، والصورة من ويكيميديا كومنز
          برخصة CC BY 2.0.
        </p>
      </footer>
    </div>
  );
}
