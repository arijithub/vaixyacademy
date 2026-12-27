import { Brand } from './Header.jsx'
import Icon from './Icon.jsx'

const linkGroups = [
  {
    title: 'Quick Links',
    links: [
      ['Home', '#home'],
      ['Courses', '#courses'],
      ['Bootcamps', '#bootcamps'],
      ['Live Classes', '#bootcamps'],
      ['About Us', '#why-vaixy'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['Blog', '#resources'],
      ['FAQs', '#faq'],
      ['Help Center', '#contact'],
      ['Student Support', '#contact'],
      ['Terms & Conditions', '#contact'],
    ],
  },
]

export default function Footer({ onInstall, installMessage }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="page-width">
        <div className="footer-main">
          <div className="footer-brand-col">
            <Brand />
            <div className="footer-socials" aria-label="Social media">
              <a href="#contact" aria-label="YouTube"><Icon name="youtube" size={16} /></a>
              <a href="#contact" aria-label="LinkedIn"><Icon name="linkedin" size={16} /></a>
              <a href="#contact" aria-label="Facebook"><Icon name="facebook" size={16} /></a>
              <a href="#contact" aria-label="Twitter"><Icon name="twitter" size={16} /></a>
              <a href="#contact" aria-label="Telegram"><Icon name="telegram" size={16} /></a>
            </div>
          </div>
          {linkGroups.map((group) => (
            <div className="footer-link-col" key={group.title}>
              <h3>{group.title}</h3>
              {group.links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
            </div>
          ))}
          <div className="footer-contact-col">
            <h3>Contact Us</h3>
            <a href="tel:+919876543210"><Icon name="phone" size={14} /> +91 98765 43210</a>
            <a href="mailto:hello@vaixyacademy.com"><Icon name="mail" size={14} /> hello@vaixyacademy.com</a>
            <span><Icon name="pin" size={14} /> Kolkata, India</span>
          </div>
          <div className="footer-app-col">
            <h3>Download Our App</h3>
            <button className="button button-primary footer-portal-button" type="button" onClick={onInstall}>
              <Icon name="download" size={14} /> Install App
            </button>
            {installMessage && <span className="footer-app-note" role="status">{installMessage}</span>}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 VAIXY Academy. All Rights Reserved.</span>
          <div><a href="#contact">Privacy Policy</a><a href="#contact">Refund Policy</a><a href="#contact">Terms of Service</a></div>
        </div>
      </div>
    </footer>
  )
}
