const skills = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 88 },
  { name: "Tailwind CSS", level: 87 },
  { name: "JavaScript / TypeScript", level: 85 },
  { name: "React", level: 80 },
  { name: "Next.js", level: 78 },
  { name: "Git / GitHub", level: 85 },
  { name: "UI / UX", level: 80 },
  { name: "API", level: 80 },
  { name: "AI", level: 80 },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <h2 className="section-title">
          <span className="num">03</span> Ko'nikmalar
        </h2>
        <p className="section-sub">SPECIFICATIONS — STACK</p>
        <div className="skills-grid">
          {skills.map((s) => (
            <div className="skill" key={s.name}>
              <div className="name">{s.name}</div>
              <div className="bar">
                <i style={{ width: `${s.level}%` }}></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
