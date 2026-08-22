// O'z rasmingizni qo'yish uchun: `photoSrc` ga rasm faylining yo'lini bering,
// masalan: import photo from '../assets/rasm.jpg' va photoSrc={photo}
// Rasm bo'lmasa, blueprint uslubidagi chizma-portret ko'rsatiladi.
const photoSrc = null;

export default function Hero() {
  return (
    <header className="hero">
      <div className="wrap">
        <div className="hero-top">
          <div>
            <div className="eyebrow"></div>
            <h1 className="name">
              Faxriddin
              <br />
              Muhammadaliyev<span className="cursor">_</span>
            </h1>
            <p className="tagline">
              Frontend dasturchi. Interfeyslarni muhandislik aniqligi bilan,
              chizmadagidek puxta va o'ylangan holda quraman.
            </p>
            <div className="hero-actions">
              <a className="btn" href="https://port-loyiha.vercel.app/">
                Loyihalarni ko'rish →
              </a>
              <a className="btn ghost" href="#contact">
                Bog'lanish
              </a>
              <a
                className="btn ghost"
                href="/Fahriddin_Muhammadaliyev_Frontend_Rezume.pdf"
                target="blank"
              >
                Rezyume
              </a>
              <a
                className="btn ghost"
                href="https://www.youtube.com/@fahriddin_web"
              >
                YouTube kanalim
              </a>
            </div>
          </div>

          <div>
            <div>
              <div className="photo-frame">
                <div className="photo-inner">
                  <img
                    src="/img/face.jpg"
                    alt="Faxriddin Muhammadaliyev"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
