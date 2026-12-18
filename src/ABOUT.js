
import './App.css';
import Intro from './Components/Intro';
import picture from './Assets/original.png';

function ABOUT() {
    return (
    <div>
        <div>
                        <Intro />
        </div>
        <div className="about">
            <div className="grid2about">

                <div className="about-content">

                    <div className="about-heading">
                        <h1>Hola, I'm Vitor.</h1>
                        <h2>I turn ideas into products and products into real-world impact.</h2>
                    </div>

                    <p>
                        I'm a Product Manager and hands-on builder with 8 years
                        of experience across <b>fintech, real estate, localization
                        and creative industries</b>.
                    </p>

                    <p>
                        Originally from Brazil and now based in Barcelona,
                        I work at the intersection of business and technology.
                        I enjoy taking ideas from discovery to delivery,
                        combining product strategy, technical execution and
                        a practical approach to problem-solving.
                    </p>

                    <p>
                        I'm particularly interested in AI and emerging
                        technologies, building agents, automating workflows
                        and prototyping solutions that create real value.
                    </p>

                    <div className="about-highlights">

                        <div className="about-highlight">
                            <h3>8+</h3>
                            <p>Years in digital products</p>
                        </div>

                        <div className="about-highlight">
                            <h3>B2B · B2C </h3>
                            <p>Business experience</p>
                        </div>

                        <div className="about-highlight">
                            <h3>Software & Mobile</h3>
                            <p>Product experience</p>
                        </div>

                    </div>

                </div>

                <img
                    className="profilepic"
                    src={picture}
                    alt="Vitor Seabra"
                />

            </div>
        </div>
    </div>
    );
}

export default ABOUT;
