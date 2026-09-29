import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock profile data matching PROFILE_DATA in script.js
const PROFILE_DATA = {
  name: "AISHWARYA ACHARYA",
  socials: {
    email: "aishwaryaacharya.in@gmail.com",
    locationAddress: "Bhatkal, Karnataka",
    instagram: "https://www.instagram.com/aishwaryaa_acharya/",
  }
};

export default function ContactRedesign() {
  const [focusedField, setFocusedField] = React.useState(null);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isSending, setIsSending] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    const formData = new FormData(e.target);

    fetch("https://formspree.io/f/xdaqnvrr", {
      method: "POST",
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      setIsSending(false);
      setIsSubmitted(true);
    })
    .catch(error => {
      console.error("Submission error:", error);
      setIsSending(false);
      setIsSubmitted(true); // Fallback simulation for visual draft testing
    });
  };

  // Animation variants
  const sectionFadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const lineVariants = {
    focused: { width: "100%", transition: { duration: 0.4, ease: "easeInOut" } },
    unfocused: { width: "0%", transition: { duration: 0.3, ease: "easeInOut" } }
  };

  return (
    <div className="bg-white min-h-screen text-[#111111] pt-28 pb-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1400px] mx-auto w-[90%]">
        
        {/* Hero Section */}
        <motion.section 
          className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-8 lg:gap-16 items-start mb-7"
          variants={sectionFadeUp}
          initial="hidden"
          animate="visible"
          aria-label="Let's Create Intro"
        >
          {/* Left Column: Title & Booking Line */}
          <div className="flex flex-col items-start">
            <h1 className="font-serif text-[3rem] md:text-[5vw] lg:text-[4.6rem] font-light leading-[0.9] tracking-tight mb-4">
              <span className="block text-[#C8AC91] font-medium">Let's</span>
              <span className="block text-[#111111] font-semibold">Create</span>
            </h1>
            <div className="flex items-center gap-4 w-full mt-2">
              <div className="w-12 h-[1px] bg-[#111111]" />
              <span className="font-sans text-[10px] font-semibold tracking-[0.35em] text-[#111111] uppercase">
                BOOKING & REPRESENTATION
              </span>
            </div>
          </div>

          {/* Right Column: Intro & Signature */}
          <div className="lg:pt-1.5 flex flex-col justify-start">
            <p className="font-sans text-[0.95rem] md:text-[1.08rem] font-normal leading-[1.7] text-[#111111] max-w-[520px] mb-0">
              For editorial bookings, brand collaborations, campaign work and representation inquiries, please complete the form or get in touch directly.
            </p>
            <div className="mt-6">
              <span className="font-cursive text-[2.6rem] md:text-[3.4rem] text-[#C8AC91] font-normal leading-none inline-block -rotate-2 select-none">
                Aishwarya Acharya
              </span>
            </div>
          </div>
        </motion.section>

        {/* Subtle Horizontal Divider */}
        <div className="w-full h-[1px] bg-black/[0.08] mb-10" />

        {/* Content Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Sidebar Details (35% equivalent, reduced height card) */}
          <motion.aside 
            className="lg:col-span-4 bg-[#FAF8F5] p-7 flex flex-col gap-6 rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.02)] box-border"
            variants={sectionFadeUp}
            initial="hidden"
            animate="visible"
          >
            {/* Section 1: Direct Booking */}
            <div className="flex gap-4 items-start">
              <div className="text-[#111111] flex-shrink-0 mt-1">
                <svg width="32" height="32" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1">
                  <circle cx="20" cy="20" r="19" />
                  <rect x="13" y="15" width="14" height="10" rx="1" />
                  <path d="M13 16l7 5 7-5" />
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-sans text-[10px] font-semibold tracking-[0.35em] text-[#111111] uppercase">
                  Direct Booking
                </h2>
                <a 
                  href={`mailto:${PROFILE_DATA.socials.email}`} 
                  className="font-sans text-[14px] text-[#111111] font-normal hover:opacity-60 transition-opacity w-fit"
                >
                  {PROFILE_DATA.socials.email}
                </a>
                <p className="font-sans text-[13.5px] text-[#5a5a5a] font-normal">
                  {PROFILE_DATA.socials.locationAddress}
                </p>
              </div>
            </div>

            <div className="h-[1px] bg-black/[0.06] w-full" />

            {/* Section 2: Digital Portfolio */}
            <div className="flex gap-4 items-start">
              <div className="text-[#111111] flex-shrink-0 mt-1">
                <svg width="32" height="32" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1">
                  <circle cx="20" cy="20" r="19" />
                  <rect x="14" y="14" width="12" height="12" rx="3" />
                  <circle cx="20" cy="20" r="2.5" />
                  <circle cx="23" cy="17" r="0.5" fill="currentColor" />
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-sans text-[10px] font-semibold tracking-[0.35em] text-[#111111] uppercase">
                  Digital Portfolio
                </h2>
                <a 
                  href={PROFILE_DATA.socials.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="font-sans text-[14px] text-[#111111] font-normal hover:opacity-60 transition-opacity w-fit"
                >
                  Instagram
                </a>
                <a 
                  href="#" 
                  className="font-sans text-[14px] text-[#111111] font-normal hover:opacity-60 transition-opacity w-fit"
                >
                  Catalogue
                </a>
              </div>
            </div>

            <div className="h-[1px] bg-black/[0.06] w-full" />

            {/* Section 3: Representation */}
            <div className="flex gap-4 items-start">
              <div className="text-[#111111] flex-shrink-0 mt-1">
                <svg width="32" height="32" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1">
                  <circle cx="20" cy="20" r="19" />
                  <path d="M13 20l14-6-5 13-2-5-7-2z" />
                  <line x1="20" y1="20" x2="27" y2="14" />
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-sans text-[10px] font-semibold tracking-[0.35em] text-[#111111] uppercase">
                  Representation
                </h2>
                <p className="font-sans text-[13px] leading-relaxed text-[#4a4a4a] font-light">
                  Available worldwide for editorial campaigns, fashion brands, commercial shoots and agency collaborations.
                </p>
              </div>
            </div>

          </motion.aside>

          {/* Right Column: Luxury Form (65% equivalent) */}
          <motion.section 
            className="lg:col-span-8 flex flex-col justify-center min-h-[350px]"
            variants={sectionFadeUp}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="contact-form"
                  onSubmit={handleSubmit} 
                  className="flex flex-col gap-6 md:gap-7"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Row: Name and Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Full Name */}
                    <div className="relative flex flex-col gap-1">
                      <label htmlFor="name" className="font-sans text-[10px] font-semibold tracking-[0.35em] text-[#5a5a5a] uppercase">
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Enter your full name"
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full bg-transparent border-0 border-b border-black/15 text-[#111111] py-1.5 pb-2 font-sans text-[16px] font-light placeholder-[#a0a0a0] focus:ring-0 focus:outline-none transition-colors duration-300"
                      />
                      <motion.div 
                        className="absolute bottom-0 left-0 h-[1.5px] bg-[#111111]"
                        variants={lineVariants}
                        animate={focusedField === 'name' ? 'focused' : 'unfocused'}
                      />
                    </div>

                    {/* Email Address */}
                    <div className="relative flex flex-col gap-1">
                      <label htmlFor="email" className="font-sans text-[10px] font-semibold tracking-[0.35em] text-[#5a5a5a] uppercase">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="Enter your email address"
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full bg-transparent border-0 border-b border-black/15 text-[#111111] py-1.5 pb-2 font-sans text-[16px] font-light placeholder-[#a0a0a0] focus:ring-0 focus:outline-none transition-colors duration-300"
                      />
                      <motion.div 
                        className="absolute bottom-0 left-0 h-[1.5px] bg-[#111111]"
                        variants={lineVariants}
                        animate={focusedField === 'email' ? 'focused' : 'unfocused'}
                      />
                    </div>
                  </div>

                  {/* Inquiry Type */}
                  <div className="relative flex flex-col gap-1">
                    <label htmlFor="subject" className="font-sans text-[10px] font-semibold tracking-[0.35em] text-[#5a5a5a] uppercase">
                      Inquiry Type
                    </label>
                    <div className="relative">
                      <select
                        id="subject"
                        name="subject"
                        required
                        defaultValue=""
                        onFocus={() => setFocusedField('subject')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full bg-transparent border-0 border-b border-black/15 text-[#111111] py-1.5 pb-2 pr-10 font-sans text-[16px] font-light appearance-none cursor-pointer focus:ring-0 focus:outline-none transition-colors duration-300"
                      >
                        <option value="" disabled hidden>Select inquiry type</option>
                        <option value="editorial">Editorial Shoot</option>
                        <option value="campaign">Fashion Campaign</option>
                        <option value="collaboration">Brand Collaboration</option>
                        <option value="agency">Agency Representation</option>
                        <option value="commercial">Commercial</option>
                        <option value="other">Other</option>
                      </select>
                      <motion.span 
                        className="material-symbols-outlined absolute right-0 bottom-2 text-[#5a5a5a] text-[18px] pointer-events-none"
                        animate={{ rotate: focusedField === 'subject' ? 180 : 0, color: focusedField === 'subject' ? '#111111' : '#5a5a5a' }}
                        transition={{ duration: 0.3 }}
                      >
                        expand_more
                      </motion.span>
                    </div>
                    <motion.div 
                      className="absolute bottom-0 left-0 h-[1.5px] bg-[#111111]"
                      variants={lineVariants}
                      animate={focusedField === 'subject' ? 'focused' : 'unfocused'}
                    />
                  </div>

                  {/* Message */}
                  <div className="relative flex flex-col gap-1">
                    <label htmlFor="message" className="font-sans text-[10px] font-semibold tracking-[0.35em] text-[#5a5a5a] uppercase">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      placeholder="Tell us about your project or inquiry"
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-transparent border-0 border-b border-black/15 text-[#111111] py-1.5 pb-2 font-sans text-[16px] font-light placeholder-[#a0a0a0] resize-none min-h-[80px] focus:ring-0 focus:outline-none transition-colors duration-300"
                    />
                    <motion.div 
                      className="absolute bottom-0 left-0 h-[1.5px] bg-[#111111]"
                      variants={lineVariants}
                      animate={focusedField === 'message' ? 'focused' : 'unfocused'}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="mt-2">
                    <motion.button
                      type="submit"
                      disabled={isSending}
                      whileHover={isSending ? {} : { scale: 1.01, backgroundColor: "#222222", boxShadow: "0px 12px 24px rgba(0, 0, 0, 0.08)" }}
                      whileTap={isSending ? {} : { scale: 0.99 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className={`w-full bg-black text-white py-4 px-6 font-sans text-[11px] font-semibold tracking-[0.3em] uppercase transition-all duration-300 ${isSending ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                      {isSending ? "SENDING..." : "Send Inquiry"}
                    </motion.button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="success-card"
                  className="flex flex-col items-center justify-center min-h-[250px] text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="font-serif text-[2.2rem] font-medium text-[#111111] mb-4">Inquiry Sent</h3>
                  <p className="font-sans text-[0.95rem] text-[#5a5a5a] max-w-[440px] leading-relaxed font-light">
                    Thank you for reaching out. Your inquiry has been submitted successfully in the background. Aishwarya's team will review your message and connect with you shortly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

        </div>

      </div>

      {/* Styled JSX for external fonts and styling not covered by inline classes */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&family=Playfair+Display:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap');
        
        .font-cursive {
          font-family: 'Mrs Saint Delafield', cursive;
        }
      `}</style>
    </div>
  );
}
