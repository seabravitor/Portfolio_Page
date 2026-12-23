import { useState } from 'react';
import weekndr from '../Assets/weekndr site.png';
import checkin from '../Assets/checkin.png';
import blogcomputer from '../Assets/blogcomputer.png';
import calculadoraphone from '../Assets/calculadoraphone.png';
import videowavesappgif from '../Assets/wavesapp_video.gif';
import moreapp from '../Assets/moreapponboardingphone.png';
import phytongame from '../Assets/phytongame.png';
import equitoagent from '../Assets/equito-agent.jpeg';
import equitoacademy from '../Assets/equito-academy.png';

// To add a project, copy one object. A filter button appears only when
// at least one project uses that category.
const CATEGORIES = ['All', 'AI Projects', 'Engineer (mobile)', 'Engineer (web)', 'Data Analytics', 'Product Designer'];

const projects = [
    {
        className: 'equitoagent',
        title: 'Equito AI Agent for Bugs',
        subtitle: 'Slack bot for fast bug fixes and minor improvements',
        categories: ['AI Projects'],
        image: equitoagent, alt: 'Equito AI bug analyzer in Slack',
        rows: [
            { label: 'Tools: ', items: ['Slack', 'GitHub', 'Firebase', 'GCP', 'Jira', 'Confluence'] },
        ],
        paragraphs: [
            'Any Slack thread about a bug or a small improvement got forwarded to a dedicated channel, where a bot took it from there. It was connected to our GitHub repo, Firebase, GCP, Jira and Confluence, and it had the product context to work with.',
            'First it searched Jira for duplicate tickets and looked through the related code. Then it posted its analysis, including whether it could handle the fix itself or needed a person.',
            'From there, a simple reply in the thread or an emoji reaction was enough to tell it to go ahead: create the Jira ticket, open a branch, commit the change and send it to dev review.',
        ],
    },
    {
        className: 'equitoacademy',
        title: 'Equito Academy Hub',
        subtitle: 'Internal e-learning app',
        categories: ['Engineer (web)'],
        image: equitoacademy, alt: 'Equito Academy Hub',
        rows: [
            { label: 'Stack: ', items: ['React Native'] },
            { label: 'Tools: ', items: ['Git', 'Firebase', 'GCP', 'Jira', 'Confluence', 'Claude Code', 'Claude Design', 'GitHub Spec Kit'] },
        ],
        paragraphs: [
            'Alongside my day-to-day work as product manager, I developed our internal e-learning tool from scratch and became its owner: maintaining it, fixing bugs and launching new features.',
        ],
    },
    {
        title: 'WEEKNDR.TV',
        subtitle: 'Live website',
        categories: ['Engineer (web)'],
        image: weekndr, alt: 'WEEKNDR website',
        rows: [
            { label: 'Tools: ', items: ['WordPress'] },
        ],
        paragraphs: [
            'The live website for WEEKNDR, the creative agency where I worked as Product Manager. It is built on WordPress and showcases the brand and the client work.',
        ],
        links: [
            { label: 'Visit website', href: 'https://weekndr.tv/?i=1' },
        ],
    },
    {
        className: 'checkinapp',
        title: 'QR Class Check-in',
        subtitle: 'Mobile app for Android and iOS (not available for download)',
        categories: ['Engineer (mobile)'],
        image: checkin, alt: 'QR Class Check-in app',
        rows: [
            { label: 'Stack: ', items: ['React Native'] },
        ],
        paragraphs: [
            'I built this app for freelance teachers and small studios who need a simple way to track student attendance and get a clearer view of their operations and finances.',
            'It reached MVP stage: a working system for managing classes and tracking credits. Development is currently on pause.',
        ],
        links: [
            { label: 'View code', href: 'https://github.com/seabravitor/wallet-checkin-app' },
        ],
    },
    {
        className: 'moreappacad',
        title: 'MoreApp',
        subtitle: 'Mobile app for Android and iOS',
        categories: ['Engineer (mobile)'],
        image: moreapp, alt: 'MoreApp onboarding screen',
        rows: [
            { label: 'Languages: ', items: ['TypeScript'] },
            { label: 'Stack: ', items: ['React.js'] },
            { label: 'Tools: ', items: ['MongoDB', 'Google Cloud Platform', 'StoryBook', 'Jira', 'Bitbucket'] },
        ],
        paragraphs: [
            'In the summer of 2021 I joined MoreApp as a Jr. Front-End Developer and helped build parts of their new app. MoreApp is a SaaS used in more than 140 countries to digitise paperwork through digital forms, on the app and on the web.',
            'The goal of the new version was a fresh interface, several improvements and new features. I contributed to two production releases.',
        ],
        links: [
            { label: 'iOS', href: 'https://apps.apple.com/us/app/moreapp-forms/id839543670' },
            { label: 'Android', href: 'https://play.google.com/store/apps/details?id=com.moreapp&hl=en_US&gl=US' },
        ],
    },
    {
        className: 'blog',
        title: 'Full-Stack Blog',
        subtitle: 'Web app',
        categories: ['Engineer (web)'],
        image: blogcomputer, alt: 'Blog home page',
        rows: [
            { label: 'Languages: ', items: ['JavaScript', 'HTML', 'CSS'] },
            { label: 'Stack: ', items: ['React', 'Express.js', 'Node.js'] },
        ],
        paragraphs: [
            'A beta version of a generic blog. The home page shows posts written by users, and anyone can register and start writing about whatever they want to share with the community.',
            'I built it as one of the projects during the Full-Stack: JavaScript and React Bootcamp at Barcelona Code School.',
        ],
        links: [
            { label: 'View code', href: 'https://github.com/seabravitor/BootCampProjects_Blog_Client' },
        ],
    },
    {
        className: 'wavesapp',
        title: 'Ripple Waves Forecast',
        subtitle: 'Mobile app for Android and iOS (not available for download)',
        categories: ['Engineer (mobile)'],
        image: videowavesappgif, alt: 'Ripple Waves Forecast app demo',
        rows: [
            { label: 'Stack: ', items: ['React Native'] },
            { label: 'Tools: ', items: ['Google Places API', 'StormGlass API'] },
        ],
        paragraphs: [
            'My final project for the React Native part of the Full-Stack Bootcamp. The app shows the weather and the waves for your current location, or for any other city in the world.',
            'Locations come from the Google Places API and the forecast comes from the StormGlass API.',
        ],
        links: [
            { label: 'View code', href: 'https://github.com/seabravitor/BootCampProjects_WavesForecastApp_ReactNative' },
        ],
    },
    {
        className: 'calculadora',
        title: 'Calculator',
        subtitle: 'Mobile app',
        categories: ['Engineer (mobile)'],
        image: calculadoraphone, alt: 'Calculator app',
        rows: [
            { label: 'Stack: ', items: ['React Native'] },
        ],
        paragraphs: [
            'A simple calculator I made for a job recruitment process. It covers addition, subtraction, multiplication, division, percentage and remainder.',
        ],
        links: [
            { label: 'View code', href: 'https://github.com/seabravitor/Calculator_App' },
        ],
    },
    {
        className: 'python',
        title: 'Python (100 exercises)',
        subtitle: 'Introductory Python certification',
        categories: [],
        image: phytongame, alt: 'Python game',
        rows: [
            { label: 'Languages: ', items: ['Python'] },
        ],
        paragraphs: [
            'A collection of the exercises I completed during an introductory Python certification. Most are logic problems, and some use Python libraries to interact with the user, like small games (Casino, Rock Paper Scissors, Magic and others).',
        ],
        links: [
            { label: 'View code', href: 'https://github.com/seabravitor/Phyton_100_Exercises' },
        ],
    },
];

