import projectImg from '../assets/project.png';
import './Projects.css';

const projects = [
    {
        title: "BOTCRAFTAI",
        image: projectImg,
        description: "BotCraftAI is a full-stack AI web application that enables users to create, train, and deploy intelligent chatbots using their own documents. Users can upload files to build a knowledge base powered by Retrieval-Augmented Generation (RAG), customize the chatbot's appearance and behavior, and embed the bot into any website via iframe or JavaScript widget. The platform features a React + TypeScript frontend, a NodeJS/Express backend with PostgreSQL, and a Python FastAPI RAG service, demonstrating real-world SaaS architecture and AI integration.",
        github: "https://github.com",
        demo: "https://demo.com"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="projects-section">
            <div className="section-header">
                <p className="section-subtitle">Explore My Recent</p>
                <h2 className="section-title">Projects</h2>
            </div>

            <div className="projects-container">
                {projects.map((project, index) => (
                    <div key={index} className="project-card">
                        <div className="project-image-wrapper">
                            <img src={project.image} alt={project.title} className="project-image" />
                        </div>

                        <div className="project-content">
                            <div className="project-header">
                                <h3 className="project-title">{project.title}</h3>
                                <div className="project-divider"></div>
                            </div>

                            <p className="project-description">
                                {project.description}
                            </p>

                            <div className="project-buttons">
                                <a href="https://github.com/aayush-chaudhary1" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                                    Github
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
export default Projects;
