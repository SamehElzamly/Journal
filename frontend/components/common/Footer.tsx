import Link from "next/link";
import '../../styles/footer.css'
const categories = [
  { label: "الرئيسية", href: "/" },
  { label: "تكنولوجيا", href: "/category/tech" },
  { label: "رياضة", href: "/category/sports" },
  { label: "سياسة", href: "/category/politics" },
  { label: "اقتصاد", href: "/category/economy" },
  { label: "عالم", href: "/category/world" },
];

const quickLinks = [
  { label: "من نحن", href: "/about" },
  { label: "تواصل معنا", href: "/contact" },
  { label: "سياسة الخصوصية", href: "/privacy" },
  { label: "شروط الاستخدام", href: "/terms" },
  { label: "الإعلان معنا", href: "/advertise" },
  { label: "خريطة الموقع", href: "/sitemap" },
];

const socials = [
  {
    label: "تويتر / X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "يوتيوب",
    href: "https://youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "إنستغرام",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    label: "تيليغرام",
    href: "https://telegram.org",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="news-footer">

        {/* Newsletter band */}
        <div className="footer-newsletter">
          <div className="newsletter-copy">
            <h3>ابقَ على اطلاع دائم 📰</h3>
            <p>اشترك في نشرتنا البريدية لتصلك أبرز الأخبار يومياً</p>
          </div>
          <div className="newsletter-form">
            <input
              className="newsletter-input"
              type="email"
              placeholder="بريدك الإلكتروني..."
              aria-label="البريد الإلكتروني للاشتراك"
            />
            <button className="newsletter-btn" type="button">اشترك الآن</button>
          </div>
        </div>

        {/* Main grid */}
        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-brand footer-col">
            <Link href="/" className="footer-logo">
              <div className="footer-logo-icon">ن</div>
              <span className="footer-logo-text">نبض <span>نيوز</span></span>
            </Link>
            <p className="brand-desc">
              منصة إخبارية متكاملة تقدّم أبرز الأخبار المحلية والعالمية بموضوعية واحترافية عالية. نلتزم بالدقة والسرعة في نقل الحدث.
            </p>
            <div className="social-links">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <div className="app-badges">
              <a href="#" className="app-badge">
                <span className="app-badge-icon">🍎</span> App Store
              </a>
              <a href="#" className="app-badge">
                <span className="app-badge-icon">▶</span> Google Play
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="footer-col">
            <h4>الأقسام</h4>
            <ul>
              {categories.map((c) => (
                <li key={c.href}>
                  <Link href={c.href}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div className="footer-col">
            <h4>روابط سريعة</h4>
            <ul>
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>تواصل معنا</h4>
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-text">
                <strong>العنوان</strong>
                الرياض، المملكة العربية السعودية
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div className="contact-text">
                <strong>البريد</strong>
                news@nabdnews.com
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-text">
                <strong>الهاتف</strong>
                +966 11 000 0000
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🕐</div>
              <div className="contact-text">
                <strong>ساعات العمل</strong>
                السبت – الخميس، ٩ص – ٦م
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="footer-bottom-copy">
            © {year} <span>نبض نيوز</span> — جميع الحقوق محفوظة
          </p>
          <div className="footer-bottom-links">
            <Link href="/privacy">سياسة الخصوصية</Link>
            <Link href="/terms">شروط الاستخدام</Link>
            <Link href="/sitemap">خريطة الموقع</Link>
          </div>
        </div>

      </footer>
    </>
  );
}