import badges from "../../../data/achievementsData";
import BadgeCard from "../achievements/BadgeCard";
import styles from "../../../assets/css/dashboard.module.css"

export default function AchievementsTab() {
  const earnedBadges = badges.earned;
  const lockedBadges = badges.locked;
  const milestones = badges.milestones;

  return (
    <div className={styles["tab-panel"]} id="tab-achievements">

      {/* Summary */}
      <div className={styles["achievements-top"]}>
        <div className={styles["achievements-trophy-big"]}>🏆</div>

        <div className={styles["achievements-summary"]}>
          <h2>عمل رائع!</h2>
          <p>لقد تقدمت بشكل ممتاز في رحلتك التعليمية.</p>

          <div className={styles["xp-bar-wrap"]}>
            <div className={styles["xp-bar-label"]}>
              <span>تقدم XP نحو المستوى 2</span>
              <span>{badges.xp.current} / {badges.xp.max}</span>
            </div>

            <div className={styles["xp-bar"]}>
              <div
                className={styles["xp-bar-fill"]}
                style={{ width: `${badges.xp.percent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Earned */}
      <h3 className={styles["achievements-section-title"]}>🎖️ الشارات المحققة</h3>
      <div className={styles["badges-grid"]}>
        {earnedBadges.map((badge) => (
          <BadgeCard key={badge.id} badge={badge} />
        ))}
      </div>

      {/* Locked */}
      <h3 className={styles["achievements-section-title"]}>🔒 شارات مقفلة</h3>
      <div className={styles["badges-grid"]}>
        {lockedBadges.map((badge) => (
          <BadgeCard key={badge.id} badge={badge} locked />
        ))}
      </div>

      {/* Milestones */}
      <h3 className={styles["achievements-section-title"]}>📍 المراحل</h3>

      <div className={styles["milestones-list"]}>
        {milestones.map((m) => (
          <div key={m.id} className={styles["milestone-item"]}>
            <div className={`milestone-icon ${m.status}`}>
              {m.icon}
            </div>

            <div className={styles["milestone-info"]}>
              <div className={styles["milestone-title"]}>{m.title}</div>
              <div className={styles["milestone-desc"]}>{m.desc}</div>
            </div>

            <span className={`milestone-status ${m.status}`}>
              {m.value}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}