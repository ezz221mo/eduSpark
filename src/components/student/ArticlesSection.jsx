import styles from "../../assets/css/student-style.module.css"
export default function ArticlesSection({ articles = [] }) {
  return (
    <div className={styles["awareness-section"]} id="articles">
      <div className={styles["section-intro"]}>
        <h3>Awareness & Growth</h3>
        <p>Discover valuable insights to help you thrive and succeed</p>
      </div>

      <div className={styles["articles-grid"]}>
        {articles.map((article, index) => (
          <div className={styles["article-card"]} key={index}>
            {/* Image */}
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                height: 200,
              }}
            >
              <div
                className={styles["article-image"]}
                style={{
                  background: article.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "4rem",
                }}
              >
                {article.icon}
              </div>
            </div>

            {/* Category */}
            <span
              className={styles["article-category"]}
              style={article.categoryColor ? { color: article.categoryColor } : {}}
            >
              {article.category}
            </span>

            {/* Content */}
            <div className={styles["article-content"]}>
              <h4 className={styles["article-title"]}>{article.title}</h4>

              <p className={styles["article-excerpt"]}>{article.excerpt}</p>

              <div className={styles["article-meta"]}>
                <div className={styles["article-author"]}>
                  <div
                    className={styles["author-avatar"]}
                    style={article.authorColor ? { background: article.authorColor } : {}}
                  >
                    {article.author[0]}
                  </div>

                  <span>{article.author}</span>
                </div>

                <a
                  href="#"
                  className={styles["read-more"]}
                  style={article.readMoreColor ? { color: article.readMoreColor } : {}}
                >
                  Read More →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}