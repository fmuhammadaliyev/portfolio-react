const specs = [
  { k: "Yo'nalish", v: "Frontend" },
  { k: "Tajriba", v: "5 oy" },
  { k: "Joylashuv", v: "Fergana, UZ" },
  { k: "Holat", v: "Loyihalarga ochiq", highlight: true },
];

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <h2 className="section-title">
          <span className="num">02</span> Haqida
        </h2>
        <p className="section-sub">PROFILE — ENGINEER</p>
        <div className="about-grid">
          <div className="about-text">
            <p>
              Men veb-ilovalar yaratishga ishtiyoqli Frontend dasturchiman.
              React va Next.js yordamida interaktiv, responsive va foydalanuvchi
              uchun qulay interfeyslar ishlab chiqaman. Kodni shunchaki
              ishlaydigan emas, balki toza, aniq va uzoq muddat
              qo‘llab-quvvatlanadigan tarzda yozishga e’tibor beraman. Yangi
              texnologiyalarni o‘rganishga, jamoa bilan ishlashga va real
              loyihalarda tajriba orttirib rivojlanishga e'tibor qaratganman.
            </p>
          </div>
          <div className="specs">
            <h3>TEXNIK MA'LUMOTNOMA</h3>
            {specs.map((row) => (
              <div className="spec-row" key={row.k}>
                <span className="k">{row.k}</span>
                <span
                  className="v"
                  style={row.highlight ? { color: "#8fd14f" } : undefined}
                >
                  {row.v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
