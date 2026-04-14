import tiger from "../assets/tiger.png";
import { FiArrowUpRight } from 'react-icons/fi';

const contactLinks = [
    { name: "Instagram", url: "https://www.instagram.com/ptrc_11/" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/gabrielle-patricia-sudewo/" },
    { name: "GitHub", url: "https://github.com/ptrc01" },
    { name: "WhatsApp", url: "https://wa.me/082195004035" },
    { name: "Email", url: "mailto:gabriellepatricia554@gmail.com" },
];

export default function Contact() {
  return (
    <section className="contact" id='contact'>
        <div className="contact-left">
             <div className="headline-wrapper">
                <h2>CONTACT</h2>
                <h3>
                    <span>ME</span>
                    <img src={tiger} alt="Tiger" />
                </h3>
             </div>
        </div>
     
        <div className="contact-right">
            <ul>
                {contactLinks.map((link, index) => (
                    <li key={index}>
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                            <span className="link-text">{link.name}</span>
                            <div className="arrow-box"> 
                                <FiArrowUpRight className="arrow-icon" />
                            </div>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    </section>
  );
}