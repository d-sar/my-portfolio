

const About = () => {
    const skills = [
        'JavaScript', 'TypeScript', 'Python', 'Java',
        'React', 'Node.js', 'Express', 'Next.js',
        'PostgreSQL', 'MongoDB', 'Redis', 'Docker',
        'Git', 'AWS', 'CI/CD', 'System Design'
    ];

    return (
        <section className="about">
            <div className="container">
                <h2 className="section-title"><span className="comment">//</span> about()</h2>
                <div className="about-content">
                    <div className="about-text">
                        <p className="code-comment">/* Engineering Philosophy */</p>
                        <p>
                            I'm a Software Engineer passionate about building robust, scalable systems.
                            My approach combines clean code principles, algorithmic thinking, and pragmatic
                            problem-solving to deliver high-quality software.
                        </p>
                        <p>
                            I focus on writing maintainable code, optimizing performance, and creating
                            solutions that scale. Constantly learning and staying updated with modern
                            development practices and architectural patterns.
                        </p>
                    </div>
                    <div className="skills">
                        <h3><span className="keyword">const</span> skills = [</h3>
                        <div className="skills-grid">
                            {skills.map((skill, index) => (
                                <div key={index} className="skill-item">
                                    <span className="string">"{skill}"</span>
                                </div>
                            ))}
                        </div>
                        <div className="closing-bracket">];</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
