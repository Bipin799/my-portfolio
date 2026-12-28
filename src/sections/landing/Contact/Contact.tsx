import React, { useState } from 'react';

// third-party
import { Github, Linkedin, Twitter } from '@/components/icons/social-icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const contactInfo = [
  {
    icon: <Mail className="w-5 h-5" />,
    title: 'Email',
    value: 'bipin79it@gmail.com',
    link: 'mailto:bipin79it@gmail.com',
  },
  {
    icon: <Phone className="w-5 h-5" />,
    title: 'Phone',
    value: '+91 8238699119',
    link: 'tel:+918238699119',
  },
  { icon: <MapPin className="w-5 h-5" />, title: 'Location', value: 'Gujarat, India' },
];

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:bipin79it@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card rounded-3xl p-6 sm:p-10 md:p-14"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            <span className="gradient-brand">Get In Touch</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Interested in a frontend opportunity or want to discuss a project? Send me a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold font-heading mb-6">Contact Information</h3>
              <div className="space-y-4 mb-8">
                {contactInfo.map((info) => {
                  const content = (
                    <>
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-500 text-white flex items-center justify-center shrink-0">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {info.title}
                        </p>
                        <p className="text-sm sm:text-base font-bold text-foreground">
                          {info.value}
                        </p>
                      </div>
                    </>
                  );
                  return info.link ? (
                    <a
                      key={info.title}
                      href={info.link}
                      className="flex items-center gap-4 p-4 rounded-2xl glass-card glass-card-hover border border-border/70"
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={info.title}
                      className="flex items-center gap-4 p-4 rounded-2xl glass-card border border-border/70"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Connect Across Channels
              </p>
              <div className="flex items-center gap-3">
                {[
                  {
                    icon: <Github className="w-5 h-5" />,
                    link: 'https://github.com/Bipin799/',
                    label: 'GitHub',
                  },
                  {
                    icon: <Linkedin className="w-5 h-5" />,
                    link: 'https://www.linkedin.com/in/bipin-prajapati-79au',
                    label: 'LinkedIn',
                  },
                  {
                    icon: <Twitter className="w-5 h-5" />,
                    link: 'https://x.com/BipinPra710',
                    label: 'Twitter',
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-3 rounded-xl border border-border/70 bg-background/50 hover:bg-primary hover:text-white transition-colors"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-border/70">
              <h3 className="text-2xl font-bold font-heading mb-2">Send Me a Message</h3>
              <p className="text-sm text-muted-foreground mb-6">
                This form opens your default email app with the message filled in. You can review it
                before sending.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                    >
                      Your Name
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                    >
                      Your Email
                    </label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                  >
                    Subject
                  </label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Job opportunity / Project inquiry"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                  >
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Write your message..."
                    required
                  />
                </div>
                <Button
                  type="submit"
                  variant="gradient"
                  size="lg"
                  className="w-full sm:w-auto px-8 gap-2 font-heading font-bold rounded-xl"
                >
                  <Send className="w-5 h-5" /> Open Email App
                </Button>
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
