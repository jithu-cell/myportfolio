import './Features.css';

const features = [
  {
    title: 'SCALABLE INFRASTRUCTURE',
    desc: 'Designing and implementing robust cloud architectures that scale dynamically with your user base and data requirements, ensuring high availability and zero downtime.',
    number: '01'
  },
  {
    title: 'AUTOMATED DEPLOYMENTS',
    desc: 'Streamlining CI/CD pipelines to deliver code faster, safer, and with complete visibility. From commit to production in minutes.',
    number: '02'
  },
  {
    title: 'SECURITY COMPLIANCE',
    desc: 'Hardening infrastructure with industry best practices, continuous monitoring, and automated threat responses to keep your data secure.',
    number: '03'
  },
  {
    title: 'PERFORMANCE OPTIMIZATION',
    desc: 'Fine-tuning resources and resolving bottlenecks to ensure lightning-fast response times and optimal resource utilization.',
    number: '04'
  },
  {
    title: 'ERP/CRM SUPPORT & TROUBLESHOOTING',
    desc: 'Resolving functional and integration issues across ERP/CRM applications, documenting bugs, coordinating with developers, and validating fixes before deployment.',
    number: '05'
  },
  {
    title: 'BUSINESS ANALYSIS & PRODUCT IMPROVEMENT',
    desc: 'Analyzing customer requirements, feedback, and recurring issues to recommend workflow enhancements and turn business needs into practical product solutions.',
    number: '06'
  }
];

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="section-container">
        <h2 className="section-title reveal-section">
          KEY<br />CAPABILITIES<span className="accent-dot">.</span>
        </h2>
        
        <div className="features-stack">
          {features.map((feature, i) => (
            <div 
              key={i} 
              className="feature-card-wrapper" 
              style={{ top: `calc(8rem + ${i * 1.5}rem)`, ['--stack-i' as string]: i }}
            >
              <div className="feature-card group">
                <div className="feature-header">
                  <span className="feature-number">{feature.number}</span>
                  <h3 className="feature-title">{feature.title}</h3>
                </div>
                <div className="feature-content">
                  <p className="feature-desc">{feature.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
