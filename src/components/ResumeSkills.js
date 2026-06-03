import React, { Component } from "react"
import JSONData from "../data/resumeconfig.json"

const skills = JSONData.skills_section;

class RenderSkills extends Component {
    render() {
        return(
            // wraps whole skills section
            <div className="row  margin-top--lg">
                <div className="col col--2 print-title-col">
                    <h2 className="resumeH2">
                        {skills.skills_section_name}
                    </h2>
                </div>
                {/* wraps all skills listings */}
                <div className="col row padding-horiz--none skills-list print-content-col">
                    {
                        skills.subsection.map((subsection) => {
                            return(
                                // wraps single skill type
                                <div className="col col--6 protect-break print-skill">
                                    <h2 className="protect-break">
                                        {subsection.subsection_name}
                                    </h2>
                                    {/* wraps skills list */}
                                    <div className="entry protect-break">
                                        <ul>
                                            { 
                                                subsection.subsection_list.map((list) => {
                                                    return(
                                                        <li className="skills">
                                                            {list}
                                                        </li>
                                                    );    
                                                }) 
                                            }
                                        </ul>
                                    </div>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
        );
    }
}
export default RenderSkills;