const projects = [
  {
    sheet: "01/03",
    title: "Rayhon-project",
    desc: "Bu loyiha hozirgi holatda real ishlamoqda jamoamiz bilan tayyorlaganmiz va menga taomlar royhatini tuzib berish ajratilgan va bu admin oynasi uchun tayyorlanganligim sababli responsive holati yoq. Men qolganlarga korinishi uchun demo varintini olib qolganman.",
    tags: ["React"],
    link: "https://rayhon-project-sigma.vercel.app/",
    github: "https://github.com/fmuhammadaliyev/rayhon-project",
  },
  {
    sheet: "02/03",
    title: "Amanah-app",
    desc: "O'zbekistonda islomiy moliya sohasida birinchi bo'lib ishlab chiqilgan demo loyiha. Barcha ma'lumotlar namunaviy xarakterga ega.",
    tags: ["Next.js"],
    link: "https://amanah.muhammadaliyev.uz/",
    github: "https://github.com/fmuhammadaliyev/amanah-app",
  },
  {
    sheet: "03/03",
    title: "English-Dictionary",
    desc: "English Dictionary — bu ingliz tilidagi so‘zlarning ma’nosi, talaffuzi va qo‘llanilishini o‘rganishga yordam beradigan qulay va zamonaviy lug‘at loyihasidir.",
    tags: ["React"],
    link: "https://english-dictionary.muhammadaliyev.uz/",
    github: "https://github.com/fmuhammadaliyev/English-dictionary",
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <h2 className="section-title">
          <span className="num">04</span> Loyihalar
        </h2>
        <p className="section-sub">SELECTED WORK — DRAWINGS</p>
        <div className="projects">
          {projects.map((p) => (
            <div className="project" key={p.title}>
              <div className="project-sheet">
                <span>
                  SHEET
                  <br />
                  {p.sheet}
                </span>
                <span>
                  SCALE
                  <br />
                  1:1
                </span>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <a className="project-link" href={p.link}>
                  Ko'rish →
                </a>
                <br />
                <a className="project-link" href={p.github}>
                  Github →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
