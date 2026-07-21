'use client';
import { motion } from "framer-motion";
import FancyButton from "../utilities/icons/FancyButton";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };
  return (
    <footer className="bg-[#eceef3] border-t border-border mt-auto container-responsive-xl w-full rounded-lg px-4 py-8">
      <div className="max-w-full mx-auto m-4">
        <div className="flex flex-col items-center gap-8 mb-8 !p-6 lg!:p-10 lg:!p-12">
          {/* Brand Section */}
          <div className="flex flex-col gap-2 items-center text-center m-4">
            <motion.h3
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-xl font-semibold text-[var(--color-blue)]"
            >
              Let's Build Something Great.!
            </motion.h3>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-foreground-secondary max-w-6xl text-[1rem] mx-auto text-[var(--color-blue)]"
            >
              I'm passionate about creating fast, accessible, and user-focused
              web experiences. Whether you have a project in mind, an
              opportunity to discuss, or simply want to connect, I'd love to
              hear from you.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <FancyButton href="mailto:balajigokul.shapan@gmail.com">
                Say Hello 👋
              </FancyButton>
            </motion.div>
          </div>
          {/* <div className="flex flex-col items-center text-center gap-3">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-[#0ac5b2] via-[#52a9ff] to-[#19a1b8] bg-clip-text text-transparent">
              Open to New Opportunities
            </h3>

            <p className="text-[var(--color-blue)] text-[1px]">
              Designing and developing modern web applications with performance
              and user experience in mind.{" "}
            </p>

            <a
              href="mailto:balajigokul.shapan@gmail.com"
              className="codepen-button relative inline-block overflow-hidden rounded-md p-[3px] font-semibold text-white no-underline isolate"
            >
              <span className="relative block rounded-[3px] bg-black px-6 py-3 text-lg">
                Say Hello 👋
              </span>
            </a>
            <GradientBorderButton href="mailto:balajigokul.shapan@gmail.com">
              Say Hello 👋
            </GradientBorderButton>
            <FancyButton href="mailto:balajigokul.shapan@gmail.com">
              Say Hello 👋
            </FancyButton>
            
          </div> */}
          {/* Quick Links */}
          {/* <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#home"
                  className="text-foreground-secondary hover:text-primary transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-foreground-secondary hover:text-primary transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-foreground-secondary hover:text-primary transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-foreground-secondary hover:text-primary transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div> */}

          {/* Social Links */}
          {/* <div>
            <h4 className="text-lg font-semibold mb-4">Follow</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-foreground-secondary hover:text-primary transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-foreground-secondary hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-foreground-secondary hover:text-primary transition-colors"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div> */}
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="pt-8 text-center text-[var(--color-foreground-secondary)]"
        >
          <p className="text-sm">
            &copy; {currentYear} Balaji MK. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
