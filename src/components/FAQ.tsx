import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './FAQ.css';

const faqs = [
  {
    question: "WHAT IS YOUR TYPICAL TECH STACK?",
    answer: "My core stack revolves around AWS for infrastructure, Kubernetes for orchestration, Terraform for IaC, and robust CI/CD pipelines using Jenkins or GitHub Actions. I heavily utilize Docker and Linux systems for scalable environments."
  },
  {
    question: "HOW DO YOU HANDLE INFRASTRUCTURE SECURITY?",
    answer: "Security is built-in from day one. I implement least-privilege IAM policies, network isolation via VPCs/subnets, encryption at rest and in transit, and continuous vulnerability scanning in CI/CD pipelines."
  },
  {
    question: "CAN YOU MIGRATE EXISTING LEGACY SYSTEMS TO THE CLOUD?",
    answer: "Absolutely. I follow a structured approach starting with assessment, containerization (if applicable), drafting Terraform templates, and executing a phased migration with zero-to-minimal downtime."
  },
  {
    question: "WHAT IS YOUR APPROACH TO PERFORMANCE OPTIMIZATION?",
    answer: "I rely on deep observability and metrics. By implementing Prometheus/Grafana or Datadog, I identify bottlenecks, optimize auto-scaling policies, right-size instances, and refine database queries or caching layers."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section reveal-section" id="faq">
      <div className="section-container">
        <h2 className="section-title reveal-child">
          FREQUENTLY<br />ASKED<span className="accent-dot">.</span>
        </h2>

        <div className="faq-list reveal-child" style={{ transitionDelay: '0.2s' }}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="faq-item">
                <button
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question-text">{faq.question}</span>
                  <span className={`faq-icon ${isOpen ? 'open' : ''}`}>+</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-answer-container"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    >
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
