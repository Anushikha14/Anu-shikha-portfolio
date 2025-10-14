import { FaFigma, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa"
import logo from "../assets/anushikha_logo.webp"

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-6">
      <div className="flex flex-shrink-0 items-center">
        <a href="/" aria-label="Home">
          <img src={logo} className="mx-2" width={120} height={80}
          alt="logo"/>
        </a>
      </div>
      <div className="m-8 flex items-center justify-center gap-4 text-2xl">
          <a href="https://www.linkedin.com/in/anushikha-singh-43198026a/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn">
            <FaLinkedin/>
          </a>
          <a href="https://github.com/Anushikha14"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Github">
            <FaGithub/>
          </a>
          <a href="https://www.instagram.com/anushikha118/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram">
            <FaInstagram/>
          </a>
          <a href="https://www.figma.com/community/file/1537480927934202280/my-portfolio"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Figma">
            <FaFigma/>
          </a>
        </div>
    </nav>
  )
}

export default Navbar