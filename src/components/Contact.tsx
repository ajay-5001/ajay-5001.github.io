import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaMapMarkerAlt, FaGlobe } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // PLACEHOLDER: Replace these with actual EmailJS credentials
    const serviceId = 'YOUR_SERVICE_ID';
    const templateId = 'YOUR_TEMPLATE_ID';
    const publicKey = 'YOUR_PUBLIC_KEY';

    if (serviceId === 'YOUR_SERVICE_ID' && formRef.current) {
      // Simulate submission for placeholder
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus('success');
        formRef.current?.reset();
      }, 1500);
      return;
    }

    if (formRef.current) {
      emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
        .then(() => {
          setIsSubmitting(false);
          setSubmitStatus('success');
          formRef.current?.reset();
        })
        .catch((error: unknown) => {
          console.error('EmailJS Error:', error);
          setIsSubmitting(false);
          setSubmitStatus('error');
        });
    }
  };

  return (
    <div className="flex flex-col gap-12" id="contact">
      <div className="text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get in <span className="text-gradient">Touch</span></h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="flex flex-col gap-8">
          <p className="text-lg text-text-muted leading-relaxed">
            I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex flex-col gap-6">
            <motion.div whileHover={{ x: 5 }} className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <FaEnvelope size={20} />
              </div>
              <div>
                <p className="text-sm text-text-muted">Email</p>
                <a href="mailto:ajay@example.com" className="text-white font-medium hover:text-primary transition-colors">ajay@example.com</a>
              </div>
            </motion.div>

            <motion.div whileHover={{ x: 5 }} className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                <FaMapMarkerAlt size={20} />
              </div>
              <div>
                <p className="text-sm text-text-muted">Location</p>
                <p className="text-white font-medium">India</p>
              </div>
            </motion.div>

            <motion.div whileHover={{ x: 5 }} className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                <FaGlobe size={20} />
              </div>
              <div>
                <p className="text-sm text-text-muted">Portfolio</p>
                <a href="#" className="text-white font-medium hover:text-secondary transition-colors">ajay-portfolio.com</a>
              </div>
            </motion.div>
          </div>

          {/* Socials */}
          <div className="mt-4 pt-8 border-t border-white/10">
            <p className="text-sm font-medium text-white mb-4">Connect with me</p>
            <div className="flex items-center gap-4">
              {[
                { icon: <FaGithub />, link: "https://github.com/ajay", color: "hover:bg-gray-800" },
                { icon: <FaLinkedin />, link: "https://linkedin.com/in/ajay", color: "hover:bg-blue-600" },
                { icon: <FaTwitter />, link: "#", color: "hover:bg-blue-400" }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-10 h-10 rounded-full glass flex items-center justify-center text-white transition-all ${social.color} hover:scale-110`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <motion.div
          whileHover={{ boxShadow: "0 10px 40px -10px rgba(99,102,241,0.2)" }}
          className="glass-card p-8 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
          
          <h3 className="text-2xl font-bold text-white mb-6">Send Me a Message</h3>
          
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-medium text-text-muted">Name</label>
              <input
                type="text"
                id="name"
                name="user_name"
                required
                placeholder="John Doe"
                className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium text-text-muted">Email</label>
              <input
                type="email"
                id="email"
                name="user_email"
                required
                placeholder="john@example.com"
                className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label htmlFor="subject" className="text-sm font-medium text-text-muted">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                placeholder="Project Inquiry"
                className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-sm font-medium text-text-muted">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Hello, I would like to talk about..."
                className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none"
              ></textarea>
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-70"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Send Message <FaPaperPlane className="text-sm" />
                </>
              )}
            </button>

            {submitStatus === 'success' && (
              <p className="text-green-400 text-sm text-center mt-2">Message sent successfully!</p>
            )}
            {submitStatus === 'error' && (
              <p className="text-red-400 text-sm text-center mt-2">Failed to send message. Please try again.</p>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
