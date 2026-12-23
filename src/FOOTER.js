import './App.css';
import github from './Assets/github-logo.png'
import linkedin from './Assets/linkedin1.png'
import curriculo from './Assets/CV_Vitor_Seabra_Sansao_PM_PO.pdf';
import curriculo_vitae from './Assets/curriculum-vitae.png';
import PSPO from './Assets/scrum-pspo.png';

function Intro() {
    return (         
    <div class='background'>
        <div class="footer">
            <p><b>seabra.vitors@gmail.com</b></p>
            <p><b>+34 677 82 32 82</b></p>
            <a href={curriculo} download="CV_Vitor_Seabra_Sansao_PM_PO.pdf" target="_blank" rel="noopener noreferrer"><img src={curriculo_vitae} title="Download CV" alt="curriculo_vitor_seabra" /></a>
            <a href="https://www.linkedin.com/in/vitorseabrasansao/"><img src={linkedin} alt="linkedin_vitor_seabra"/></a>
            <a href="https://github.com/seabravitor"><img src={github} alt="github_vitor_seabra"/></a>
            <a href="https://www.credly.com/badges/d5d5cb3b-cde5-4ca9-b796-f9ff8e1b6f9f/public_url" target="_blank" rel="noopener noreferrer"><img src={PSPO} title="Product Owner - Scrum certification" alt="credly_PSPO_vitor_seabra" /></a>
        </div>
    </div>
    )
}

export default Intro;