import React, { useState } from "react";

export const ProfileCard = ({
  name = "Alexandra Moore",
  role = "Senior Product Designer",
  location = "San Francisco, CA",
  bio = "Crafting intuitive digital experiences with a focus on accessibility and clean visual systems. 6+ years in product design.",
  avatar = null,
  accentColor = "#6c47ff",
  stats = [
    { label: "Projects", value: "128" },
    { label: "Followers", value: "4.2k" },
    { label: "Following", value: "312" },
  ],
  skills = ["UI Design", "Figma", "React", "Prototyping"],
  social = {
    twitter: "#",
    github: "#",
    linkedin: "#",
  },
}) => {
  const [followed, setFollowed] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [cardHovered, setCardHovered] = useState(false);
  const [msgHovered, setMsgHovered] = useState(false);

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const s = {
    wrapper: {
      width: 360,
      fontFamily: "'Inter', system-ui, sans-serif",
      borderRadius: 24,
      overflow: "hidden",
      background: "#fff",
      boxShadow: cardHovered
        ? "0 24px 64px rgba(108,71,255,0.14), 0 4px 24px rgba(0,0,0,0.07)"
        : "0 4px 24px rgba(0,0,0,0.08)",
      transform: cardHovered ? "translateY(-6px)" : "translateY(0)",
      transition: "box-shadow 0.3s ease, transform 0.3s ease",
    },
    banner: {
      height: 100,
      background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColor}99 100%)`,
      position: "relative",
    },
    bannerPattern: {
      position: "absolute",
      inset: 0,
      backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 60%),
        radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
    },
    avatarWrap: {
      position: "absolute",
      bottom: -40,
      left: 24,
      width: 80,
      height: 80,
      borderRadius: "50%",
      border: "4px solid #fff",
      overflow: "hidden",
      background: `linear-gradient(135deg, ${accentColor}cc, ${accentColor})`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
    },
    avatarImg: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
    avatarInitials: {
      fontSize: 26,
      fontWeight: 700,
      color: "#fff",
      letterSpacing: "-0.02em",
    },
    statusDot: {
      position: "absolute",
      bottom: 4,
      right: 4,
      width: 14,
      height: 14,
      borderRadius: "50%",
      background: "#22c55e",
      border: "2.5px solid #fff",
    },
    body: {
      padding: "52px 24px 24px",
    },
    topRow: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      marginBottom: 4,
    },
    nameWrap: {},
    name: {
      fontSize: 20,
      fontWeight: 700,
      color: "#111",
      letterSpacing: "-0.03em",
      margin: 0,
    },
    role: {
      fontSize: 13,
      color: accentColor,
      fontWeight: 500,
      marginTop: 2,
    },
    location: {
      fontSize: 12,
      color: "#999",
      marginTop: 4,
      display: "flex",
      alignItems: "center",
      gap: 4,
    },
    actionRow: {
      display: "flex",
      gap: 8,
    },
    followBtn: {
      padding: "8px 18px",
      borderRadius: 20,
      border: "none",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
      transition: "all 0.2s ease",
      background: followed ? "#f0edff" : accentColor,
      color: followed ? accentColor : "#fff",
      boxShadow: followed ? "none" : `0 4px 12px ${accentColor}44`,
      fontFamily: "inherit",
      letterSpacing: "0.01em",
    },
    msgBtn: {
      width: 36,
      height: 36,
      borderRadius: "50%",
      border: `1.5px solid ${msgHovered ? accentColor : "#e8e8e8"}`,
      background: msgHovered ? `${accentColor}10` : "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "all 0.2s ease",
      flexShrink: 0,
    },
    bio: {
      fontSize: 13.5,
      color: "#555",
      lineHeight: 1.65,
      margin: "16px 0",
    },
    statsRow: {
      display: "flex",
      borderTop: "1px solid #f0f0f0",
      borderBottom: "1px solid #f0f0f0",
      padding: "14px 0",
      marginBottom: 16,
    },
    stat: {
      flex: 1,
      textAlign: "center",
    },
    statVal: {
      fontSize: 17,
      fontWeight: 700,
      color: "#111",
      letterSpacing: "-0.02em",
    },
    statLabel: {
      fontSize: 11,
      color: "#aaa",
      marginTop: 2,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
    },
    statDivider: {
      width: 1,
      background: "#f0f0f0",
      margin: "2px 0",
    },
    skillsRow: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6,
      marginBottom: 18,
    },
    skill: (idx) => ({
      padding: "5px 12px",
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 500,
      cursor: "default",
      transition: "all 0.18s ease",
      background: hoveredSkill === idx ? accentColor : `${accentColor}12`,
      color: hoveredSkill === idx ? "#fff" : accentColor,
      border: `1px solid ${hoveredSkill === idx ? accentColor : `${accentColor}30`}`,
    }),
    socialRow: {
      display: "flex",
      gap: 10,
    },
    socialBtn: (key) => ({
      width: 34,
      height: 34,
      borderRadius: 10,
      border: `1.5px solid ${hoveredSocial === key ? accentColor : "#ececec"}`,
      background: hoveredSocial === key ? `${accentColor}10` : "#fafafa",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "all 0.18s ease",
      textDecoration: "none",
    }),
  };

  const TwitterIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill={hoveredSocial === "twitter" ? accentColor : "#999"}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );

  const GithubIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill={hoveredSocial === "github" ? accentColor : "#999"}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );

  const LinkedinIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill={hoveredSocial === "linkedin" ? accentColor : "#999"}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );

  const MessageIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke={msgHovered ? accentColor : "#888"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );

  const PinIcon = () => (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
      stroke="#bbb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );

  return (
    <div
      style={s.wrapper}
      onMouseEnter={() => setCardHovered(true)}
      onMouseLeave={() => setCardHovered(false)}
    >
      {/* Banner */}
      <div style={s.banner}>
        <div style={s.bannerPattern} />
        <div style={s.avatarWrap}>
          {avatar
            ? <img src={avatar} alt={name} style={s.avatarImg} />
            : <span style={s.avatarInitials}>{initials}</span>
          }
          <div style={s.statusDot} />
        </div>
      </div>

      {/* Body */}
      <div style={s.body}>
        <div style={s.topRow}>
          <div style={s.nameWrap}>
            <h2 style={s.name}>{name}</h2>
            <div style={s.role}>{role}</div>
            <div style={s.location}>
              <PinIcon /> {location}
            </div>
          </div>
          <div style={s.actionRow}>
            <button
              style={s.followBtn}
              onClick={() => setFollowed((f) => !f)}
            >
              {followed ? "Following" : "Follow"}
            </button>
            <button
              style={s.msgBtn}
              onMouseEnter={() => setMsgHovered(true)}
              onMouseLeave={() => setMsgHovered(false)}
              aria-label="Message"
            >
              <MessageIcon />
            </button>
          </div>
        </div>

        <p style={s.bio}>{bio}</p>

        {/* Stats */}
        <div style={s.statsRow}>
          {stats.map((st, i) => (
            <>
              <div key={st.label} style={s.stat}>
                <div style={s.statVal}>{st.value}</div>
                <div style={s.statLabel}>{st.label}</div>
              </div>
              {i < stats.length - 1 && <div style={s.statDivider} />}
            </>
          ))}
        </div>

        {/* Skills */}
        <div style={s.skillsRow}>
          {skills.map((skill, i) => (
            <span
              key={skill}
              style={s.skill(i)}
              onMouseEnter={() => setHoveredSkill(i)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Social */}
        <div style={s.socialRow}>
          {social.twitter && (
            <a href={social.twitter} style={s.socialBtn("twitter")}
              onMouseEnter={() => setHoveredSocial("twitter")}
              onMouseLeave={() => setHoveredSocial(null)}
              aria-label="Twitter">
              <TwitterIcon />
            </a>
          )}
          {social.github && (
            <a href={social.github} style={s.socialBtn("github")}
              onMouseEnter={() => setHoveredSocial("github")}
              onMouseLeave={() => setHoveredSocial(null)}
              aria-label="GitHub">
              <GithubIcon />
            </a>
          )}
          {social.linkedin && (
            <a href={social.linkedin} style={s.socialBtn("linkedin")}
              onMouseEnter={() => setHoveredSocial("linkedin")}
              onMouseLeave={() => setHoveredSocial(null)}
              aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f4f3f8 0%, #ede9ff 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: 28,
      padding: 48,
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      <ProfileCard />
      <ProfileCard
        name="Marcus Chen"
        role="Full-Stack Engineer"
        location="New York, NY"
        bio="Building scalable systems at the intersection of performance and developer experience. Open source contributor and occasional writer."
        accentColor="#0ea5e9"
        stats={[
          { label: "Commits", value: "2.1k" },
          { label: "Followers", value: "8.7k" },
          { label: "Stars", value: "941" },
        ]}
        skills={["TypeScript", "Go", "Postgres", "k8s"]}
      />
    </div>
  );
}