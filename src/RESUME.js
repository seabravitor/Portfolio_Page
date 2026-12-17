
import React, { useEffect } from "react";
import { withRouter } from "react-router-dom";

import './App.css';
import SoftSkills from './Components/SoftSkills';
import Work from './Components/Work';
import Academic from './Components/Academic';
import Additional from './Components/Additional';

function PORTFOLIO({ location }) {
    const { pathname, hash } = location;

    useEffect(() => {
        if (pathname === "/resume") {
            if (hash) {
                const sectionId = hash.substring(1);

                const section = document.getElementById(sectionId);

                if (section) {
                    section.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            } else {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }
        }
    }, [pathname, hash]);

    return (
        <div className="portfolio">
            <SoftSkills />
            <Work />
            <Academic />
            <Additional />
        </div>
    );
}

export default withRouter(PORTFOLIO);
