import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import s from "../assets/css/about.module.css";

/* ── Animation helpers ── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.55, ease: "easeOut" },
});

const fadeScale = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.93 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { delay, duration: 0.5 },
});

/* ── Data ── */
const stats = [
  { value: "+20,000", label: "طالب نشط",       icon: "fa-users" },
  { value: "+1,000",  label: "كورس تعليمي",    icon: "fa-book-open" },
  { value: "+80",     label: "معلم متخصص",     icon: "fa-chalkboard-teacher" },
  { value: "98%",     label: "نسبة رضا العملاء", icon: "fa-star" },
];

const offerings = [
  { icon: "fa-robot",        title: "ذكاء اصطناعي متكيّف",     text: "سباركي يتعلم من طفلك ويُخصّص المحتوى تلقائياً بحسب وتيرته وأسلوبه.", color: "iconGreen" },
  { icon: "fa-book-open",    title: "محتوى عربي متميّز",       text: "أكثر من 1,000 درس باللغة العربية صُمّم خصيصاً للمنهج الدراسي الإقليمي.", color: "iconBlue" },
  { icon: "fa-users",        title: "مجتمع تعليمي فعّال",      text: "تفاعل مع مئات الآلاف من الطلاب والمعلمين في بيئة آمنة ومحفّزة.", color: "iconOrange" },
  { icon: "fa-shield-halved","title": "بيئة آمنة للأطفال",     text: "فلتر محتوى ذكي يعمل 24/7، مع رقابة مستمرة لضمان تجربة آمنة.", color: "iconPink" },
  { icon: "fa-chart-line",   title: "تقارير دقيقة للأهل",     text: "تابع تقدّم طفلك لحظةً بلحظة عبر لوحة تحكم مفصّلة ومفهومة.", color: "iconPurple" },
  { icon: "fa-award",        title: "شهادات معتمدة",           text: "اكسب شهادات إتمام معتمدة قابلة للمشاركة على منصات التوظيف.", color: "iconTeal" },
];

const whyCards = [
  { icon: "fa-medal",         title: "الجودة أولاً",     text: "محتوى مراجَع من خبراء ومعتمد قبل النشر.",  circle: "circleGreen" },
  { icon: "fa-bolt",          title: "سرعة التعلم",      text: "دروس مكثّفة من 2-5 دقائق تُعطي نتائج فعلية.", circle: "circleBlue" },
  { icon: "fa-lock",          title: "خصوصية وأمان",     text: "بيانات مشفّرة وسياسة صارمة لحماية المستخدمين.", circle: "circleRed" },
  { icon: "fa-headset",       title: "دعم سريع",         text: "فريق دعم عربي متاح 7 أيام في الأسبوع.", circle: "circleOrange" },
  { icon: "fa-hand-holding-heart", title: "ثقة وشفافية",  text: "لا رسوم مخفية، خطط واضحة وسياسة استرداد مفتوحة.", circle: "circlePurple" },
];

const team = [
  { name: "أ. أحمد الإداري",   role: "المؤسس والرئيس التنفيذي",    avatar: "أأ" },
  { name: "د. سارة المنصوري",  role: "مدير المحتوى التعليمي",       avatar: "سم" },
  { name: "م. خالد البرمجي",   role: "مدير التقنية",               avatar: "خب" },
  { name: "أ. نورة التميمي",   role: "مدير تجربة المستخدم",         avatar: "نت" },
];

const storyPoints = [
  "بدأنا في 2020 بفكرة بسيطة: تعليم عربي يواكب الذكاء الاصطناعي.",
  "آمنّا بأن كل طفل يستطيع التعلم — نحن فقط نغيّر طريقة التعليم.",
  "اليوم نخدم 20,000 طالب من 12 دولة عربية.",
];

