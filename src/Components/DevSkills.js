import '../App.css';
import programminglanguages from '../Assets/programminglanguages.png'

function DevSkills() {
    return (            
        <div id="devskills">
                <div class="devskills">
                <div><img src={programminglanguages} alt="programminglanguages"/></div>
                        <div class="grid3devskills">
                            <div>
                                <h2><b>Work Experience</b></h2>
                                <div class="shapecolor"></div>
                                <div class="shapecolor"></div>
                                <div class="shapecolor"></div>
                                <div class="shapewhite"></div>
                                <p><button>HTML</button>
                                <button>CSS</button></p>
                                <button>Javascript</button>
                                <button>Typescript</button>
                                <button>React.js</button>
                                <button>API</button>
                                <button>SQL</button>
                                <button>LLM models</button>
                                <button>AI Agents</button>
                            </div>
                            <div>
                                <h2><b>Academic Experience</b></h2>
                                <div class="shapecolor"></div>
                                <div class="shapecolor"></div>
                                <div class="shapewhite"></div>
                                <div class="shapewhite"></div>
                                <p><button>React Native</button></p>
                                <button>Express.js</button>
                                <button>Node.js</button>
                                <button>MongoDB</button>
                            </div>
                        </div>
                </div>
        </div>
    )
}

export default DevSkills;