const Contact = () => {
    const contacts = [
        {
            label: 'email',
            value: 'your.email@example.com',
            link: 'mailto:your.email@example.com'
        },
        {
            label: 'github',
            value: 'github.com/yourusername',
            link: 'https://github.com/yourusername'
        },
        {
            label: 'linkedin',
            value: 'linkedin.com/in/yourprofile',
            link: 'https://linkedin.com/in/yourprofile'
        }
    ];

    return (
        <section className="contact">
            <div className="container">
                <h2 className="section-title"><span className="comment">//</span> contact()</h2>
                <div className="contact-content">
                    <div className="contact-intro">
                        <p className="code-block">
                            <span className="keyword">if</span> (you.have === <span className="string">"opportunity"</span> || you.want === <span className="string">"collaborate"</span>) {'{'}
                            <br />
                            <span className="indent">contact.me();</span>
                            <br />
                            {'}'}
                        </p>
                        <p className="contact-message">
                            I'm always interested in discussing new projects, engineering challenges,
                            or opportunities to create impactful software.
                        </p>
                    </div>
                    <div className="contact-links">
                        {contacts.map((contact, index) => (
                            <div key={index} className="contact-item">
                                <span className="contact-label">{contact.label}:</span>
                                <a href={contact.link} target="_blank" rel="noopener noreferrer" className="contact-link">
                                    {contact.value}
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
