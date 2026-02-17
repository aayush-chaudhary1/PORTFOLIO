import SocialIcons from './SocialIcons';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-content animate-fade-in-up">
               
                <p className="hero-greeting">
                    Hello, I'm
                </p>

               
                <h1 className="hero-name">
                    Aayush Chaudhary
                </h1>

                
                <h2 className="hero-role">
                    Student
                </h2>

               
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <SocialIcons />
                </div>
            </div>

            
            <div className="hero-glow"></div>
        </section>
    );
};

export default Hero;
