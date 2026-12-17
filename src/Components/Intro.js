// import '../App.css';
// import github from '../Assets/github-logo.png'
// import linkedin from '../Assets/linkedin1.png'
// import curriculo from '../Assets/CV_Vitor_Seabra_Sansao_PM_PO.pdf'
// import curriculo_vitae from '../Assets/curriculum-vitae.png'
// import PSPO from '../Assets/scrum-pspo.png'



// function Intro() {

//     return (         
//     <div class="intro" id="scene">
//         {/* <h1>Certified Product Owner</h1> */}
//         <h1>Product Manager </h1>
//         <h1>Technical Product Owner </h1>
//         <h3>Bachelor in Business Administration - BBA</h3>
//         <h3>Master in Digital Transformation Leadership</h3>
//         <h3>Full-Stack JavaScript Bootcamp Graduate</h3>
//         <h3>AI Product Manager IBM Certified</h3>
//         <p>Scrum-certified Product specialist with 8 years of experience leading digital products, software, and mobile applications for B2B, B2B2C, B2C.</p>
//         <a href="https://github.com/seabravitor" target="_blank" rel="noopener noreferrer"><img src={github} title="Github" alt="github_vitor_seabra"/></a>
//         <a href="https://www.linkedin.com/in/vitorseabrasansao/" target="_blank" rel="noopener noreferrer"><img src={linkedin} title="Linkedin" alt="linkedin_vitor_seabra"/></a>
//         <a href={curriculo} download="CV_Vitor_Seabra_Sansao_PM_PO.pdf" target="_blank" rel="noopener noreferrer"><img src={curriculo_vitae} title="Download CV" alt="curriculo_vitor_seabra"/></a>
//         <a href="https://www.credly.com/badges/d5d5cb3b-cde5-4ca9-b796-f9ff8e1b6f9f/public_url" target="_blank" rel="noopener noreferrer" ><img src={PSPO} title="Product Owner - Scrum certification" alt="credly_PSPO_vitor_seabra"/></a>
//     </div>
//     )
//     }

// export default Intro;

import { useState, useEffect, useRef } from 'react';
import '../App.css';
import github from '../Assets/github-logo.png';
import linkedin from '../Assets/linkedin1.png';
import curriculo from '../Assets/CV_Vitor_Seabra_Sansao_PM_PO.pdf';
import curriculo_vitae from '../Assets/curriculum-vitae.png';
import PSPO from '../Assets/scrum-pspo.png';

const ROLES = ['Manager', 'Owner', 'Builder'];
const VISIBLE = 3;      // items shown above/below the selected one
const STEP = 34;        // degrees between items on the "cylinder"
const RADIUS = 110;     // px, curvature of the wheel
const mod = (n, m) => ((n % m) + m) % m;

function RoleWheel() {
  const [active, setActive] = useState(0);   // unbounded index -> infinite loop
  const [paused, setPaused] = useState(false);
  const touchY = useRef(null);
  const lastWheel = useRef(0);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive(a => a + 1), 2200);
    return () => clearInterval(id);
  }, [paused]);

  const onWheel = (e) => {
    const now = Date.now();
    if (now - lastWheel.current < 250) return;   // throttle
    lastWheel.current = now;
    setActive(a => a + Math.sign(e.deltaY));
  };

  const onTouchStart = (e) => { touchY.current = e.touches[0].clientY; setPaused(true); };
  const onTouchMove = (e) => {
    if (touchY.current === null) return;
    const dy = touchY.current - e.touches[0].clientY;
    if (Math.abs(dy) > 30) {
      setActive(a => a + Math.sign(dy));
      touchY.current = e.touches[0].clientY;
    }
  };
  const onTouchEnd = () => { touchY.current = null; setPaused(false); };

  const items = [];
  for (let k = active - VISIBLE; k <= active + VISIBLE; k++) {
    const offset = k - active;
    const angle = (offset * STEP * Math.PI) / 180;
    const y = RADIUS * Math.sin(angle);
    const z = RADIUS * (Math.cos(angle) - 1);
    items.push(
      <span
        key={k}                       // stable key per slot -> smooth CSS transition
        className={`wheel-item ${offset === 0 ? 'is-active' : ''}`}
        style={{
          transform: `translateY(-50%) translate3d(0, ${y}px, ${z}px) rotateX(${-offset * STEP}deg)`,
          opacity: Math.max(0, 1 - Math.abs(offset) * 0.33),
        }}
        onClick={() => setActive(k)}
      >
        {ROLES[mod(k, ROLES.length)]}
      </span>
    );
  }

  return (
    <div
      className="wheel"
      aria-hidden="true"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div className="wheel-band" />
      {items}
    </div>
  );
}

function Intro() {
  return (
    <div className="intro" id="scene">
      <h1 className="role-title" aria-label="Product Manager, Product Owner, Product Builder">
        <span className="role-fixed">Product</span>
        <RoleWheel />
      </h1>
      <div>
      <h3>Bachelor in Business Administration - BBA</h3>
      <h3>Master in Digital Transformation Leadership</h3>
      </div>
      <div>
      <h3>Full-Stack JavaScript Bootcamp Graduate</h3>
      <h3>AI Product Manager IBM Certified</h3>
      </div>
      <p></p>
      <a href="https://github.com/seabravitor" target="_blank" rel="noopener noreferrer"><img src={github} title="Github" alt="github_vitor_seabra" /></a>
      <a href="https://www.linkedin.com/in/vitorseabrasansao/" target="_blank" rel="noopener noreferrer"><img src={linkedin} title="Linkedin" alt="linkedin_vitor_seabra" /></a>
      <a href={curriculo} download="CV_Vitor_Seabra_Sansao_PM_PO.pdf" target="_blank" rel="noopener noreferrer"><img src={curriculo_vitae} title="Download CV" alt="curriculo_vitor_seabra" /></a>
      <a href="https://www.credly.com/badges/d5d5cb3b-cde5-4ca9-b796-f9ff8e1b6f9f/public_url" target="_blank" rel="noopener noreferrer"><img src={PSPO} title="Product Owner - Scrum certification" alt="credly_PSPO_vitor_seabra" /></a>
    </div>
  );
}

export default Intro;
