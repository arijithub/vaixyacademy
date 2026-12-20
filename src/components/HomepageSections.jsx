import { useState } from 'react'
import { benefits, courses, faqs, learningSteps } from '../data/homepage.js'
import heroVisual from '../assets/reference/hero-visual.jpg'
import aiCourseImage from '../assets/reference/course-ai.jpg'
import webCourseImage from '../assets/reference/course-web.jpg'
import pythonCourseImage from '../assets/reference/course-python.jpg'
import bootcampVisual from '../assets/reference/bootcamp-visual.jpg'
import dashboardImage from '../assets/reference/lms-dashboard.jpg'
import referralProductsImage from '../assets/reference/referral-products.jpg'
import Icon from './Icon.jsx'

function SectionHeading({ eyebrow, title, text, centered = true }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

const courseImages = {
  ai: aiCourseImage,
  web: webCourseImage,
  python: pythonCourseImage,
}

function CourseArtwork({ type }) {
  return (
    <div className={`course-art course-art-${type}`} aria-hidden="true">
      <img src={courseImages[type]} alt="" loading="lazy" />
    </div>
  )
}

function CourseCard({ course }) {
  return (
    <article className="course-card">
      <CourseArtwork type={course.art} />
      <div className="course-card-body">
        <div className="course-category">{course.category}</div>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="course-card-bottom">
          <span>{course.detail}</span>
          <a href="#bootcamps" aria-label={`View ${course.title} details`}>
            <Icon name="arrowUpRight" size={18} />
          </a>
        </div>
      </div>
    </article>
  )
}

export function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="hero-grid page-width">
        <div className="hero-copy">
          <div className="hero-pill"><span /> Learn skills for what’s next</div>
          <h1>Learn Smarter.<br />Grow <span>Bigger.</span></h1>
          <p className="hero-description">
            Learn from expert mentors, explore in-demand technologies, and build practical skills for your future.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#courses">Explore Courses <Icon name="arrow" size={17} /></a>
            <a className="button button-quiet" href="#bootcamps"><span className="play-icon"><Icon name="play" size={13} /></span> Discover Bootcamps</a>
          </div>
          <div className="hero-proof">
            <span className="proof-icon"><Icon name="check" size={16} /></span>
            <span>Flexible learning <i /> Live classes <i /> Practical projects</span>
          </div>
        </div>
        <div className="hero-art-wrap" aria-label="Preview of the VAIXY Academy learning experience">
          <img className="hero-reference-image" src={heroVisual} alt="A VAIXY Academy student learning online" fetchPriority="high" />
        </div>
      </div>
      <a className="hero-scroll" href="#courses"><span /> Scroll to explore</a>
    </section>
  )
}

