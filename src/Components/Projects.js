import '../App.css';
import weekndr from '../Assets/weekndr site.png'
import checkin from '../Assets/checkin.png'
import blogcomputer from '../Assets/blogcomputer.png';
import calculadoraphone from '../Assets/calculadoraphone.png';
import videowavesappgif from '../Assets/wavesapp_video.gif';
import moreapp from '../Assets/moreapponboardingphone.png';
import phytongame from '../Assets/phytongame.png'
import equitoagent from '../Assets/equito-agent.jpeg'
import equitoacademy from '../Assets/equito-academy.png'

// Each project: text on one side, optional image on the other (imageSide).
// rows = the "Languages: / Stack: / Tools:" lines. Leave a row out if it doesn't apply.
const projects = [
    {
        className: 'equitoagent',
        title: 'Equito AI Agent for Bugs',
        subtitle: 'Slack bot for fast bug fixes and minor improvements',
        paragraphs: [
            'Any Slack thread about a bug or a small improvement got forwarded to a dedicated channel, where a bot took it from there. It was connected to our GitHub repo, Firebase, GCP, Jira and Confluence, and it had the product context to work with.',
            'First it searched Jira for duplicate tickets and looked through the related code. Then it posted its analysis, including whether it could handle the fix itself or needed a person.',
            'From there, a simple reply in the thread or an emoji reaction was enough to tell it to go ahead: create the Jira ticket, open a branch, commit the change and send it to dev review.',
        
        ],
        rows: [
            { label: 'Tools: ', items: ['Slack', 'GitHub', 'Firebase', 'GCP', 'Jira', 'Confluence'] },
        ],
        image: equitoagent, alt: 'Equito AI bug analyzer in Slack', imageSide: 'left',
    },
    {
        className: 'equitoacademy',
        title: 'Equito Academy Hub',
        subtitle: 'Internal e-learning app',
        paragraphs: [
            'Alongside my day-to-day work as product manager, I have developed from scratch and became the owner of the Academy hub, our internal e-learning tool. Maintaining, fixing bugs and launching new features.',
        ],
        rows: [
            { label: 'Stack: ', items: ['React Native'] },
            { label: 'Tools: ', items: ['Git', 'Firebase', 'GCP', 'Jira', 'Confluence', 'Claude Code', 'Claude Design', 'GitHub Spec Kit'] },
        ],
        image: equitoacademy, alt: 'Equito Academy Hub', imageSide: 'right',
    },
    {
        title: 'WEEKNDR.TV - Live Website',
        subtitle: 'Web Solution',
        paragraphs: [
            'The live website for WEEKNDR, the creative agency where I worked as Product Manager. It is built on WordPress and showcases the brand and the client work.',
        ],
        rows: [
            { label: 'Tools: ', items: ['WordPress'] },
        ],
        links: [{ label: 'Live Website', href: 'https://weekndr.tv/?i=1' }],
        image: weekndr, alt: 'weekndr', imageSide: 'left',
    },
    {
        className: 'checkinapp',
        title: 'QR Class Check-in - Mobile Application',
        subtitle: 'Android and iOS (not available for download)',
        paragraphs: [
            'I built this app for freelance teachers and small studios who need a simple way to track student attendance and get a clearer view of their operations and finances.',
            'It reached MVP stage: a working system for managing classes and tracking credits. Development is currently on pause.',
        ],
        rows: [
            { label: 'Stack: ', items: ['React Native'] },
        ],
        links: [{ label: 'View Code', href: 'https://github.com/seabravitor/wallet-checkin-app' }],
        image: checkin, alt: 'check-in-app', imageSide: 'right',
    },
    {
        className: 'moreappacad',
        title: 'MoreApp - Mobile Application',
        subtitle: 'Android and iOS',
        paragraphs: [
            'In the summer of 2021 I joined MoreApp as a Jr. Front-End Developer and helped build parts of their new app. MoreApp is a SaaS used in more than 140 countries to digitise paperwork through digital forms, on the app and on the web.',
            'The goal of the new version was a fresh interface, several improvements and new features. I contributed to two production releases.',
        ],
        rows: [
            { label: 'Languages: ', items: ['TypeScript'] },
            { label: 'Stack: ', items: ['React.js'] },
            { label: 'Tools: ', items: ['MongoDB', 'Google Cloud Platform', 'StoryBook', 'Jira', 'Bitbucket'] },
        ],
        links: [
            { label: 'iOS', href: 'https://apps.apple.com/us/app/moreapp-forms/id839543670' },
            { label: 'Android', href: 'https://play.google.com/store/apps/details?id=com.moreapp&hl=en_US&gl=US' },
        ],
        image: moreapp, alt: 'moreapp', imageSide: 'left',
    },
    {
        className: 'blog',
        title: 'Full Stack: Blog Website',
        subtitle: 'Web Solution',
        paragraphs: [
            'A beta version of a generic blog. The home page shows posts written by users, and anyone can register and start writing about whatever they want to share with the community.',
            'I built it as one of the projects during the Full-Stack: JavaScript and React Bootcamp at Barcelona Code School.',
        ],
        rows: [
            { label: 'Languages: ', items: ['JavaScript', 'HTML', 'CSS'] },
            { label: 'Stack ', items: ['React', 'Express.js', 'Node.js'] },
        ],
        links: [{ label: 'View Code', href: 'https://github.com/seabravitor/BootCampProjects_Blog_Client' }],
        image: blogcomputer, alt: 'blog', imageSide: 'right',
    },
    {
        className: 'wavesapp',
        title: 'Ripple Waves Forecast - Mobile Application',
        subtitle: 'Android and iOS (not available for download)',
        paragraphs: [
            'My final project for the React Native part of the Full-Stack Bootcamp. The app shows the weather and the waves for your current location, or for any other city in the world.',
            'Locations come from the Google Places API and the forecast comes from the StormGlass API.',
        ],
        rows: [
            { label: 'Stack: ', items: ['React Native'] },
            { label: 'Tools: ', items: ['Google Places API', 'StormGlass API'] },
        ],
        links: [{ label: 'View Code', href: 'https://github.com/seabravitor/BootCampProjects_WavesForecastApp_ReactNative' }],
        image: videowavesappgif, alt: 'gif', imageSide: 'left',
    },
    {
        className: 'calculadora',
        title: 'Calculator Project',
        subtitle: 'Web Solution',
        paragraphs: [
            'A simple calculator I made for a job recruitment process. It covers addition, subtraction, multiplication, division, percentage and remainder.',
        ],
        rows: [
            { label: 'Stack: ', items: ['React Native'] },
        ],
        links: [{ label: 'View Code', href: 'https://github.com/seabravitor/Calculator_App' }],
        image: calculadoraphone, alt: 'calculator', imageSide: 'right',
    },
    {
        className: 'python',
        title: 'Python (100 exercises)',
        subtitle: 'Introductory Python certification',
        paragraphs: [
            'A collection of the exercises I completed during an introductory Python certification. Most are logic problems, and some use Python libraries to interact with the user, like small games (Casino, Rock Paper Scissors, Magic and others).',
        ],
        rows: [
            { label: 'Languages: ', items: ['Python'] },
        ],
        links: [{ label: 'View Code', href: 'https://github.com/seabravitor/Phyton_100_Exercises' }],
        image: phytongame, alt: 'phytongame', imageSide: 'left',
    },
];

function Project({ p }) {
    const image = p.image ? <img src={p.image} alt={p.alt} /> : null;
    const side = p.imageSide || 'right';
    return (
        <div className={p.className}>
            <div className={`grid2projects`}>
                {side === 'left' && image}
                <div>
                     <h2>{p.title}</h2>
                     <p><b>{p.subtitle}</b></p>
                    {p.paragraphs.map((text) => <p key={text}>{text}</p>)}
                     {p.rows && p.rows.map((row) => (
                        <div className="project-row" key={row.label}>
                            <b><p>{row.label}
                            <span>{row.items.join(', ')}</span></p></b>
                        </div>
                    ))}
                    {p.links && (
                        <p>
                            {p.links.map((l) => (
                                <a key={l.label} href={l.href}><button>{l.label}</button></a>
                            ))}
                        </p>
                    )}
                </div>
                {side === 'right' && image}
            </div>
        </div>
    );
}

function Projects() {
    return (
        <div className="projects" id="projects">
            {projects.map((p) => <Project p={p} key={p.title} />)}
        </div>
    )
}

export default Projects;