/* ── Component ── */
export default function AboutUs() {
  return (
    <div>

      {/* ══════════ HERO ══════════ */}
      <section className={s.hero}>
        <motion.div
          className={s.heroInner}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.span
            className={s.heroBadge}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            🎓 عن ZED
          </motion.span>

          <motion.h1
            className={s.heroTitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            نُعيد اختراع{" "}
            <span className={s.heroAccent}>التعليم العربي</span>
          </motion.h1>

          <motion.p
            className={s.heroSubtitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.55 }}
          >
            منصة تعليمية مدعومة بالذكاء الاصطناعي، تجمع الطلاب والمعلمين في
            بيئة تفاعلية ذكية تتكيّف مع كل متعلم وتُحقق نتائج حقيقية.
          </motion.p>

          <motion.div
            className={s.heroButtons}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Link to="/courses" className={s.heroBtnPrimary}>
              <i className="fas fa-book-open"></i> استعرض الكورسات
            </Link>
            <Link to="/register" className={s.heroBtnSecondary}>
              <i className="fas fa-user-plus"></i> انضم مجاناً
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════ STATS ROW (floating cards) ══════════ */}
      <div className={s.statsRow}>
        {stats.map((stat, i) => (
          <motion.div key={i} className={s.statCard} {...fadeScale(i * 0.1)}>
            <div className={s.statValue}>{stat.value}</div>
            <div className={s.statLabel}>{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* ══════════ OUR STORY ══════════ */}
      <section className={`${s.section} ${s.sectionWhite}`} style={{ paddingTop: 100 }}>
        <div className={s.storyGrid}>
          <motion.div className={s.storyContent} {...fadeUp(0)}>
            <span className={s.badge}>📖 قصتنا</span>
            <h2 className={s.storyTitle}>
              رحلتنا نحو{" "}
              <span className={s.storyAccent}>تعليم أفضل</span>
            </h2>
            <p className={s.storyText}>
              في عالم يتسارع فيه التغيير، لاحظنا أن المناهج التقليدية لم تعد
              قادرة على إعداد أطفالنا للمستقبل. قرّرنا البناء من جديد — بالذكاء
              الاصطناعي، وبالعربية، وبقلب يؤمن بكل طفل.
            </p>
            <ul className={s.storyPoints}>
              {storyPoints.map((p, i) => (
                <li key={i}>
                  <i className="fas fa-check-circle"></i>
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className={s.storyIllustration}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className={s.illustrationIcon}>🌱</div>
            <div className={s.illustrationText}>نمو حقيقي، نتائج ملموسة</div>
            <div className={s.illustrationSub}>
              كل درس مُصمَّم ليُبني على السابق ويُحضّر للتالي
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════ WHAT WE OFFER ══════════ */}
      <section className={`${s.section} ${s.sectionCream}`}>
        <div className={s.sectionHeader}>
          <motion.span className={s.badge} {...fadeUp(0)}>⚡ ما نقدّمه</motion.span>
          <motion.h2 className={s.sectionTitle} {...fadeUp(0.1)}>
            كل ما تحتاجه في مكان واحد
          </motion.h2>
          <motion.p className={s.sectionSubtitle} {...fadeUp(0.2)}>
            منصة متكاملة تضع بين يديك أدوات التعلم الحديثة وأفضل المعلمين
          </motion.p>
        </div>

        <div className={s.offeringsGrid}>
          {offerings.map((item, i) => (
            <motion.div
              key={i}
              className={s.offeringCard}
              {...fadeUp(i * 0.08)}
              whileHover={{ y: -8 }}
            >
              <div className={`${s.offeringIconBox} ${s[item.color]}`}>
                <i className={`fas ${item.icon}`}></i>
              </div>
              <h3 className={s.offeringTitle}>{item.title}</h3>
              <p className={s.offeringText}>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════ WHY CHOOSE US ══════════ */}
      <section className={`${s.section} ${s.sectionWhite}`}>
        <div className={s.sectionHeader}>
          <motion.span className={s.badge} {...fadeUp(0)}>✅ لماذا ZED؟</motion.span>
          <motion.h2 className={s.sectionTitle} {...fadeUp(0.1)}>
            5 أسباب تجعلنا الخيار الأول
          </motion.h2>
          <motion.p className={s.sectionSubtitle} {...fadeUp(0.2)}>
            لسنا فقط منصة تعليمية — نحن شركاء في نجاح طفلك
          </motion.p>
        </div>

        <div className={s.whyGrid}>
          {whyCards.map((card, i) => (
            <motion.div
              key={i}
              className={s.whyCard}
              {...fadeUp(i * 0.09)}
              whileHover={{ y: -8 }}
            >
              <div className={`${s.whyIconCircle} ${s[card.circle]}`}>
                <i className={`fas ${card.icon}`}></i>
              </div>
              <h3 className={s.whyTitle}>{card.title}</h3>
              <p className={s.whyText}>{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════ TEAM ══════════ */}
      <section className={`${s.section} ${s.sectionCream}`}>
        <div className={s.sectionHeader}>
          <motion.span className={s.badge} {...fadeUp(0)}>👥 الفريق</motion.span>
          <motion.h2 className={s.sectionTitle} {...fadeUp(0.1)}>
            من نحن
          </motion.h2>
          <motion.p className={s.sectionSubtitle} {...fadeUp(0.2)}>
            فريق متنوع من المعلمين والمهندسين والمصمّمين يعملون معاً بشغف حقيقي
          </motion.p>
        </div>

        <div className={s.teamGrid}>
          {team.map((member, i) => (
            <motion.div
              key={i}
              className={s.teamCard}
              {...fadeScale(i * 0.1)}
              whileHover={{ y: -6 }}
            >
              <div className={s.teamAvatar}>{member.avatar}</div>
              <div className={s.teamName}>{member.name}</div>
              <div className={s.teamRole}>{member.role}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════ CONTACT CTA ══════════ */}
      <motion.section
        className={s.ctaSection}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className={s.ctaInner}>
          <h2 className={s.ctaTitle}>مستعد تبدأ رحلتك التعليمية؟</h2>
          <p className={s.ctaSubtitle}>
            انضم لأكثر من 20,000 طالب يتعلمون يومياً على منصة ZED ويُحقّقون
            نتائج حقيقية بأسلوب ممتع وفعّال.
          </p>

          <div className={s.ctaContacts}>
            {[
              { icon: "✉️", label: "البريد الإلكتروني", value: "Zed@info.com" },
              { icon: "📞", label: "الهاتف",             value: "+20 100 123 4567" },
              { icon: "📍", label: "العنوان",            value: "6th of October City, Cairo" },
            ].map((c) => (
              <div key={c.label} className={s.ctaContact}>
                <span className={s.ctaContactIcon}>{c.icon}</span>
                <div>
                  <div className={s.ctaContactLabel}>{c.label}</div>
                  <div className={s.ctaContactValue}>{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className={s.ctaButtons}>
            <Link to="/register" className={s.ctaBtnPrimary}>
              <i className="fas fa-user-plus"></i> سجّل مجاناً الآن
            </Link>
            <Link to="/courses" className={s.ctaBtnSecondary}>
              <i className="fas fa-book-open"></i> استعرض الكورسات
            </Link>
          </div>
        </div>
      </motion.section>

    </div>
  );
}
