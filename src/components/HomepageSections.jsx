import { useState } from 'react'
import { benefits, courses, faqs, learningSteps } from '../data/homepage.js'
import heroVisual from '../assets/reference/hero-learning.jpg'
import aiCourseImage from '../assets/reference/course-ai.svg'
import webCourseImage from '../assets/reference/course-web.svg'
import pythonCourseImage from '../assets/reference/course-python.svg'
import bootcampVisual from '../assets/reference/course-ai-robot.jpg'
import dashboardImage from '../assets/reference/student-dashboard.jpg'
import referralProductsImage from '../assets/reference/referral-gifts.jpg'
import priyaPhoto from '../assets/reference/testimonial-priya.png'
import rohanPhoto from '../assets/reference/testimonial-rohan.png'
import snehaPhoto from '../assets/reference/testimonial-sneha.png'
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

function CourseCard({ course }) {
  return (
    <article className="course-card">
      <div className={`course-art course-art-${course.art}`} aria-hidden="true">
        <img src={courseImages[course.art]} alt="" loading="lazy" />
        {course.popular && <span className="course-popular">Most Popular</span>}
      </div>
      <div className="course-card-body">
        <div className="course-category">{course.category}</div>
        <h3>{course.title}</h3>
        <div className="course-card-meta">
          <span><Icon name="calendar" size={12} /> {course.duration}</span>
          <i />
          <span>Live + Recorded</span>
        </div>
        <div className="course-card-bottom">
          <span className="course-price"><b>{course.price}</b><s>{course.originalPrice}</s></span>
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
          <div className="hero-pill"><span /> India&apos;s Premier Online Learning Platform</div>
          <h1>Learn <span>Smarter.</span><br />Grow <span>Bigger.</span></h1>
          <p className="hero-description">
            Expert-led courses, live bootcamps and interactive learning to help you build in-demand skills for a brighter future.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#courses">Explore Courses <Icon name="arrow" size={17} /></a>
            <a className="button button-quiet" href="#bootcamps"><span className="play-icon"><Icon name="play" size={13} /></span> Join Bootcamp</a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><Icon name="graduation" size={23} /><span><b>50K+</b><small>Students</small></span></div>
            <div className="hero-stat"><Icon name="star" size={22} /><span><b>4.8/5</b><small>Rating</small></span></div>
            <div className="hero-stat"><Icon name="trophy" size={22} /><span><b>100+</b><small>Courses</small></span></div>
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
              eyebrow="Our Courses"
              title="Build In-Demand Skills with Expert Guidance"
              text="From AI & Data Science to Web Development, get access to industry-focused courses designed for your career growth."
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
          <span className="eyebrow eyebrow-light">Upcoming Bootcamps</span>
          <h2>Join Our <span>Live Bootcamps</span> &amp; Supercharge Your Skills</h2>
          <p>Hands-on sessions, expert mentorship and real-world projects.</p>
          <a className="button button-primary" href="#contact">View All Bootcamps <Icon name="arrow" size={16} /></a>
        </div>
        <article className="bootcamp-event">
          <span className="bootcamp-status">Upcoming</span>
          <h3>AI for Everyone Bootcamp</h3>
          <div className="bootcamp-event-details">
            <span><Icon name="calendar" size={14} /> 22 Dec, 2026</span>
            <span><Icon name="live" size={14} /> 7:00 PM (IST)</span>
            <span><Icon name="video" size={14} /> Online Webinar</span>
          </div>
          <b className="bootcamp-price">₹249</b>
          <a className="button button-light" href="#contact">Register Now <Icon name="arrow" size={15} /></a>
        </article>
        <div className="bootcamp-art" aria-hidden="true">
          <img src={bootcampVisual} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

export function WhyChooseUs() {
  return (
    <section className="section benefits-section" id="why-vaixy">
      <div className="page-width">
        <SectionHeading
          title="Why Choose VAIXY Academy?"
          text="Your Success is Our Mission"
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
          <span className="eyebrow">Your Learning Hub</span>
          <h2>Powerful LMS for a Better Learning Experience</h2>
          <ul className="lms-features">
            <li><Icon name="check" size={16} /> Watch HD Video Lessons</li>
            <li><Icon name="check" size={16} /> Take Online Exams</li>
            <li><Icon name="check" size={16} /> Download Certificates</li>
            <li><Icon name="check" size={16} /> Track Your Progress</li>
          </ul>
          <a className="button button-primary" href="#courses">Go to Dashboard <Icon name="arrow" size={16} /></a>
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

export function ReferralRewards() {
  return (
    <section className="referral-section section-inset" id="referrals">
      <div className="page-width referral-grid">
        <div className="referral-copy">
          <span className="eyebrow eyebrow-light">Refer &amp; Earn</span>
          <h2>Refer 6 Students &amp;<br />Get a Special Gift!</h2>
          <p>Share your unique referral code and help others learn. Earn exciting rewards!</p>
          <a className="button button-gold" href="#contact">Get Your Referral Code <Icon name="arrow" size={16} /></a>
        </div>
        <div className="referral-visual">
          <img className="referral-products-image" src={referralProductsImage} alt="VAIXY Academy branded backpack, bottle, T-shirt, mug and tote bag" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

export function Testimonials() {
  const stories = [
    {
      quote: '“VAIXY Academy helped me crack my tech interview. The courses are excellent!”',
      name: 'Priya Sharma',
      role: 'Data Analyst',
      photo: priyaPhoto,
    },
    {
      quote: '“The bootcamp was amazing! Super interactive and well-structured.”',
      name: 'Rohan Das',
      role: 'Software Engineer',
      photo: rohanPhoto,
    },
    {
      quote: '“Great learning platform with supportive mentors.”',
      name: 'Sneha Roy',
      role: 'Full Stack Developer',
      photo: snehaPhoto,
    },
  ]

  return (
    <section className="section testimonials-section" id="stories">
      <div className="page-width">
        <SectionHeading
          title="What Our Students Say"
          text="Real Stories. Real Success."
        />
        <div className="testimonial-grid">
          {stories.map((story, index) => (
            <article className={`testimonial-card testimonial-card-${index + 1}`} key={story.name}>
              <span className="testimonial-avatar" aria-hidden="true"><img src={story.photo} alt="" loading="lazy" /></span>
              <div className="testimonial-copy">
                <p>{story.quote}</p>
                <h3>— {story.name}</h3>
                <span className="testimonial-attribution">{story.role}</span>
              </div>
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
        <div className="cta-icon"><Icon name="rocket" size={31} className="cta-rocket" /></div>
        <div><h2>Start Your Learning Journey Today!</h2><p>Join thousands of learners and build a successful career with VAIXY Academy.</p></div>
        <a className="button button-light" href="#courses">Get Started Free <Icon name="arrow" size={16} /></a>
      </div>
    </section>
  )
}
