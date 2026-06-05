import { useState } from "react";

export const Card = ({
  title = "Card Title",
  subtitle = "Subtitle or category",
  description = "This is a short description that gives context about this card's content.",
  image = null,
  badge = null,
  badgeColor = "#6c47ff",
  accentColor = "#6c47ff",
  footer = null,
  onClick = null,
  width = 320,
  variant = "default",
}) => {
  const [hovered, setHovered] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(12);

  const isClickable = !!onClick;

  const variants = {
    default: {
      background: "#ffffff",
      border: `1px solid ${hovered ? accentColor : "#e8e8e8"}`,
    },
    flat: {
      background: "#f9f8ff",
      border: `1px solid ${hovered ? accentColor : "transparent"}`,
    },
    outlined: {
      background: "transparent",
      border: `2px solid ${hovered ? accentColor : "#d0d0d0"}`,
    },
  };

  const v = variants[variant] || variants.default;

  const styles = {
    card: {
      width,
      borderRadius: 16,
      overflow: "hidden",
      background: v.background,
      border: v.border,
      boxShadow: hovered
        ? "0 16px 48px rgba(108,71,255,0.12), 0 4px 16px rgba(0,0,0,0.06)"
        : "0 2px 12px rgba(0,0,0,0.06)",
      transform: hovered ? "translateY(-4px)" : "translateY(0)",
      transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
      cursor: isClickable ? "pointer" : "default",
      fontFamily: "'Inter', system-ui, sans-serif",
      boxSizing: "border-box",
    },
    imagePlaceholder: {
      width: "100%",
      height: 180,
      background: `linear-gradient(135deg, ${accentColor}22 0%, ${accentColor}44 100%)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
    },
    img: {
      width: "100%",
      height: 180,
      objectFit: "cover",
      display: "block",
    },
    placeholderIcon: {
      fontSize: 48,
      opacity: 0.35,
    },
    badge: {
      position: "absolute",
      top: 12,
      left: 12,
      background: badgeColor,
      color: "#fff",
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      padding: "4px 10px",
      borderRadius: 20,
    },
    bookmarkBtn: {
      position: "absolute",
      top: 10,
      right: 10,
      background: bookmarked ? accentColor : "rgba(255,255,255,0.9)",
      border: "none",
      borderRadius: "50%",
      width: 34,
      height: 34,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      backdropFilter: "blur(4px)",
      transition: "background 0.2s ease, transform 0.15s ease",
      transform: bookmarked ? "scale(1.1)" : "scale(1)",
      flexShrink: 0,
      padding: 0,
    },
    body: {
      padding: "18px 20px 14px",
    },
    subtitle: {
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: accentColor,
      marginBottom: 6,
    },
    title: {
      fontSize: 17,
      fontWeight: 650,
      color: "#111",
      margin: "0 0 8px",
      lineHeight: 1.35,
      letterSpacing: "-0.02em",
    },
    description: {
      fontSize: 13.5,
      color: "#666",
      lineHeight: 1.65,
      margin: 0,
    },
    divider: {
      height: 1,
      background: "#f0f0f0",
      margin: "14px 20px 0",
    },
    footer: {
      padding: "12px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    likeBtn: {
      display: "flex",
      alignItems: "center",
      gap: 5,
      background: "none",
      border: "none",
      cursor: "pointer",
      color: liked ? "#e74c3c" : "#999",
      fontSize: 13,
      fontWeight: 500,
      padding: "4px 8px",
      borderRadius: 8,
      transition: "color 0.2s ease, background 0.15s ease",
      fontFamily: "inherit",
    },
    footerSlot: {
      fontSize: 13,
      color: "#aaa",
    },
  };

  const BookmarkIcon = ({ filled }) => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill={filled ? "#fff" : "none"}
      stroke={filled ? "#fff" : "#555"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );

  const HeartIcon = ({ filled }) => (
    <svg width="14" height="14" viewBox="0 0 24 24"
      fill={filled ? "#e74c3c" : "none"}
      stroke={filled ? "#e74c3c" : "currentColor"}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );

  const handleLike = (e) => {
    e.stopPropagation();
    setLiked((prev) => !prev);
    setLikeCount((c) => liked ? c - 1 : c + 1);
  };

  const handleBookmark = (e) => {
    e.stopPropagation();
    setBookmarked((prev) => !prev);
  };

  return (
    <div
      style={styles.card}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      <div style={styles.imagePlaceholder}>
        {image
          ? <img src={image} alt={title} style={styles.img} />
          : <span style={styles.placeholderIcon}>🖼</span>
        }
        {badge && <span style={styles.badge}>{badge}</span>}
        <button style={styles.bookmarkBtn} onClick={handleBookmark} aria-label="Bookmark">
          <BookmarkIcon filled={bookmarked} />
        </button>
      </div>

      <div style={styles.body}>
        {subtitle && <div style={styles.subtitle}>{subtitle}</div>}
        <h3 style={styles.title}>{title}</h3>
        <p style={styles.description}>{description}</p>
      </div>

      <div style={styles.divider} />

      <div style={styles.footer}>
        <button style={styles.likeBtn} onClick={handleLike} aria-label="Like">
          <HeartIcon filled={liked} />
          {likeCount}
        </button>
        {footer
          ? <span style={styles.footerSlot}>{footer}</span>
          : <span style={styles.footerSlot}>3 min read</span>
        }
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#f4f3f8",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: 24,
      padding: 48,
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      <Card
        title="Designing for Clarity"
        subtitle="UX Design"
        description="Good design is invisible. The best interfaces stay out of the way and let users accomplish what they came to do."
        badge="Featured"
        accentColor="#6c47ff"
        badgeColor="#6c47ff"
        footer="5 min read"
      />
      <Card
        title="The Future of Web Dev"
        subtitle="Engineering"
        description="Web development is evolving fast. From edge computing to AI-assisted coding, the landscape looks very different than it did five years ago."
        badge="New"
        accentColor="#0ea5e9"
        badgeColor="#0ea5e9"
        variant="flat"
        footer="8 min read"
      />
      <Card
        title="Building in Public"
        subtitle="Startup"
        description="Sharing your journey openly builds trust, attracts early adopters, and keeps you accountable — even when things aren't going perfectly."
        accentColor="#f59e0b"
        badgeColor="#f59e0b"
        variant="outlined"
        footer="4 min read"
      />
    </div>
  );
}