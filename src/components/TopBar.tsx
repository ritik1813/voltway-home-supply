export function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap">
        <div className="left">
          <a href="tel:+919310765871">
            <span className="dot">●</span>+91 93107 65871
          </a>
          <a href="#quote">
            <span className="dot">●</span>
            <span className="tb-long">Based in Gurugram, delivering across India</span>
            <span className="tb-short">Gurugram · Pan-India delivery</span>
          </a>
        </div>
        <div className="left tb-extra">
          <a href="#quote">Small Flats to Large Projects</a>
          <a href="#quote">Mon–Sat, 9:30am–7:30pm</a>
        </div>
      </div>
    </div>
  );
}