function Project({ p, imageSide }) {
    const image = <img src={p.image} alt={p.alt} />;
    return (
        <div className={p.className}>
            <div className="grid2projects">
                {imageSide === 'left' && image}
                <div>
                    <h2>{p.title}</h2>
                    <p><b>{p.subtitle}</b></p>
                    {p.paragraphs.map((text) => <p key={text}>{text}</p>)}
                    {p.rows.map((row) => (
                        <div className="project-row" key={row.label}>
                            <p><b>{row.label}<span>{row.items.join(', ')}</span></b></p>
                        </div>
                    ))}
                    {p.links?.map((l) => (
                        <a className="project-link" key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                    ))}
                </div>
                {imageSide === 'right' && image}
            </div>
        </div>
    );
}

function Projects() {
    const [filter, setFilter] = useState('All');
    const used = CATEGORIES.filter((c) => c === 'All' || projects.some((p) => p.categories.includes(c)));
    const visible = projects.filter((p) => filter === 'All' || p.categories.includes(filter));

    return (
        <section className="projects" id="projects">
            <header className="projects-intro">
                <h2>Beyond the Roadmap:</h2>
                <p> As a Product Manager, I don't just write specs, I also help building. Here is a collection of AI agents, data pipelines, web/mobile apps, and UX/UI work.</p>
            </header>
            <div className="projects-filters" role="group" aria-label="Filter projects by category">
                {used.map((c) => (
                    <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
                ))}
            </div>
            <div>
                {visible.map((p, i) => (
                    <Project p={p} imageSide={i % 2 === 0 ? 'left' : 'right'} key={p.title} />
                ))}
            </div>
        </section>
    );
}

export default Projects;
