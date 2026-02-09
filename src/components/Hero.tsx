import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <div className="code-line">
                    <span className="keyword">const</span> <span className="variable">developer</span> = <span className="bracket">{'{}'}</span>
                </div>
                <h1 className="hero-title">
                    <span className="bracket">&gt;</span> Damri Sara<span className="cursor">_</span>
                </h1>
                <p className="hero-subtitle">
                    <span className="keyword">role:</span> <span className="string">"Software Engineer"</span>
                </p>
                <p className="hero-description">
                    Building scalable, efficient, and clean software solutions.
                    Focused on code quality, performance, and engineering excellence.
                </p>
                <div className="hero-buttons">
                    <Link to="/projects" className="btn btn-primary">view_projects()</Link>
                    <Link to="/contact" className="btn btn-secondary">get_in_touch()</Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