export function FeaturedCourses() {
  return (
    <section className="section courses-section" id="courses">
      <div className="page-width">
        <div className="course-showcase">
          <div className="courses-intro">
            <SectionHeading
              eyebrow="OUR COURSES"
              title="Build In-Demand Skills with Expert Guidance"
              text="Explore industry-focused courses designed to help you grow."
              centered={false}
            />
            <a className="button button-outline" href="#bootcamps">View All Courses <Icon name="arrow" size={16} /></a>
          </div>
          <div className="course-grid">
            {courses.map((course) => <CourseCard course={course} key={course.title} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

export function BootcampSection() {
  return (
    <section className="bootcamp-section section-inset" id="bootcamps">
      <div className="bootcamp-inner page-width">
        <div className="bootcamp-copy">
          <span className="eyebrow eyebrow-light">LEARN LIVE. BUILD CONFIDENCE.</span>
          <h2>Join Our Live Bootcamps &amp; Supercharge Your Skills</h2>
          <p>Get hands-on with emerging technologies in focused, expert-led sessions made for curious learners.</p>
          <div className="bootcamp-meta">
            <span><Icon name="live" size={17} /> Live &amp; interactive</span>
            <span><Icon name="practice" size={17} /> Practical learning</span>
          </div>
          <a className="button button-light" href="#contact">Explore upcoming sessions <Icon name="arrow" size={16} /></a>
        </div>
        <div className="bootcamp-art" aria-hidden="true">
          <img src={bootcampVisual} alt="" loading="lazy" />
        </div>
      </div>
      <div className="bootcamp-bottom page-width">
        <span>New sessions are announced regularly.</span>
        <a href="#contact">Get updates <Icon name="arrowUpRight" size={15} /></a>
      </div>
    </section>
  )
}

export function WhyChooseUs() {
  return (
    <section className="section benefits-section" id="why-vaixy">
      <div className="page-width">
        <SectionHeading
          eyebrow="THE VAIXY DIFFERENCE"
          title="Why Choose VAIXY Academy?"
          text="A thoughtful learning experience built to help you keep moving forward."
        />
        <div className="benefit-grid">
          {benefits.map((benefit, index) => (
            <article className="benefit-item" key={benefit.title}>
              <span className={`benefit-icon benefit-icon-${index + 1}`}><Icon name={benefit.icon} size={22} /></span>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function DashboardPreview() {
  return (
    <div className="dashboard-scene" aria-label="Illustrative student portal dashboard preview">
      <img src={dashboardImage} alt="Student portal preview with course progress, lessons and learning dashboard" loading="lazy" />
    </div>
  )
}

export function LMSPreview() {
  return (
    <section className="section lms-section" id="student-portal">
      <div className="page-width lms-grid">
        <DashboardPreview />
        <div className="lms-copy">
          <span className="eyebrow">YOUR LEARNING, IN ONE PLACE</span>
          <h2>A Powerful LMS for a Better Learning Experience</h2>
          <p>Bring your courses, live sessions, examinations and achievements together in a personal student portal.</p>
          <ul className="lms-features">
            <li><Icon name="check" size={16} /> Watch recorded video lessons</li>
            <li><Icon name="check" size={16} /> Join live classes and webinars</li>
            <li><Icon name="check" size={16} /> Track your learning progress</li>
            <li><Icon name="check" size={16} /> Access examinations and certificates</li>
          </ul>
          <a className="button button-primary" href="#courses">Explore the learning experience <Icon name="arrow" size={16} /></a>
          <span className="preview-disclaimer">Student portal preview</span>
        </div>
      </div>
    </section>
  )
}

export function LearningJourney() {
  return (
    <section className="section journey-section" id="learning-journey">
      <div className="page-width">
        <SectionHeading
          eyebrow="YOUR LEARNING JOURNEY"
          title="Designed for the Way You Learn Today"
          text="A simple path from discovering a new skill to putting it into practice."
        />
        <div className="journey-grid">
          {learningSteps.map((step, index) => (
            <article className="journey-step" key={step.number}>
              <div className="journey-step-top"><span>{step.number}</span>{index < learningSteps.length - 1 && <i />}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function RewardProducts() {
  return (
    <div className="reward-products" aria-hidden="true">
      <div className="reward-product reward-backpack"><span className="bag-loop" /><span className="bag-pocket">V</span><i /></div>
      <div className="reward-product reward-bottle"><span className="bottle-cap" /><span className="bottle-mark">V</span></div>
      <div className="reward-product reward-mug"><span className="mug-handle" /><span>V</span></div>
      <div className="reward-product reward-shirt"><span>V</span></div>
      <div className="reward-product reward-tote"><span>VAIXY</span><i /></div>
    </div>
  )
}

export function ReferralRewards() {
  return (
    <section className="referral-section section-inset" id="referrals">
      <div className="page-width referral-grid">
        <div className="referral-copy">
          <span className="eyebrow eyebrow-light">SHARE THE LEARNING</span>
          <h2>Refer 6 Students &amp;<br />Get a Special Gift</h2>
          <p>Invite friends to learn with VAIXY Academy. Six qualifying paid referrals can unlock a branded gift.</p>
          <a className="button button-gold" href="#referral-details">Discover referral rewards <Icon name="arrow" size={16} /></a>
          <span className="referral-note" id="referral-details">Referral eligibility is subject to programme terms.</span>
        </div>
        <div className="referral-visual">
          <div className="referral-circle referral-circle-one" />
          <div className="referral-circle referral-circle-two" />
          <div className="reward-label"><span>VAIXY REWARDS</span><b>Made for your next chapter</b></div>
          <img className="referral-products-image" src={referralProductsImage} alt="Illustrative VAIXY Academy branded reward gifts" loading="lazy" />
          <div className="referral-progress-card">
            <div><span>YOUR REWARD PROGRESS</span><b>Build your learning circle</b></div>
            <div className="referral-dots">{Array.from({ length: 6 }, (_, index) => <i key={index}>{index + 1}</i>)}</div>
            <small>Six qualifying referrals unlock gift eligibility</small>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section className="section testimonials-section" id="stories">
      <div className="page-width">
        <div className="testimonial-heading">
          <SectionHeading
            eyebrow="LEARNER STORIES"
            title="What Our Students Say"
            text="Real student experiences will be shared here as our learning community grows."
            centered={false}
          />
          <span className="stories-note"><Icon name="spark" size={19} /> Real stories, shared with permission</span>
        </div>
        <div className="testimonial-grid">
          {['Learning experiences', 'Skills in practice', 'New possibilities'].map((title, index) => (
            <article className="testimonial-card" key={title}>
              <span className={`testimonial-symbol testimonial-symbol-${index + 1}`}><Icon name={index === 0 ? 'book' : index === 1 ? 'practice' : 'career'} size={21} /></span>
              <h3>{title}</h3>
              <p>Student feedback will be added here when learners share their stories.</p>
              <span className="testimonial-attribution">STUDENT STORY · COMING SOON</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ResourcesSection() {
  return (
    <section className="section resources-section" id="resources">
      <div className="page-width">
        <div className="resources-head">
          <SectionHeading
            eyebrow="KEEP EXPLORING"
            title="Resources for Curious Minds"
            text="Explore learning topics and find inspiration for your next skill."
            centered={false}
          />
          <span className="resource-status"><Icon name="spark" size={16} /> New resources are on the way</span>
        </div>
        <div className="resource-grid">
          <a className="resource-card" href="#courses"><span className="resource-art resource-blue"><b>AI</b><i /></span><span className="resource-card-copy"><small>ARTIFICIAL INTELLIGENCE</small><b>Explore a world of new ideas</b><em>Discover courses <Icon name="arrowUpRight" size={15} /></em></span></a>
          <a className="resource-card" href="#courses"><span className="resource-art resource-violet"><b>{'{ }'}</b><i /></span><span className="resource-card-copy"><small>WEB DEVELOPMENT</small><b>Bring your ideas to the web</b><em>Discover courses <Icon name="arrowUpRight" size={15} /></em></span></a>
          <a className="resource-card" href="#courses"><span className="resource-art resource-cyan"><b>Py</b><i /></span><span className="resource-card-copy"><small>PROGRAMMING</small><b>Start building with Python</b><em>Discover courses <Icon name="arrowUpRight" size={15} /></em></span></a>
        </div>
      </div>
    </section>
  )
}

export function FAQSection() {
  const [activeFaq, setActiveFaq] = useState(0)

  return (
    <section className="section faq-section" id="faq">
      <div className="page-width faq-grid">
        <div className="faq-intro">
          <span className="eyebrow">HERE TO HELP</span>
          <h2>Everything You Need to Know</h2>
          <p>Have another question? Reach out and we’ll help point you in the right direction.</p>
          <a className="text-link" href="#contact">Contact VAIXY Academy <Icon name="arrow" size={17} /></a>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <article className={`faq-item${activeFaq === index ? ' is-active' : ''}`} key={faq.question}>
              <h3>
                <button
                  type="button"
                  aria-expanded={activeFaq === index}
                  onClick={() => setActiveFaq((active) => active === index ? -1 : index)}
                >
                  {faq.question}<Icon name="chevron" size={18} />
                </button>
              </h3>
              <div className="faq-answer"><p>{faq.answer}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function MobileAppSection({ onInstall, installMessage }) {
  return (
    <section className="mobile-app-section" id="mobile-learning">
      <div className="page-width mobile-app-grid">
        <div className="mobile-app-copy">
          <span className="eyebrow eyebrow-light">LEARNING THAT MOVES WITH YOU</span>
          <h2>Your Learning Journey.<br /><span>In Your Pocket.</span></h2>
          <p>Keep your learning close with a mobile-friendly student experience, wherever your day takes you.</p>
          <ul><li><Icon name="check" size={15} /> Learn across screen sizes</li><li><Icon name="check" size={15} /> Find your courses with ease</li><li><Icon name="check" size={15} /> Stay close to learning updates</li></ul>
          <button className="button button-light" type="button" onClick={onInstall}>Add to home screen <Icon name="arrowUpRight" size={16} /></button>
          {installMessage && <p className="install-message" role="status">{installMessage}</p>}
        </div>
        <div className="phone-scene" aria-label="Illustrative mobile student portal preview">
          <div className="phone-glow" />
          <div className="phone-frame">
            <span className="phone-notch" />
            <div className="phone-screen">
              <div className="phone-top"><span>VAIXY</span><Icon name="bell" size={15} /></div>
              <small>YOUR LEARNING SPACE</small>
              <h3>Welcome back</h3>
              <div className="phone-course">
                <span className="phone-course-art">AI</span><span><small>CONTINUE LEARNING</small><b>Artificial Intelligence</b><em>Open course <Icon name="arrowUpRight" size={12} /></em></span>
              </div>
              <div className="phone-progress"><span>Keep up your progress</span><i><b /></i></div>
              <div className="phone-links"><span><Icon name="live" size={16} /> Live classes</span><span><Icon name="certificate" size={16} /> Achievements</span></div>
              <div className="phone-tabbar"><span>⌂<small>Home</small></span><span>▤<small>Courses</small></span><span>◷<small>Schedule</small></span><span>◎<small>Profile</small></span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CTASection() {
  return (
    <section className="cta-section">
      <div className="page-width cta-inner">
        <span className="cta-orb cta-orb-left" />
        <span className="cta-orb cta-orb-right" />
        <div className="cta-icon"><Icon name="spark" size={22} /></div>
        <div><span className="eyebrow eyebrow-light">YOUR NEXT CHAPTER STARTS HERE</span><h2>Start Your Learning Journey Today!</h2><p>Build valuable skills, learn with purpose, and create new possibilities.</p></div>
        <a className="button button-light" href="#courses">Explore Courses <Icon name="arrow" size={16} /></a>
      </div>
    </section>
  )
}
