import '../App.css';
import github from '../Assets/github-logo.png'
import linkedin from '../Assets/linkedin1.png'
import curriculo from '../Assets/CV_Vitor_Seabra_Sansao_PM_PO.pdf'
import curriculo_vitae from '../Assets/curriculum-vitae.png'
import PSPO from '../Assets/scrum-pspo.png'



function Intro() {

    return (         
    <div class="intro" id="scene">
        {/* <h1>Certified Product Owner</h1> */}
        <h1>Product Manager <span class="h1-sub">Technical Product Owner</span></h1>
        <h3>Bachelor in Business Administration - BBA</h3>
        <h3>Master in Digital Transformation Leadership</h3>
        <h3>Full-Stack JavaScript Bootcamp Graduate</h3>
        <br></br>
        <p>Scrum-certified Product Manager with 8 years of experience leading digital products, software, and applications for B2B, B2B2C, B2C, and internal platforms across fintech, real estate, localization, and creative industries.</p>
        <p>I bring a business-driven product view with hands-on technical execution: designing, developing, deploying, and maintaining tools alongside engineering teams.</p>
        <a href="https://github.com/seabravitor" target="_blank" rel="noopener noreferrer"><img src={github} title="Github" alt="github_vitor_seabra"/></a>
        <a href="https://www.linkedin.com/in/vitorseabrasansao/" target="_blank" rel="noopener noreferrer"><img src={linkedin} title="Linkedin" alt="linkedin_vitor_seabra"/></a>
        <a href={curriculo} download="CV_Vitor_Seabra_Sansao_PM_PO.pdf" target="_blank" rel="noopener noreferrer"><img src={curriculo_vitae} title="Download CV" alt="curriculo_vitor_seabra"/></a>
        <a href="https://www.credly.com/badges/d5d5cb3b-cde5-4ca9-b796-f9ff8e1b6f9f/public_url" target="_blank" rel="noopener noreferrer" ><img src={PSPO} title="Product Owner - Scrum certification" alt="credly_PSPO_vitor_seabra"/></a>
    </div>
    )
    }

export default Intro;
