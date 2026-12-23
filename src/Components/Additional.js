import '../App.css';
import portuguese from '../Assets/brazil.png';
import spanish from '../Assets/spain.png';
import english from '../Assets/usa.png';
import catalan from '../Assets/catalunya.png';

const skills = [
    {
        title: 'Product Management',
        items: ['Agile & Scrum', 'Backlog Management', 'Product Discovery', 'Product Design', 'Release Planning', 'Product Vision', 'Stakeholder Management'],
    },
    {
        title: 'Tech & Data',
        items: ['HTML', 'CSS', 'JavaScript', 'React', 'React Native', 'SQL', 'REST APIs', 'Data Analytics', 'User Analysis', 'AI-Assisted Development', 'Prompt Engineering', 'System Design', 'CI/CD Fundamentals'],
    },
    {
        title: 'Marketing & Growth',
        items: ['Paid & Organic Growth', 'Lead Generation', 'A/B Testing', 'Conversion Optimization', 'Onboarding & Activation', 'Customer Retention', 'Lifecycle Communication', 'International Market Expansion'],
    },
];

function Additional() {
    return (
        <div className="additional" id="additional">
            {/* <h1>SKILLS &amp; EXPERTISE</h1> */}
            <div className="languages">
                <h2>Languages</h2>
                <div className="languages-list">
                    <div className="language">
                        <img src={portuguese} alt="Portuguese flag"/>
                        <p><b>Portuguese:</b> Native (C2)</p>
                    </div>
                    <div className="language">
                        <img src={english} alt="English flag"/>
                        <p><b>English:</b> Advanced (C1)</p>
                    </div>
                    <div className="language">
                        <img src={spanish} alt="Spanish flag"/>
                        <p><b>Spanish:</b> Advanced (C1)</p>
                    </div>
                    <div className="language">
                        <img src={catalan} alt="Catalan flag"/>
                        <p><b>Catalan:</b> Basic (A2)</p>
                    </div>
                </div>
            </div>
            <div className="grid3skills">
                {skills.map((group) => (
                    <div className="skillblock" key={group.title}>
                        <h2>{group.title}</h2>
                        <ul className="skill-chips">
                            {group.items.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="grid2additional">
            <div>
                    <h2>Certificates</h2>
                    <p><b>Scrum.org</b> | Professional Scrum Product Owner</p>
                    <p><b>IBM</b> | AI Product Manager Professional</p>
                    <p><b>IE University</b> | Brand and Product Management</p>
                    <p><b>Curso em Vídeo</b> | Intermediate Python 3</p>
                    <p><b>Udemy</b></p>
                    <p>· HTML5, CSS3, JavaScript: Build 7 Projects</p>
                    <p>· Product Discovery Process</p>
                    <p>· Software Architecture & System Design></p>
                </div>
                <div>
                    <h2>Volunteer Work</h2>
                    <p><b>Lifeguard</b> | Corpo de bombeiros de Santa Catarina, Florianópolis, Brazil</p>
                    <p><b>Hostel Staff</b> </p>
                    <p> · Casa d' Alagoa, Faro, Portugal</p>
                    <p> · Fabrizzio's Petit, Barcelona, Spain</p>
                   <p><b>Content Manager Workshop</b> | 4YFN (4 Years from Now)</p>
                </div>
            </div>
        </div>
    )
}

export default Additional;