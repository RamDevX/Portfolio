import './projects.css';
function Projects() {
    return (
        <div id="projects" className="projects">
            <h1>Projects</h1>
            <div className="cards">
                <div className="p1">
                    <h3>RPulse – AI Assistant for Fitness & Healthcare Insights</h3>
                    <p>Developed a domain-specific AI assistant for Fitness, Nutrition, Exercise Psychology and Healthcare with a full-stack setup including Django, React, LangChain and ChromaDB. Provides accurate, context-aware answers from curated documents through a Retrieval-Augmented Generation (RAG) pipeline.</p>
                </div>
                <div className="p2">
                    <h3>Generation of Test cases for FRD using Llama3.2</h3>
                    <p>Developed a full-stack application integrating React and Django that automates test case generation from Functional Requirement Documents (FRDs). The system extracts content from PDF files and leverages Llama 3.2 Vision via Ollama to intelligently analyze requirements and produce structured, comprehensive test cases significantly reducing manual QA effort.</p>
                </div>
                <div className="p3">
                    <h3>Handwritten Digit Recognition Web App</h3>
                    <p>Built a full-stack web app for handwritten digit recognition (0–9) using a CNN trained on MNIST, with a Django REST API backend and React frontend. Implemented image preprocessing for improved accuracy and real-time predictions with confidence scores, featuring a user-friendly and intuitive UI.</p>
                </div>
            </div>
        </div>
    )
}
export default Projects;