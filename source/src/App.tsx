import React, { useEffect, useRef } from 'react';
import { FileCard } from '@instinct/files';
import roomImg from './photos/room.jpg';

const WA = '201067813206';
const TEL = '+201067813206';
const TEL_DISPLAY = '0106 781 3206';
const EMAIL = 'mennaallah.hossam@dentistry.cu.edu.eg';
const MAPS =
    'https://maps.google.com/?q=' +
    encodeURIComponent('20 شارع الطيران الرئيسي، مدينة نصر، القاهرة');

const wa = (message: string) => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;
const BOOK = 'السلام عليكم، أرجو حجز ميعاد عند د. منة حسام.';

const STEPS = [
    {
        n: '٠١',
        title: 'رسالة على واتساب',
        note: 'بتقول فيها إيه اللي مضايقك ولو فيه ميعاد مفضّل. الرقم على الصفحة دي هو رقم العيادة المنشور.',
    },
    {
        n: '٠٢',
        title: 'الفحص في العيادة',
        note: 'الكشف بيحدد المشكلة، وبعدها بتعرف الخيارات المتاحة قبل أي شغل.',
    },
    {
        n: '٠٣',
        title: 'الخطة والسعر',
        note: 'السعر مش منشور على صفحة العيادة، فبيتقال في العيادة أو على واتساب قبل ما تبدأ.',
    },
    {
        n: '٠٤',
        title: 'المتابعة',
        note: 'بعد الجلسة، أي متابعة أو استفسار بيرجع على نفس رقم الواتساب.',
    },
];

const SERVICES = [
    { ar: 'علاج العصب', en: 'Root canal', note: 'لإنقاذ الضرس بدل خلعه.' },
    { ar: 'فحص الأسنان', en: 'Dental check-up', note: 'كشف دوري ومراجعة حالة الأسنان.' },
    { ar: 'تبييض الأسنان', en: 'Teeth whitening', note: 'تفتيح لون الأسنان.' },
];

function Arch3D() {
    const frames = Array.from({ length: 12 }, (_, i) => i);
    return (
        <div className="mn-arch" aria-hidden="true">
            <div className="mn-arch__stage">
                {frames.map((i) => (
                    <span
                        key={i}
                        className="mn-arch__frame"
                        style={{
                            transform: `translateZ(${i * 26}px) scale(${(1 - i * 0.028).toFixed(3)})`,
                            borderColor: i % 4 === 0 ? 'rgba(53,97,127,0.55)' : undefined,
                            opacity: 0.1 + i * 0.06,
                        }}
                    />
                ))}
            </div>
            <span className="mn-arch__glow" />
        </div>
    );
}

