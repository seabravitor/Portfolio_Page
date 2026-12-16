import '../App.css';
import propague from '../Assets/docsync.png'
import restoque from '../Assets/restoque.png'
import moreappLogo from '../Assets/moreapppng.png'
import weekndr from '../Assets/Weekndr.png'
import dpivot from '../Assets/DPIVOT.png'
import transperfect from '../Assets/transperfect.png'
import equito from '../Assets/equito.jpg'


function Work() {
    return (            
        <div class="work" id='work'>
        <h1>WORK EXPERIENCE</h1>
        <div class="equito">
            <div class="text">
            <img src={equito} alt="Logo Equito"/>
                <h2>EQUITO</h2>
                <h3>Technical Product Owner</h3>
                <p><b>Equito - Barcelona, Spain <br></br> (Dec 2025 - Current)</b></p>
                <p>Equito is a fintech real-estate investment platform (300K+ downloads, €42M AUM, 160+ properties). I own the product strategy across the B2C investment app and the internal operations platform.
                <br></br>
                <br></br>
                - Cut 4 third-party tools by developing native solutions, reducing technical debt, integration dependency, and costs by €10K+/month (including an in-house ERP migration without external consultancy costs)
                <br></br>
                - Assisted in the discovery-to-delivery of features that unlocked €150K in monthly recurring investment (MRR) volume
                <br></br>
                - Own 5 products while working hands-on in the build: prototyping UX/UI in Figma, contributing code, building AI agents, and running QA alongside engineering
                </p>
                <p class="results"><b>Results:</b> €10K+/month saved • 4 third-party tools replaced • €150K monthly recurring investment (MRR) volume unlocked</p>
                <p><b>Tools: Jira, Confluence, Asana, Mixpanel, GitHub, Figma, Lovable, Claude Cowork, Claude Code, Firebase, GCP</b></p>
            </div>
        </div>

        <div class="weekndr">
            <div class="text">
                <img src={weekndr} alt="Logo Weekndr"/>
                <h2>WEEKNDR</h2>
                <h3>Product Manager</h3>
                <p><b>Barcelona, Spain <br></br> (May 2025 - Sep 2025)</b></p>
                <p>WEEKNDR is a creative agency, combining social media management with a source of raw and authentic news of the entertainment industry. WEEKNDR is evolving from an agency into a multi-product platform.
                <br></br>
                <br></br>
                As a Product Manager, I helped shape this transition by designing and testing new digital experiences that support and expand the business model, preparing the company to pitch for investment. I led the development of:
                <br></br>
                <br></br>
                - A portfolio-driven website showcasing our brand and client work
                <br></br>
                - A product foundation to support future channels and monetization paths
                <br></br>
                - User-focused experimentation to guide strategy and execution
                <br></br>
                - Best practices across design and development
                <br></br>
                - An AI-driven content-creation agent
                </p>
                <p class="results"><b>Results:</b> AI-driven content-creation agent shipped • new monetization channels identified</p>
                <p><b>Tools: Pipefy, Notion, WordPress, Google Ads, VSCode, Expo Go, iOS SDK</b></p>
            </div>
        </div>

        <div class="dpivot">
            <div class="text">
                <img src={dpivot} alt="Logo Dpivot"/>
                <h2>DPIVOT</h2>
                <h3>Consultant Partner</h3>
                <p><b>Curitiba, Brazil (REMOTE)<br></br>(Jan 25 - Current)</b></p>
                <p>Dpivot is a consultancy firm based in Brazil specialized in change management, business growth, operational excellence, and technology implementation. The team is composed of professionals from diverse backgrounds and areas of expertise.
                <br></br>
                <br></br>
                Dpivot was born in a time when technology is disrupting every industry, and while AI gets most of the spotlight, we believe real change starts and ends with people. Our approach places people and culture at the center of transformation, because technology is just a tool - without people, there is no growth, no adoption, and no lasting excellence.
                <br></br>
                <br></br>
                As a Partner, I contribute to the strategic direction and have flexibility selecting the projects.
                <br></br>
                <br></br>
                As a Consultant, I contribute in analyzing areas for improvement, proposing the adoption of systems or processes to sustain the implementation of new technologies, such as Agile methodologies.
                </p>
            </div>
        </div>


        <div class="transperfect">
            <div class="text">
                <img src={transperfect} alt="Logo Transperfect"/>
                <h2>TRANSPERFECT</h2>
                <h3>Product Manager</h3>
                <p><b>Barcelona, Spain <br></br> (October 2021 - Mar 2025)</b></p>
                <p>GlobalLink Enterprise is a B2B Translation Management System (TMS) used by industry leaders across various countries.
                <br></br>
                <br></br>
                I led the product design and infrastructure relaunch of this B2B product, managing staff across multiple continents, with a 40% increase in dev velocity while reducing tech debt by 20%. Highlights:
                <br></br>
                <br></br>
                - Contributed to the redesign of key UI flows, using user shadowing sessions to create a more seamless experience
                <br></br>
                - Contributed to the migration from a monolithic architecture to microservices, improving scalability and reducing release downtime
                <br></br>
                - Supported 10+ six-figure enterprise deals for Fortune 500 clients across automotive, luxury, and technology sectors
                <br></br>
                - Conducted client migration to the relaunched product
                <br></br>
                - Defined the product strategy and roadmap, engaged stakeholders, conducted competitive analysis, and led the QA effort
                </p>
                <p class="results"><b>Results:</b> +40% dev velocity • -20% tech debt • 10+ six-figure enterprise deals supported</p>
                <p><b>Jira • Confluence • Figma • Jenkins • TestRail • Postman • Sumo • Rundeck</b></p>
            </div>
        </div>

        <div class="moreapp">
            <div class="text">
                            <div>
                                <a href="https://moreapp.com/en/"><img class="moreappicon" src={moreappLogo} alt=""/></a>
                                <h2>MOREAPP</h2>
                                <div class='grid2moreapp'>
                                    <div>
                                        <h3>Business Developer</h3>
                                        <p><b>Barcelona, Spain <br></br>(September 19 - May 21)</b></p>
                                        <p>Led a small team to develop marketing strategies, increasing registered leads by 120% resulting in over 80 paid new clients, 2k+ freemium users. Assisted in the product migration from credit-based to subscription model.</p>
                                        <p><b>Jira • Confluence • MongoDB • Google Data Studio • Google Ads • Instapage • Freshworks • Stripe</b></p>
                                    </div>
                                    <div>
                                        <h3>Product Specialist</h3>
                                        <p><b>Barcelona, Spain<br></br>(May 19 - September 21)</b></p>
                                        <p>Conducted product demos for new leads and assisted in setting up over 30 new clients. Provided first-line support in Portuguese, Spanish, and English, resulting in key insights for product development and growth.</p>
                                        <p><b>Jira • Confluence • Freshsales • Freshdesk • Freshchat</b></p>
                                    </div>
                                </div>
                            </div>
                    </div>
            </div>

                <div class="propague">
                <div class="text">
                <a href="https://docsync.com.br/"><img src={propague} alt="Logo Propague Doc Sync"/></a>
                    <h2>DOC.SYNC</h2>
                    <div class='grid2propague'>
                        <div>
                            <h2>Assistant of Production</h2>
                            <p><b>Florianópolis, Brazil <br></br>(August 2014 - October 2014)</b></p>
                            <p>As an assistant of production, my role was to support the account managers and the production team with the planning and execution of external projects. Besides digital advertising project, I was often out of the office dealing with suppliers and helping production to execute and guarantee quality of delivery.</p>
                        </div>
                        <div>
                            <h2>Account Manager</h2>
                            <p><b>Florianópolis, Brazil <br></br>(October 2014 - April 2015)</b></p>
                            <p>As an Account Manager, I was fully responsible for managing four accounts and overseeing their internal and external advertising projects. Working directly with clients, I frequently handled both internal and external negotiations.</p>
                        </div>
                    </div>

                </div>
            </div>

            <div class="restoque">
                <div class="text">
                <a href="https://www.restoque.com.br/"><img src={restoque} alt=""/></a>
                    <h2>Sales Manager</h2>
                    <p><b>Florianópolis, Brazil<br></br>(September 2015 - February 2016)</b></p>
                    <p>At John John, one of the group's many brands, I had the opportunity to lead a small team of six at the John John store, driving both team and individual sales targets while maintaining a healthy work environment. My key responsibilities included stock management, store display, sales, cashier operations, and conflict resolution.</p>
                </div>
            </div>
        </div>
    )
}

export default Work;