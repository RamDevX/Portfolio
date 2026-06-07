import './Skills.css';
function Skills() {
    return (
        <div id="Skills" className="skills">

            <h1>Skills</h1>

            <div className="skill_cards">

                {/* Frontend */}

                <div className="skill_card">

                    <h2>Frontend</h2>

                    <div className="skill">
                        <div className="skill_info">
                            <span>React</span>
                            <span>85%</span>
                        </div>

                        <div className="skill_bar">
                            <div className="skill_progress react"></div>
                        </div>
                    </div>

                    <div className="skill">
                        <div className="skill_info">
                            <span>CSS</span>
                            <span>90%</span>
                        </div>

                        <div className="skill_bar">
                            <div className="skill_progress css"></div>
                        </div>
                    </div>
                    <div className="skill">
                        <div className="skill_info">
                            <span>HTML</span>
                            <span>90%</span>
                        </div>

                        <div className="skill_bar">
                            <div className="skill_progress css"></div>
                        </div>
                    </div>

                </div>

                {/* Backend */}

                <div className="skill_card">

                    <h2>Backend</h2>

                    <div className="skill">
                        <div className="skill_info">
                            <span>Django</span>
                            <span>90%</span>
                        </div>

                        <div className="skill_bar">
                            <div className="skill_progress django"></div>
                        </div>
                    </div>

                    <div className="skill">
                        <div className="skill_info">
                            <span>Node.js</span>
                            <span>75%</span>
                        </div>

                        <div className="skill_bar">
                            <div className="skill_progress node"></div>
                        </div>
                    </div>
                    <div className="skill">
                        <div className="skill_info">
                            <span>Express.js</span>
                            <span>75%</span>
                        </div>

                        <div className="skill_bar">
                            <div className="skill_progress node"></div>
                        </div>
                    </div>
                    <div className="skill">
                        <div className="skill_info">
                            <span>REST APIs</span>
                            <span>75%</span>
                        </div>

                        <div className="skill_bar">
                            <div className="skill_progress node"></div>
                        </div>
                    </div>

                </div>

                {/* AI/ML */}

                <div className="skill_card">

                    <h2>AI/ML</h2>

                    <div className="skill">
                        <div className="skill_info">
                            <span>Scikit-learn</span>
                            <span>90%</span>
                        </div>

                        <div className="skill_bar">
                            <div className="skill_progress ml"></div>
                        </div>
                    </div>

                    <div className="skill">
                        <div className="skill_info">
                            <span>TensorFlow</span>
                            <span>80%</span>
                        </div>

                        <div className="skill_bar">
                            <div className="skill_progress dl"></div>
                        </div>
                    </div>
                    <div className="skill">
                        <div className="skill_info">
                            <span>Neural Networks</span>
                            <span>80%</span>
                        </div>

                        <div className="skill_bar">
                            <div className="skill_progress dl"></div>
                        </div>
                    </div>
                    <div className="skill">
                        <div className="skill_info">
                            <span>RAG Systems</span>
                            <span>80%</span>
                        </div>

                        <div className="skill_bar">
                            <div className="skill_progress dl"></div>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    )
}
export default Skills;