export default function App() {
    const pageRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const root = pageRef.current;
        if (!root) return;
        root.classList.add('js');
        const items = Array.from(root.querySelectorAll('[data-reveal]'));
        if (!('IntersectionObserver' in window)) {
            items.forEach((el) => el.classList.add('is-in'));
            return;
        }
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-in');
                        io.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
        );
        items.forEach((el) => io.observe(el));

        const hero = root.querySelector('.mn-hero') as HTMLElement | null;
        const onMove = (event: PointerEvent) => {
            if (!hero) return;
            const rect = hero.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            hero.style.setProperty('--tilt-x', `${(-y * 9).toFixed(2)}deg`);
            hero.style.setProperty('--tilt-y', `${(x * 12).toFixed(2)}deg`);
        };
        if (hero) hero.addEventListener('pointermove', onMove);

        const bar = root.querySelector('.mn-progress__fill') as HTMLElement | null;
        const onScroll = () => {
            if (!bar) return;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            bar.style.transform = `scaleY(${pct})`;
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        return () => {
            io.disconnect();
            if (hero) hero.removeEventListener('pointermove', onMove);
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    return (
        <FileCard>
            <div className="mn-page" ref={pageRef} dir="rtl" lang="ar">
                <header className="mn-top">
                    <div className="mn-top__inner">
                        <a className="mn-brand" href="#top">
                            <span className="mn-brand__dot" aria-hidden="true" />
                            <span>
                                عيادة د. منة حسام
                                <em>أسنان · مدينة نصر</em>
                            </span>
                        </a>
                        <a className="mn-top__tel" href={`tel:${TEL}`} dir="ltr">
                            {TEL_DISPLAY}
                        </a>
                    </div>
                </header>

                <div className="mn-progress" aria-hidden="true">
                    <span className="mn-progress__fill" />
                </div>

                <main className="mn-col">
                    <section className="mn-hero" id="top">
                        <div className="mn-hero__copy">
                        <p className="mn-eyebrow">مدينة نصر · القاهرة</p>
                        <h1>
                            عيادة
                            <br />
                            د. منة حسام
                        </h1>
                        <p className="mn-lede">
                            عيادة أسنان فردية في مدينة نصر. الصفحة دي بتجمع اللي منشور عن العيادة في مكان
                            واحد، والحجز بيتم على واتساب.
                        </p>
                        <div className="mn-actions">
                            <a className="mn-btn" href={wa(BOOK)} target="_blank" rel="noopener noreferrer">
                                احجز على واتساب
                            </a>
                            <a className="mn-link" href={`tel:${TEL}`}>
                                أو اتصل: <span dir="ltr">{TEL_DISPLAY}</span>
                            </a>
                        </div>
                        <p className="mn-fine">
                            الصفحة دي عرض تصميم غير رسمي، والحجز بيتفتح في واتساب. مفيش بيانات بتتخزن هنا.
                        </p>
                        </div>
                        <Arch3D />
                    </section>

                    <section className="mn-sec" id="visit">
                        <p className="mn-label">الزيارة</p>
                        <h2>أربع خطوات من أول رسالة لحد المتابعة.</h2>
                        <ol className="mn-steps">
                            {STEPS.map((s) => (
                                <li className="mn-step" key={s.n} data-reveal>
                                    <span className="mn-step__n">{s.n}</span>
                                    <div>
                                        <h3>{s.title}</h3>
                                        <p>{s.note}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </section>

                    <section className="mn-sec mn-sec--kinetic" id="services">
                        <p className="mn-label">الخدمات</p>
                        <h2>تلات خدمات، زي ما هي مكتوبة على صفحة العيادة.</h2>
                        <p className="mn-sub">
                            الصفحة الأصلية مكتوبة بالإنجليزي، والاسم العربي هنا ترجمة للخدمة نفسها.
                        </p>
                        <dl className="mn-services">
                            {SERVICES.map((s) => (
                                <div className="mn-service" key={s.ar} data-reveal>
                                    <dt>
                                        {s.ar}
                                        <em dir="ltr">{s.en}</em>
                                    </dt>
                                    <dd>{s.note}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section className="mn-photo" aria-label="صورة توضيحية">
                        <figure>
                            <img src={roomImg} alt="صورة توضيحية مولّدة لغرفة كشف في عيادة أسنان" loading="lazy" />
                        </figure>
                        <p className="mn-photo__note">
                            صورة توضيحية مولّدة — مش صورة من عيادة د. منة حسام. العيادة مفيش عندها صور
                            للمكان منشورة على صفحتها.
                        </p>
                    </section>

                    <section className="mn-sec" id="place">
                        <p className="mn-label">العنوان والتواصل</p>
                        <h2>مدينة نصر، القاهرة.</h2>
                        <address className="mn-address">
                            ٢٠ شارع الطيران الرئيسي، الدور الأرضي
                            <br />
                            بجانب الطيران للسيارات — مدينة نصر
                        </address>
                        <p className="mn-address__note">
                            العنوان التفصيلي من دليل عيادات خارجي، مش من صفحة العيادة نفسها. صفحة العيادة
                            بتقول «مدينة نصر» بس.
                        </p>
                        <ul className="mn-contact">
                            <li>
                                <span>واتساب / تليفون</span>
                                <a href={wa(BOOK)} target="_blank" rel="noopener noreferrer" dir="ltr">
                                    {TEL_DISPLAY}
                                </a>
                            </li>
                            <li>
                                <span>إيميل</span>
                                <a href={`mailto:${EMAIL}`} dir="ltr">
                                    {EMAIL}
                                </a>
                            </li>
                            <li>
                                <span>الخريطة</span>
                                <a href={MAPS} target="_blank" rel="noopener noreferrer">
                                    افتح على جوجل ماب
                                </a>
                            </li>
                        </ul>
                        <p className="mn-note">
                            مواعيد العمل والأسعار مش منشورة على صفحة العيادة، فمش بنكتبها هنا. اسأل على
                            واتساب.
                        </p>
                    </section>
                </main>

                <footer className="mn-foot">
                    <p>نموذج تصميم غير رسمي — مش الصفحة الرسمية للعيادة. البيانات من صفحة العيادة، والصورة توضيحية مولّدة.</p>
                </footer>
            </div>
        </FileCard>
    );
}
