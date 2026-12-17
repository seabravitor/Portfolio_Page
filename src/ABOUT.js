import './App.css';
import Intro from './Components/Intro';
import picture from './Assets/original.jpeg'

function ABOUT() {
    return (        
    <div class="about">           
        <Intro/>
        <div class="grid2about" >
                <div>
                    <h1>Hola,</h1>
                    <h2>My name is Vitor ;)</h2>

                    <p><b>Scrum-certified Product Manager with 8 years of experience across B2B, B2B2C, and B2C digital products. Combining product strategy, technical execution, and AI-driven applications.</b></p>

                    <p>Originally from Brazil and currently based in Spain, my background sits at the intersection of business and technology. I hold a degree in Business Administration and a Master's with 2:1 honours in Digital Transformation Leadership. I also completed a Full-Stack JavaScript Bootcamp to strengthen my technical skills and get closer to the code behind the products I build.</p>

                    <p>Throughout my career, I've worked across fintech, real estate, localization, and creative industries, growing from business development into Product Management and Technical Product Ownership. I enjoy taking ideas from discovery to delivery, working closely with cross-functional teams to design, build, test, and launch meaningful solutions.</p>

                    <p>I'm particularly drawn to getting hands-on with technology: building AI agents, automating workflows, prototyping solutions, and using AI-assisted development to solve real problems and help teams move faster.</p>

                    <p>I bring analytical thinking, empathy, and relentless curiosity to everything I do. Outside work, I'm a sports enthusiast and tend to connect on a personal level to my co-workers as I find it pretty hard to turn down an after-work invitation.</p>

                </div>
                <img class="profilepic" src={picture} alt="Vitor Seabra Graduation Pic"/>
        </div>
    </div> 
    )
}

export default ABOUT;
