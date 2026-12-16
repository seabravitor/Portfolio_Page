import '../App.css';

const skills = [
    {
        title: 'Product Management',
        description: 'Deciding what to build and why, then getting it shipped with the team.',
        items: ['Agile & Scrum', 'Backlog Management', 'Product Discovery', 'Product Design', 'Release Planning', 'Product Vision', 'Stakeholder Management'],
    },
    {
        title: 'Tech & Data',
        description: 'Hands-on building, plus the data to know whether it worked.',
        items: ['HTML', 'CSS', 'JavaScript', 'React', 'React Native', 'SQL', 'REST APIs', 'Data Analytics', 'User Analysis', 'AI-Assisted Development', 'Prompt Engineering', 'System Design', 'CI/CD Fundamentals'],
    },
    {
        title: 'Marketing & Growth',
        description: 'Getting products in front of the right users, and keeping them.',
        items: ['Paid & Organic Growth', 'Lead Generation', 'A/B Testing', 'Conversion Optimization', 'Onboarding & Activation', 'Customer Retention', 'Lifecycle Communication', 'International Market Expansion'],
    },
];

function Additional() {
    return (
        <div className="additional" id="additional">
            <h1>SKILLS &amp; EXPERTISE</h1>
            <p className="skills-intro">
                The toolkit behind the work above: how I shape products, build them hands-on, and grow them once they are live.
            </p>

            <div className="grid3skills">
                {skills.map((group) => (
                    <div className="skillblock" key={group.title}>
                        <h2>{group.title}</h2>
                        <p className="skill-desc">{group.description}</p>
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
                    <h2>Languages</h2>
                    <p><b>Portuguese:</b> Native (C2)</p>
                    <p><b>English:</b> Advanced (C1)</p>
                    <p><b>Spanish:</b> Advanced (C1)</p>
                    <p><b>Catalan:</b> Basic (A2)</p>

                    <h2>Volunteer Work</h2>
                    <p><b> · Lifeguard</b></p>
                    <p>Corpo de bombeiros de Santa Catarina, Florianópolis, Brazil</p>
                    <p><b> · Hostel Staff</b></p>
                    <p>Casa d' Alagoa, Faro, Portugal | Fabrizzio's Petit, Barcelona, Spain</p>
                    <p><b> · Content Manager Workshop</b></p>
                    <p>4YFN (4 Years from Now)</p>
                </div>
                <div>
                    <h2>Certificates</h2>
                    <p><b> · Scrum.org</b></p>
                    <p>Professional Scrum Product Owner</p>
                    <p><b> · IBM</b></p>
                    <p>AI Product Manager Professional</p>
                    <p><b> · IE University</b></p>
                    <p>Brand and Product Management</p>
                    <p><b> · Curso em Vídeo</b></p>
                    <p>Intermediate Python 3, Mundo 2</p>
                    <p><b> · Udemy</b></p>
                    <p>HTML5, CSS3, JavaScript: Build 7 Projects</p>
                    <p>Product Discovery Process</p>
                    <p>Software Architecture & System Design></p>
                </div>
            </div>
        </div>
    )
}

export default Additional;