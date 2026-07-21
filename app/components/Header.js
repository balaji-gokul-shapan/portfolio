import TransitionLink from "./TransitionLink";
import HandDrawnCircle from "../utilities/HandDrawnCircle";

export default function Header() {
  const CV_FILE_URL = "/Balaji_MK_Resume.docx";
  return (
    <header className="glass-dark sticky container-responsive-xl z-dropdown my-2 rounded-2xl top-4">
      <nav className="w-full flex justify-between items-center py-6 mx-4">
        <TransitionLink href="/" className="!text-lg font-normal text-primary">
          <HandDrawnCircle>Balaji.MK</HandDrawnCircle>
        </TransitionLink>
        <ul className="flex flex-row items-center !m-4 gap-4 md:gap-8">
          <li>
            <a
              href={CV_FILE_URL}
              download="Balaji_MK_Resume.docx"
              aria-label="Download CV"
              className="hover:text-primary transition-colors  text-center underline-none"
            >
              Download CV
            </a>
          </li>
          <li>
            <TransitionLink
              href="/about"
              className="hover:text-primary transition-colors text-center no-underline"
            >
              About Me
            </TransitionLink>
          </li>

          <li>
            <TransitionLink
              href="/contact"
              className="hover:text-primary transition-colors text-center underline-none"
            >
              Contact Me
            </TransitionLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
