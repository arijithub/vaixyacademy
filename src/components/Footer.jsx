import { Brand } from './Header.jsx'
import Icon from './Icon.jsx'

const currentYear = new Date().getFullYear()

const linkGroups = [
  {
    title: 'Explore',
    links: [
      ['Courses', '#courses'],
      ['Bootcamps', '#bootcamps'],
      ['Live Classes', '#bootcamps'],
      ['Learning Resources', '#courses'],
    ],
  },
  {
    title: 'VAIXY Academy',
    links: [
      ['Why VAIXY', '#why-vaixy'],
      ['Our Learning Journey', '#why-vaixy'],
      ['Student Stories', '#stories'],
      ['Student Login', '#student-portal'],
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
            <p>Learn new skills, practise with purpose, and create what comes next.</p>
            <a className="footer-contact-link" href="#contact">Contact VAIXY Academy <Icon name="arrowUpRight" size={15} /></a>
          </div>
          {linkGroups.map((group) => (
            <div className="footer-link-col" key={group.title}>
              <h3>{group.title}</h3>
              {group.links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
            </div>
          ))}
          <div className="footer-contact-col">
            <h3>Learning on the go</h3>
            <p>Keep your courses, progress, and upcoming sessions close at hand.</p>
            <button className="button button-primary footer-portal-button" type="button" onClick={onInstall}>
              <Icon name="download" size={14} /> Install App
            </button>
            {installMessage && <span className="footer-app-note" role="status">{installMessage}</span>}
            {!installMessage && <span className="footer-app-note"><Icon name="shield" size={14} /> Mobile-friendly learning</span>}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {currentYear} VAIXY Academy. Learn · Practise · Grow.</span>
          <div><a href="#contact">Privacy &amp; policies</a><a href="#contact">Terms &amp; support</a><a className="back-top" href="#home">Back to top ↑</a></div>
        </div>
      </div>
    </footer>
  )
}
