const Projects = () => {
    const projects = [
        {
            id: 1,
            title: 'Distributed Task Queue System',
            description: 'Built a scalable task queue system with worker pools, priority scheduling, and fault tolerance. Handles 10k+ jobs/minute with Redis and Node.js.',
            technologies: ['Node.js', 'Redis', 'PostgreSQL', 'Docker'],
            github: 'https://github.com'
        },
        {
            id: 2,
            title: 'Real-Time Analytics Dashboard',
            description: 'Developed a high-performance analytics platform with real-time data streaming, WebSocket connections, and efficient data aggregation.',
            technologies: ['React', 'TypeScript', 'WebSocket', 'MongoDB'],
            github: 'https://github.com'
        },
        {
            id: 3,
            title: 'API Gateway & Microservices',
            description: 'Designed and implemented a microservices architecture with API gateway, service discovery, and distributed tracing for monitoring.',
            technologies: ['Node.js', 'Docker', 'Kubernetes', 'AWS'],
            github: 'https://github.com'
        }
    ];

    return (
        <section className="projects">
            <div className="container">
                <h2 className="section-title"><span className="comment">//</span> projects()</h2>
                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.id} className="project-card">
                            <div className="project-header">
                                <span className="project-number">0{project.id}</span>
                                <h3>{project.title}</h3>
                            </div>
                            <p>{project.description}</p>
                            <div className="tech-stack">
                                <span className="tech-label">stack:</span>
                                {project.technologies.map((tech, index) => (
                                    <span key={index} className="tech-tag">{tech}</span>
                                ))}
                            </div>
                            <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                                <span className="bracket">&lt;</span>view_code<span className="bracket">/&gt;</span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
