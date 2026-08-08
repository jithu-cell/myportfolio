import MarqueeComponent from 'react-fast-marquee';
import './Testimonials.css';

const Marquee = (MarqueeComponent as any).default || MarqueeComponent;

const testimonials = [
  {
    quote: "Jithu completely transformed our infrastructure. Deployments that used to take days now happen in minutes.",
    author: "ALEX CHEN",
    role: "CTO, TECHNOVA"
  },
  {
    quote: "The sheer performance optimization and cost reduction achieved was phenomenal. Highly recommended.",
    author: "SARAH JENKINS",
    role: "VP ENGINEERING, CLOUDFLOW"
  },
  {
    quote: "A true master of the cloud. The security compliance and automated pipelines were flawlessly executed.",
    author: "MARCUS WEBB",
    role: "LEAD ARCHITECT, DATASYNCH"
  },
  {
    quote: "Kinetic energy meets absolute precision. Jithu doesn't just build systems, he engineers velocity.",
    author: "ELENA ROSTOVA",
    role: "FOUNDER, NEXTGEN OPS"
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section reveal-section" id="testimonials">
      <div className="section-container">
        <h2 className="section-title reveal-child">
          CLIENT<br />FEEDBACK<span className="accent-dot">.</span>
        </h2>
      </div>

      <div className="testimonials-marquee-band reveal-child" style={{ transitionDelay: '0.2s' }}>
        <Marquee speed={40} gradient={false} autoFill={true}>
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <p className="testimonial-quote">"{t.quote}"</p>
              <div className="testimonial-author">
                <span className="author-name">{t.author}</span>
                <span className="author-role">{t.role}</span>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Testimonials;
