import './Skills.css';

const content = [
    "HTML", "CSS", "REACT", "TypeScript", "JavaScript",
    "PostgreSQL", "Python", "Data Visualization", "GIT"
];

const Skills = () => {
    return (
        <section id="skills" className="skills-section">
            <div className="section-header">
                <p className="section-subtitle">Core</p>
                <h2 className="section-title">Competencies</h2>
            </div>

            <div className="skills-container">
                {content.map((skill) => (
                    <div key={skill} className="skill-item">
                        <div className="skill-icon-wrapper">
                            <svg className="skill-check-icon" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <span className="skill-name">{skill}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}
export default Skills;
