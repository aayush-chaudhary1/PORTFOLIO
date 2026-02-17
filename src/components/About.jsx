import profileImg from '../assets/profile.jpeg';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="section-header">
                <p className="section-subtitle">Get To Know More</p>
                <h2 className="section-title">About Me</h2>
            </div>

            <div className="about-content">
                <div className="about-image-container">
                    
                    <div className="about-image-wrapper">
                        <img src={profileImg} alt="Profile" className="about-image" />
                    </div>
                </div>

                <div className="about-text">
                    <p>
                        I'm a Bachelor of Computer Science (AI) student with a strong passion for creativity and intelligent systems. I enjoy blending logical problem-solving with creative design to build applications that are both visually engaging and powered by modern AI technologies.
                    </p>
                    <p>
                        I'm a curious and creative learner who is always exploring new tools, ideas, and opportunities to grow.
                    </p>
                </div>
            </div>
        </section>
    )
}
export default About;
