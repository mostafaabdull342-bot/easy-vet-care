import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/')({
  component: EVetCare,
})

function EVetCare() {
  useEffect(() => {
    // Loader
    const timer = setTimeout(() => {
      document.getElementById('loader')?.classList.add('hidden')
    }, 1800)

    // Navbar scroll
    const onScroll = () => {
      const nav = document.getElementById('navbar')
      const scrollTop = document.getElementById('scrollTop')
      if (window.scrollY > 60) {
        nav?.classList.add('scrolled')
        scrollTop?.classList.add('visible')
      } else {
        nav?.classList.remove('scrolled')
        scrollTop?.classList.remove('visible')
      }
    }
    window.addEventListener('scroll', onScroll)

    // Counter animation
    function animateCounter(el: Element, target: number) {
      let current = 0
      const increment = target / 60
      const t = setInterval(() => {
        current += increment
        if (current >= target) { current = target; clearInterval(t) }
        el.textContent = String(Math.round(current))
      }, 25)
    }

    // Fade-in observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          entry.target.querySelectorAll('[data-target]').forEach(c => {
            animateCounter(c, parseInt((c as HTMLElement).dataset.target || '0'))
          })
        }
      })
    }, { threshold: 0.15 })
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el))

    // Hero & stats counters
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-target]').forEach(c => {
            animateCounter(c, parseInt((c as HTMLElement).dataset.target || '0'))
          })
        }
      })
    }, { threshold: 0.5 })
    const heroStats = document.querySelector('.hero-stats')
    if (heroStats) heroObserver.observe(heroStats)
    const statsSection = document.querySelector('.stats-section')
    if (statsSection) heroObserver.observe(statsSection)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
      heroObserver.disconnect()
    }
  }, [])

  function toggleMenu() {
    document.getElementById('mobileMenu')?.classList.toggle('open')
  }

  function submitForm(e: React.FormEvent) {
    e.preventDefault()
    alert('تم استلام طلب الحجز! سنتواصل معك قريباً لتأكيد الموعد 🐾')
  }

  return (
    <>
      {/* LOADER */}
      <div id="loader">
        <div className="loader-paw">🐾</div>
        <div className="loader-text">E . V E T &nbsp; C A R E</div>
      </div>

      {/* MOBILE MENU */}
      <div className="mobile-menu" id="mobileMenu">
        <button className="close-menu" onClick={toggleMenu}><i className="fas fa-times"></i></button>
        <a href="#services" onClick={toggleMenu}>خدماتنا</a>
        <a href="#why" onClick={toggleMenu}>لماذا نحن؟</a>
        <a href="#team" onClick={toggleMenu}>فريقنا</a>
        <a href="#testimonials" onClick={toggleMenu}>آراء العملاء</a>
        <a href="#booking" onClick={toggleMenu}>احجز موعد</a>
        <a href="#contact" onClick={toggleMenu}>تواصل معنا</a>
      </div>

      {/* NAVBAR */}
      <nav id="navbar">
        <a href="#" className="logo">
          <div className="logo-icon"><i className="fas fa-paw"></i></div>
          <div className="logo-text">
            <div className="brand">E.Vet Care</div>
            <div className="tagline">عيادة بيطرية متخصصة</div>
          </div>
        </a>
        <ul className="nav-links">
          <li><a href="#services">خدماتنا</a></li>
          <li><a href="#why">لماذا نحن؟</a></li>
          <li><a href="#team">فريقنا</a></li>
          <li><a href="#testimonials">آراء العملاء</a></li>
          <li><a href="#contact">تواصل معنا</a></li>
          <li><a href="#booking" className="nav-cta">احجز موعد <i className="fas fa-arrow-left"></i></a></li>
        </ul>
        <div className="hamburger" onClick={toggleMenu}>
          <span></span><span></span><span></span>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero">
        <div className="hero-pattern"></div>
        <div className="hero-blob"></div>
        <div className="hero-blob2"></div>
        <div className="hero-content">
          <div className="hero-badge"><i className="fas fa-star"></i> عيادة بيطرية معتمدة ومتخصصة</div>
          <h1 className="hero-title">رعاية <span className="accent">استثنائية</span><br />لأصدقائك الأوفياء</h1>
          <p className="hero-subtitle">في E.Vet Care، نقدم أعلى مستوى من الرعاية البيطرية بأيدي أمينة ومتخصصة. لأن صحة حيوانك الأليف هي أولويتنا الأولى.</p>
          <div className="hero-btns">
            <a href="#booking" className="btn-primary"><i className="fas fa-calendar-check"></i> احجز موعد الآن</a>
            <a href="#services" className="btn-outline"><i className="fas fa-stethoscope"></i> استكشف خدماتنا</a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><div className="num" data-target="500">0</div><div className="label">+ حيوان سعيد</div></div>
            <div className="hero-stat"><div className="num" data-target="10">0</div><div className="label">+ سنوات خبرة</div></div>
            <div className="hero-stat"><div className="num" data-target="98">0</div><div className="label">% رضا العملاء</div></div>
          </div>
        </div>
        <div className="hero-image-side">
          <div className="hero-circle"><div className="inner-icon">🐾</div></div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-section">
        <div className="stats-grid">
          <div className="stat-item fade-in"><div className="stat-num" data-target="500">0</div><div className="stat-label">حيوان تمت معالجته</div></div>
          <div className="stat-item fade-in" style={{transitionDelay:'0.1s'}}><div className="stat-num" data-target="10">0</div><div className="stat-label">سنوات من الخبرة</div></div>
          <div className="stat-item fade-in" style={{transitionDelay:'0.2s'}}><div className="stat-num" data-target="3">0</div><div className="stat-label">أطباء متخصصون</div></div>
          <div className="stat-item fade-in" style={{transitionDelay:'0.3s'}}><div className="stat-num" data-target="24">0</div><div className="stat-label">ساعة طوارئ</div></div>
        </div>
      </div>

      {/* SERVICES */}
      <section id="services">
        <div className="section-header fade-in">
          <span className="section-tag"><i className="fas fa-paw"></i> خدماتنا</span>
          <h2 className="section-title">كل ما يحتاجه <span className="accent">حيوانك الأليف</span></h2>
          <p className="section-desc">نقدم مجموعة شاملة من الخدمات البيطرية باستخدام أحدث التقنيات الطبية</p>
        </div>
        <div className="services-grid">
          {[
            { color:'#0B6E6E', iconBg:'#E1F5EE', iconColor:'#0B6E6E', icon:'fa-stethoscope', title:'كشف وفحص عام', desc:'فحص شامل لصحة حيوانك بأيدي أطباء متخصصين وخبراء في التشخيص الدقيق', delay:'0s' },
            { color:'#D4A843', iconBg:'#FEF9EE', iconColor:'#D4A843', icon:'fa-syringe', title:'تطعيمات وتحصينات', desc:'برامج تطعيم متكاملة وفق أحدث البروتوكولات العالمية لحماية حيوانك', delay:'0.1s' },
            { color:'#E53935', iconBg:'#FFEBEE', iconColor:'#E53935', icon:'fa-procedures', title:'عمليات جراحية', desc:'غرفة عمليات مجهزة بأحدث الأجهزة مع فريق جراحي متخصص وذو خبرة', delay:'0.2s' },
            { color:'#7B1FA2', iconBg:'#F3E5F5', iconColor:'#7B1FA2', icon:'fa-tooth', title:'عناية بالأسنان', desc:'تنظيف وعلاج أسنان الحيوانات الأليفة بأساليب متطورة وغير مؤلمة', delay:'0.3s' },
            { color:'#00897B', iconBg:'#E0F2F1', iconColor:'#00897B', icon:'fa-bath', title:'تجميل وعناية', desc:'خدمات التجميل والعناية الشاملة لإبقاء حيوانك أنيقاً وبصحة ممتازة', delay:'0.4s' },
            { color:'#F57C00', iconBg:'#FFF3E0', iconColor:'#F57C00', icon:'fa-ambulance', title:'طوارئ 24/7', desc:'متاحون على مدار الساعة لاستقبال حالات الطوارئ وتقديم الرعاية الفورية', delay:'0.5s' },
            { color:'#1565C0', iconBg:'#E3F2FD', iconColor:'#1565C0', icon:'fa-x-ray', title:'أشعة ومختبر', desc:'تحاليل مخبرية متقدمة وأشعة رقمية فورية للتشخيص الدقيق والسريع', delay:'0.6s' },
            { color:'#2E7D32', iconBg:'#E8F5E9', iconColor:'#2E7D32', icon:'fa-pills', title:'صيدلية بيطرية', desc:'أدوية بيطرية معتمدة وتغذية متخصصة بأسعار مناسبة ومتاحة للجميع', delay:'0.7s' },
          ].map((s) => (
            <div key={s.title} className="service-card fade-in"
              style={{'--color':s.color,'--icon-bg':s.iconBg,'--icon-color':s.iconColor,transitionDelay:s.delay} as React.CSSProperties}>
              <div className="service-icon"><i className={`fas ${s.icon}`}></i></div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section id="why">
        <div className="section-header fade-in">
          <span className="section-tag"><i className="fas fa-award"></i> مميزاتنا</span>
          <h2 className="section-title">لماذا تختار E.Vet Care؟</h2>
          <p className="section-desc">نحن لسنا فقط عيادة بيطرية — نحن شركاؤك في رعاية من تحب</p>
        </div>
        <div className="why-grid">
          {[
            { icon:'👨‍⚕️', title:'أطباء متخصصون', desc:'فريق من أمهر الأطباء البيطريين بخبرات واسعة في مختلف التخصصات', delay:'0s' },
            { icon:'🔬', title:'تقنيات حديثة', desc:'أحدث الأجهزة والمعدات الطبية لضمان أدق النتائج وأفضل الرعاية', delay:'0.1s' },
            { icon:'❤️', title:'رعاية بالحب', desc:'نتعامل مع كل حيوان بحنان واحترام كأنه من عائلتنا الخاصة', delay:'0.2s' },
            { icon:'💰', title:'أسعار معقولة', desc:'خدمات ذات جودة عالية بأسعار في متناول الجميع مع خطط دفع مرنة', delay:'0.3s' },
          ].map((w) => (
            <div key={w.title} className="why-card fade-in" style={{transitionDelay:w.delay}}>
              <div className="why-icon">{w.icon}</div>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section id="team">
        <div className="section-header fade-in">
          <span className="section-tag"><i className="fas fa-user-md"></i> فريقنا</span>
          <h2 className="section-title">أطباؤنا <span className="accent">المتميزون</span></h2>
          <p className="section-desc">نخبة من الأطباء البيطريين المتخصصين والمتفانين في خدمتكم</p>
        </div>
        <div className="team-grid">
          <div className="team-card fade-in">
            <div className="team-avatar">د</div>
            <h3>د. محمد أحمد</h3>
            <div className="role">طب الحيوانات الأليفة</div>
            <div className="bio">خبرة +10 سنوات في علاج القطط والكلاب، حاصل على شهادة الدكتوراه من جامعة القاهرة</div>
          </div>
          <div className="team-card fade-in" style={{transitionDelay:'0.15s'}}>
            <div className="team-avatar" style={{background:'var(--gold-light)',color:'var(--dark)'}}>س</div>
            <h3>د. سارة يوسف</h3>
            <div className="role">جراحة بيطرية</div>
            <div className="bio">متخصصة في الجراحة البيطرية المتقدمة وعمليات العظام والأنسجة الرخوة</div>
          </div>
          <div className="team-card fade-in" style={{transitionDelay:'0.3s'}}>
            <div className="team-avatar" style={{background:'var(--teal-light)'}}>خ</div>
            <h3>د. خالد عمر</h3>
            <div className="role">طب الطيور والزواحف</div>
            <div className="bio">متخصص في رعاية الطيور والحيوانات الغريبة والزواحف بخبرة +7 سنوات</div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials">
        <div className="section-header fade-in">
          <span className="section-tag"><i className="fas fa-quote-right"></i> آراء عملائنا</span>
          <h2 className="section-title">ماذا يقول <span className="accent">عملاؤنا</span></h2>
          <p className="section-desc">سعادة عملائنا وصحة حيواناتهم هي أفضل شهادة لنا</p>
        </div>
        <div className="reviews-grid">
          <div className="review-card fade-in">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">"عيادة ممتازة جداً! الدكاترة محترمين ومتفهمين وعاملوا قطتي بكل حنان. التشخيص كان دقيق والعلاج نجح من أول مرة. بنصح بيهم جداً!"</p>
            <div className="reviewer">
              <div className="reviewer-avatar">م</div>
              <div><div className="reviewer-name">محمود سعيد</div><div className="reviewer-pet">🐱 صاحب القطة لولو</div></div>
            </div>
          </div>
          <div className="review-card fade-in" style={{transitionDelay:'0.15s'}}>
            <div className="review-stars">★★★★★</div>
            <p className="review-text">"أجرينا عملية لكلبي هنا والحمد لله كل حاجة تمت على أكمل وجه. الدكتورة سارة شاطرة جداً والعيادة نظيفة ومجهزة بأحدث المعدات."</p>
            <div className="reviewer">
              <div className="reviewer-avatar" style={{background:'var(--gold)'}}>ن</div>
              <div><div className="reviewer-name">نهى إبراهيم</div><div className="reviewer-pet">🐕 صاحبة الكلب ماكس</div></div>
            </div>
          </div>
          <div className="review-card fade-in" style={{transitionDelay:'0.3s'}}>
            <div className="review-stars">★★★★★</div>
            <p className="review-text">"خدمة الطوارئ أنقذت حياة عصفوري! تواصلت معاهم الساعة 2 الصبح وردوا فوراً. فريق رائع ومسؤول. شكراً E.Vet Care على الاهتمام!"</p>
            <div className="reviewer">
              <div className="reviewer-avatar" style={{background:'#7B1FA2'}}>أ</div>
              <div><div className="reviewer-name">أحمد الشافعي</div><div className="reviewer-pet">🐦 صاحب الببغاء ريو</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery">
        <div className="section-header fade-in">
          <span className="section-tag"><i className="fas fa-images"></i> معرض صورنا</span>
          <h2 className="section-title">لحظات من <span className="accent">عيادتنا</span></h2>
          <p className="section-desc">استمتع بلحظات الشفاء والفرح في E.Vet Care</p>
        </div>
        <div className="gallery-grid">
          {[
            { bg:'linear-gradient(135deg,#0B6E6E,#1A9A9A)', icon:'fa-paw', label:'🐱 عيادة القطط', delay:'0s' },
            { bg:'linear-gradient(135deg,#1C2B2B,#0B6E6E)', icon:'fa-dog', label:'🐕 قسم الكلاب', delay:'0.1s' },
            { bg:'linear-gradient(135deg,#D4A843,#F0C96A)', icon:'fa-dove', label:'🐦 رعاية الطيور', delay:'0.2s' },
            { bg:'linear-gradient(135deg,#7B1FA2,#AB47BC)', icon:'fa-microscope', label:'🔬 مختبرنا المتطور', delay:'0.3s' },
            { bg:'linear-gradient(135deg,#E53935,#EF9A9A)', icon:'fa-heartbeat', label:'❤️ قسم الطوارئ', delay:'0.4s' },
            { bg:'linear-gradient(135deg,#2E7D32,#66BB6A)', icon:'fa-bath', label:'✨ صالون التجميل', delay:'0.5s' },
          ].map((g) => (
            <div key={g.label} className="gallery-item fade-in"
              style={{'--bg':g.bg,transitionDelay:g.delay,background:g.bg} as React.CSSProperties}>
              <i className={`fas ${g.icon}`} style={{fontSize:'50px',opacity:0.3}}></i>
              <div className="gallery-label">{g.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking">
        <div className="section-header fade-in">
          <span className="section-tag"><i className="fas fa-calendar-check"></i> حجز موعد</span>
          <h2 className="section-title">احجز موعدك الآن</h2>
          <p className="section-desc">سهّل علينا خدمتك — احجز موعدك في أقل من دقيقة</p>
        </div>
        <div className="booking-form fade-in">
          <form onSubmit={submitForm}>
            <div className="form-grid">
              <div className="form-group">
                <label>الاسم الكريم <span style={{color:'red'}}>*</span></label>
                <input type="text" placeholder="اسمك الكامل" required />
              </div>
              <div className="form-group">
                <label>رقم الهاتف <span style={{color:'red'}}>*</span></label>
                <input type="tel" placeholder="01XXXXXXXXX" required />
              </div>
              <div className="form-group">
                <label>نوع الحيوان</label>
                <select>
                  <option value="">اختر نوع الحيوان</option>
                  <option>قطة 🐱</option>
                  <option>كلب 🐕</option>
                  <option>طائر 🐦</option>
                  <option>أرنب 🐰</option>
                  <option>حيوان آخر</option>
                </select>
              </div>
              <div className="form-group">
                <label>الخدمة المطلوبة</label>
                <select>
                  <option value="">اختر الخدمة</option>
                  <option>كشف وفحص عام</option>
                  <option>تطعيمات</option>
                  <option>عملية جراحية</option>
                  <option>عناية بالأسنان</option>
                  <option>تجميل وعناية</option>
                  <option>أشعة ومختبر</option>
                  <option>طوارئ</option>
                </select>
              </div>
              <div className="form-group">
                <label>تاريخ الموعد المفضل</label>
                <input type="date" />
              </div>
              <div className="form-group">
                <label>الوقت المناسب</label>
                <select>
                  <option>9:00 ص</option>
                  <option>10:00 ص</option>
                  <option>11:00 ص</option>
                  <option>12:00 م</option>
                  <option>1:00 م</option>
                  <option>3:00 م</option>
                  <option>5:00 م</option>
                  <option>7:00 م</option>
                </select>
              </div>
              <div className="form-group full">
                <label>ملاحظات إضافية</label>
                <textarea placeholder="اكتب أي تفاصيل إضافية عن حالة حيوانك..."></textarea>
              </div>
            </div>
            <button type="submit" className="form-submit">
              <i className="fas fa-calendar-check"></i> تأكيد الحجز
            </button>
          </form>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="section-header fade-in">
          <span className="section-tag"><i className="fas fa-phone"></i> تواصل معنا</span>
          <h2 className="section-title">نحن هنا <span className="accent">دائماً</span> لك</h2>
          <p className="section-desc">تواصل معنا بأي طريقة تناسبك — يسعدنا مساعدتك</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-item fade-in">
              <div className="contact-icon"><i className="fas fa-phone-alt"></i></div>
              <div>
                <h4>اتصل بنا</h4>
                <a href="tel:+201000000000">01000000000</a><br />
                <a href="tel:+201100000000">01100000000</a>
              </div>
            </div>
            <div className="contact-item fade-in" style={{transitionDelay:'0.1s'}}>
              <div className="contact-icon" style={{background:'#25D366'}}><i className="fab fa-whatsapp"></i></div>
              <div><h4>واتساب</h4><a href="https://wa.me/201000000000">تواصل عبر واتساب</a></div>
            </div>
            <div className="contact-item fade-in" style={{transitionDelay:'0.2s'}}>
              <div className="contact-icon" style={{background:'#1877F2'}}><i className="fab fa-facebook-f"></i></div>
              <div><h4>فيسبوك</h4><a href="https://www.facebook.com/e.vet.care" target="_blank" rel="noreferrer">facebook.com/e.vet.care</a></div>
            </div>
            <div className="contact-item fade-in" style={{transitionDelay:'0.3s'}}>
              <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
              <div><h4>عنوان العيادة</h4><p>الإسكندرية، مصر</p></div>
            </div>
            <div className="social-btns fade-in">
              <a href="https://wa.me/201000000000" className="social-btn whatsapp-btn"><i className="fab fa-whatsapp"></i> واتساب</a>
              <a href="https://www.facebook.com/e.vet.care" target="_blank" rel="noreferrer" className="social-btn facebook-btn"><i className="fab fa-facebook-f"></i> فيسبوك</a>
            </div>
          </div>
          <div>
            <div className="map-box fade-in">
              <div className="map-placeholder">
                <i className="fas fa-map-marker-alt"></i>
                <p>خريطة موقع العيادة</p>
                <p style={{fontSize:'12px',marginTop:'8px'}}>الإسكندرية، مصر</p>
              </div>
            </div>
            <div className="hours-box fade-in">
              <div className="hours-title"><i className="fas fa-clock"></i> مواعيد العمل</div>
              <div className="hours-row"><span className="day">السبت – الخميس</span><span className="time">9 ص – 10 م</span></div>
              <div className="hours-row"><span className="day">الجمعة</span><span className="time">4 م – 10 م</span></div>
              <div className="hours-row"><span className="day">طوارئ</span><span className="time" style={{color:'#E53935'}}>24 / 7 ⚡</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="logo">
              <div className="logo-icon"><i className="fas fa-paw"></i></div>
              <div className="logo-text">
                <div className="brand">E.Vet Care</div>
                <div className="tagline">عيادة بيطرية متخصصة</div>
              </div>
            </a>
            <p>نحن ملتزمون بتقديم أفضل رعاية بيطرية لحيواناتك الأليفة بأيدي متخصصة ومحبة على مدار الساعة.</p>
          </div>
          <div className="footer-col">
            <h4>روابط سريعة</h4>
            <ul>
              <li><a href="#services">خدماتنا</a></li>
              <li><a href="#why">لماذا نحن؟</a></li>
              <li><a href="#team">فريقنا</a></li>
              <li><a href="#testimonials">آراء العملاء</a></li>
              <li><a href="#booking">احجز موعد</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>خدماتنا</h4>
            <ul>
              <li><a href="#">كشف وفحص عام</a></li>
              <li><a href="#">تطعيمات</a></li>
              <li><a href="#">جراحة بيطرية</a></li>
              <li><a href="#">طوارئ 24/7</a></li>
              <li><a href="#">تجميل وعناية</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 E.Vet Care — جميع الحقوق محفوظة ❤️</p>
          <div className="footer-social">
            <a href="https://www.facebook.com/e.vet.care" target="_blank" rel="noreferrer"><i className="fab fa-facebook-f"></i></a>
            <a href="https://wa.me/201000000000"><i className="fab fa-whatsapp"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-tiktok"></i></a>
          </div>
        </div>
      </footer>

      {/* FLOATING BUTTONS */}
      <a href="https://wa.me/201000000000" className="float-wa" title="واتساب">
        <i className="fab fa-whatsapp"></i>
      </a>
      <button className="scroll-top" id="scrollTop" onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>
        <i className="fas fa-arrow-up"></i>
      </button>
    </>
  )
}
