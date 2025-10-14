import {CONTACT} from "../constants"
import { FaFigma, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa"
import {motion} from "framer-motion"

const Contact = () => {
  return (
    <div className="border-t border-stone-900 pb-20">
        <motion.h2 
        whileInView={{opacity:1, y:0}}
        initial={{opacity:0, y: -100}}
        transition={{duration: 0.5}}
        className="my-10 text-center text-4xl">Get in Touch</motion.h2>
        <div className="text-center tracking-tighter">
            <motion.p 
            whileInView={{opacity:1, x:0}}
            initial={{opacity:0, x: -100}}
            transition={{duration: 1}}
            className="my-4">
                {CONTACT.address}
            </motion.p>
            <motion.p 
            whileInView={{opacity:1, x:0}}
            initial={{opacity:0, x: -100}}
            transition={{duration: 1}}
            className="my-4">
                {CONTACT.phoneNo}
            </motion.p>
            <motion.p
            whileInView={{opacity:1, x:0}}
            initial={{opacity:0, x: -100}}
            transition={{duration: 1}}
            className="my-4">
                {CONTACT.email}
            </motion.p>
            <motion.div 
            whileInView={{opacity:1, x:0}}
            initial={{opacity:0, x: -100}}
            transition={{duration: 1.5}}
            className="m-8 flex items-center justify-center gap-4 text-2xl">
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
             </motion.div>
        </div>
    </div>
  )
}

export default Contact