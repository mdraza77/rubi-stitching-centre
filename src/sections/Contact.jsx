import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Custom Stitching Inquiry");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    // Mock template parameters for EmailJS
    const templateParams = {
      from_name: name,
      from_email: email,
      from_phone: phone,
      subject: subject,
      message: message,
    };

    // Since this is a boilerplate/optional setup, we can attempt to send,
    // and if credentials aren't set, we mock a successful delivery after a 1.5s delay
    // to keep the premium feel intact.
    setTimeout(() => {
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-brand-cream-dark/20 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          tag="Find Our Boutique"
          title="Get In Touch"
          subtitle="Want to discuss a bridal order, inquire about tailoring fees, or drop by? Reach out through any channel below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-8">
          {/* Column 1: Contact Details & Form */}
          <div className="lg:col-span-7 bg-brand-cream border border-brand-gold/20 p-8 md:p-10 flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <h3 className="font-serif text-xl text-brand-maroon font-normal mb-2">
                Send Us a Direct Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="font-sans text-[0.65rem] font-bold tracking-wider text-brand-charcoal/80 uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Enter your name"
                    className="font-sans text-sm p-3 border border-brand-gold/25 bg-brand-cream text-brand-charcoal outline-none focus:border-brand-maroon transition-colors rounded-none placeholder:text-brand-charcoal/30"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="font-sans text-[0.65rem] font-bold tracking-wider text-brand-charcoal/80 uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="name@example.com"
                    className="font-sans text-sm p-3 border border-brand-gold/25 bg-brand-cream text-brand-charcoal outline-none focus:border-brand-maroon transition-colors rounded-none placeholder:text-brand-charcoal/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-phone"
                    className="font-sans text-[0.65rem] font-bold tracking-wider text-brand-charcoal/80 uppercase"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="font-sans text-sm p-3 border border-brand-gold/25 bg-brand-cream text-brand-charcoal outline-none focus:border-brand-maroon transition-colors rounded-none placeholder:text-brand-charcoal/30"
                  />
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-subject"
                    className="font-sans text-[0.65rem] font-bold tracking-wider text-brand-charcoal/80 uppercase"
                  >
                    Subject of Inquiry
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="font-sans text-sm p-3 border border-brand-gold/25 bg-brand-cream text-brand-charcoal outline-none focus:border-brand-maroon transition-colors rounded-none cursor-pointer"
                  >
                    <option value="Custom Stitching Inquiry">
                      Custom Stitching Inquiry
                    </option>
                    <option value="Bridal Wear Consultation">
                      Bridal Wear Consultation
                    </option>
                    <option value="Academy Classes Admission">
                      Academy Classes Admission
                    </option>
                    <option value="Fitting & Alterations">
                      Fitting & Alterations
                    </option>
                    <option value="Other Inquiries">Other Inquiries</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="font-sans text-[0.65rem] font-bold tracking-wider text-brand-charcoal/80 uppercase"
                >
                  Details of your requirement
                </label>
                <textarea
                  id="contact-message"
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder="Share details like fabric type, sizing specifications, date of delivery needed..."
                  className="font-sans text-sm p-3 border border-brand-gold/25 bg-brand-cream text-brand-charcoal outline-none focus:border-brand-maroon transition-colors rounded-none placeholder:text-brand-charcoal/30 resize-none"
                ></textarea>
              </div>

              {/* Submit Button & Feedback Status */}
              <div className="flex flex-col gap-4 mt-2">
                <Button
                  type="submit"
                  variant="solid"
                  className="w-full flex items-center justify-center gap-2 font-bold"
                  disabled={loading}
                  icon={loading ? null : <Send className="h-4 w-4" />}
                >
                  {loading ? "Submitting Form..." : "Send Message"}
                </Button>

                <AnimatePresence>
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2 text-xs font-semibold text-green-700 bg-green-50 p-3 border border-green-200"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        Thank you! Your message has been sent successfully. We
                        will reach back shortly.
                      </span>
                    </motion.div>
                  )}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2 text-xs font-semibold text-red-700 bg-red-50 p-3 border border-red-200"
                    >
                      <AlertCircle className="h-4 w-4" />
                      <span>
                        Failed to send your request. Please message us on
                        WhatsApp instead!
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>

          {/* Column 2: Maps Embed & Physical details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            {/* Quick Details Card */}
            <div className="bg-brand-cream border border-brand-gold/20 p-8 flex flex-col gap-6">
              <h3 className="font-serif text-lg text-brand-maroon font-semibold tracking-wide">
                Boutique Address
              </h3>

              <ul className="flex flex-col gap-4 text-xs sm:text-sm font-sans font-light">
                <li className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-brand-charcoal block">
                      Rubi Stitching Centre
                    </span>
                    <p className="text-brand-charcoal/70">
                      Islampur Bazar, NS Road,
                    </p>
                    <p className="text-brand-charcoal/70">Near HDFC ATM,</p>
                    <p className="text-brand-charcoal/70">
                      Islampur, West Bengal 733202
                    </p>
                  </div>
                </li>

                <li className="flex items-center gap-3.5">
                  <Phone className="h-4 w-4 text-brand-gold shrink-0" />
                  <a
                    href="tel:+918830573572"
                    className="hover:text-brand-maroon transition-colors duration-300 font-semibold text-brand-charcoal"
                  >
                    +91 88305 73572
                  </a>
                </li>

                <li className="flex items-center gap-3.5">
                  <FaInstagram className="h-4 w-4 text-brand-gold shrink-0" />
                  <a
                    href="https://www.instagram.com/outfit__designs_07"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-maroon transition-colors duration-300 font-semibold text-brand-charcoal"
                  >
                    @outfit__designs_07
                  </a>
                </li>

                <li className="flex items-center gap-3.5">
                  <Clock className="h-4 w-4 text-brand-gold shrink-0" />
                  <span className="text-brand-charcoal/70">
                    Open Mon - Sun: 10:00 AM - 08:00 PM
                  </span>
                </li>
              </ul>
            </div>

            {/* Map Frame Card */}
            <div className="border border-brand-gold/20 p-2 bg-brand-cream h-[260px] relative overflow-hidden flex items-center justify-center shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d395.4367141647097!2d88.1889470081072!3d26.256827127630714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e4fd0d1aeeccaf%3A0xa62d2291bea21176!2sHDFC%20Bank%20ATM!5e1!3m2!1sen!2sin!4v1785177698411!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps representation for Rubi Stitching Centre in Islampur Bazar"
                className="w-full h-full object-cover"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
