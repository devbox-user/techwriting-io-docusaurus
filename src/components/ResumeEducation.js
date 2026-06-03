import React, { Component } from "react"
import JSONData from "../data/resumeconfig.json"

const education = JSONData.education_section;

class RenderEducation extends Component {
    render() {
        return(
            // wraps all education
            <div className="row margin-top--lg">
                <div className="col col--2 print-title-col">
                    <h2 className="resumeH2">
                        {education.education_section_name}
                    </h2>
                </div>
                {/* wraps all education listings */}
                <div className="col row padding-horiz--none skills-list print-content-col">
                    {
                        education.subsection.map((subsection) => {
                            return(
                                // wraps whole university listing
                                <div className="col print-university">
                                    <h2>
                                        {subsection.subsection_name}
                                        </h2>
                                    {/* wrap these for styling */}
                                    <div className="entry">
                                        <h3>
                                            {subsection.degree_name}
                                        </h3>
                                        <p className="resume-experience-tenure">
                                            {subsection.graduation_date}
                                        </p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        )
    }
}
export default RenderEducation;