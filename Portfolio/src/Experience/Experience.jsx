import "./Experience.css";

function Experience() {
    return (
        <div id="Experience" className="experience">
            <h1>Experience</h1>
            <div className="exp_cards">
                <div className="exp_ai">
                    <h3>AI/ML Intern</h3>
                    <h5>Avekshaa Technologies</h5>
                    <p>Dec 2024 - Jan 2025</p>
                    <li><ul>Contributed to LLM development and fine-tuning initiatives</ul></li>
                    <li><ul>Built and optimized machine learning models</ul></li>
                    <li><ul>Generated and preprocessed datasets for model training</ul></li>
                    <li><ul>Collaborated with team members to improve model performance</ul></li>
                </div>

                <div className="exp_labview">
                    <h3>LabView Developer Intern</h3>
                    <h5>DatCAM Automation</h5>
                    <p>Oct 2025 - Nov 2025</p>
                    <li><ul>Designed and implemented LabVIEW simulation workflows.</ul></li>
                    <li><ul>Developed automation and signal processing modules.</ul></li>
                    <li><ul>Built and optimized block diagram system logic.</ul></li>
                    <li><ul>Debugged and validated applications for reliable performance.</ul></li>
                </div>

            </div>




        </div>
    );
}

export default Experience;
