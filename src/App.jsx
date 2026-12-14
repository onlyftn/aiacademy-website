import React, { useState, useEffect } from "react";
import { Routes, Route, NavLink, Link, useLocation } from "react-router-dom";

const courses = [
  {
    title: "Coffee Skills Course",
    image: "/images/coffee.svg",
    description: "Professional coffee preparation, brewing, customer service and café operation skills.",
    tag: "Hospitality"
  },
  {
    title: "Make-Up Artistry Course",
    image: "/images/makeup.svg",
    description: "Practical make-up techniques, professional application and beauty industry skills.",
    tag: "Beauty"
  },
  {
    title: "Drone Technology & Operations",
    image: "/images/drone.svg",
    description: "Hands-on drone operation, safety, applications and practical industry knowledge.",
    tag: "Technology"
  },
  {
    title: "Energy Management & Building Studies",
    image: "/images/green.svg",
    description: "Introduction to energy efficiency, sustainability and green technology practices.",
    tag: "Green Technology"
  },
  {
    title: "Solar PV Installation & Maintenance",
    image: "/images/solar.svg",
    description: "Fundamentals of photovoltaic systems, installation, maintenance and safety.",
    tag: "Energy"
  }
];

const registrationCourses = [
  {
    title: "Bridal Make-up",
    certification: "SKM Level 2",
    image: "/images/bridal.png"
  },
  {
    title: "SKM Make-up Artistry",
    certification: "SKM Level 2 & 3",
    image: "/images/skm-makeup.png"
  },
  {
    title: "Barista Services",
    certification: "SKM Level 2 & 3",
    image: "/images/barista-services.png"
  },
  {
    title: "Barista Skills",
    certification: "SCA",
    image: "/images/barista-skills.png"
  },
  {
    title: "Drone for Facade, Road & Bridge Inspection",
    certification: "HRDC",
    image: "/images/rcoc-b.png"
  },
  {
    title: "Introduce To Drone & Basic UAV Piloting",
    certification: "HRDC",
    image: "/images/rcoc-al.png"
  },
  {
    title: "Advanced UAV: Agriculture Module",
    certification: "HRDC",
    image: "/images/drone-agriculture.png"
  },
  {
    title: "Energy Management in Building",
    certification: "SEDA",
    image: "/images/energy-management.png"
  },
  {
    title: "Energy Audit in Building",
    certification: "SEDA",
    image: "/images/energy-audit.png"
  }
];


const certifications = [
  ["Specialty Coffee Association", "SCA"],
  ["Civil Aviation Authority Malaysia", "CAAM"],
  ["Jabatan Pembangunan Kemahiran", "JPK"],
  ["Sustainable Energy Development Authority", "SEDA"]
];


function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const location = useLocation();

  const close = () => setOpen(false);

  const searchResults = courses.filter((course) => {
    const term = searchTerm.toLowerCase();

    return (
      course.title.toLowerCase().includes(term) ||
      course.description.toLowerCase().includes(term) ||
      course.tag.toLowerCase().includes(term)
    );
  });

  return (
    <header className="site-header">

      <div className="container nav-wrap">

        <Link to="/" className="brand" onClick={close}>
          <img
            src="/images/logo.png"
            alt="AI Academy"
          />

          <span className="brand-text">
            ACADEMY
          </span>
        </Link>


        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>


        <nav className={`main-nav ${open ? "open" : ""}`}>

          <NavLink
            to="/"
            end
            onClick={close}
          >
            Home
          </NavLink>

          <NavLink
            to="/about-company"
            onClick={close}
          >
            About Us
          </NavLink>

          <NavLink
            to="/coursetraining"
            onClick={close}
          >
            Courses
          </NavLink>

          <NavLink
            to="/contact-us"
            onClick={close}
          >
            Contact Us
          </NavLink>


          <button
            type="button"
            className="nav-search"
            onClick={() => {
              setSearchOpen(!searchOpen);
              setSearchTerm("");
            }}
          >
            Search
          </button>

        </nav>


        {searchOpen && (
          <div className="header-search-panel">

            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />

            {searchTerm !== "" && (
              <div className="header-search-results">

                {searchResults.length > 0 ? (

                  searchResults.map((course) => (

                    <Link
                      key={course.title}
                      to="/coursetraining"
                      className="header-search-result"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchTerm("");
                        close();
                      }}
                    >

                      <strong>
                        {course.title}
                      </strong>

                      <span>
                        {course.tag}
                      </span>

                    </Link>

                  ))

                ) : (

                  <div className="header-search-empty">
                    No courses found.
                  </div>

                )}

              </div>
            )}

          </div>
        )}

      </div>

    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">

        <div className="footer-company-info">
          <strong>AI ARTISTRY SDN. BHD.</strong>
          <p>SSM Registration No.: 202101004680 (1404979-W)</p>
        </div>

        <div className="footer-left">

          <Link to="/" className="footer-logo">
            <img src="/images/logo.png" alt="AI Academy" />
            <span>ACADEMY</span>
          </Link>

          <nav className="footer-nav">

  <Link to="/features">
    Features
  </Link>

  <Link to="/learn-more">
    Learn more
  </Link>

  <Link to="/support">
    Support
  </Link>

</nav>

        </div>

        <div className="footer-socials">
  <div className="social-image">

    <img src="/images/social.png" alt="AI Academy social media" />

    <a
      className="social-link social-tiktok"
      href="https://www.tiktok.com/@ai.academy.my"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="AI Academy TikTok"
    ></a>

    <a
      className="social-link social-whatsapp"
      href="https://wa.link/qli8mh"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="AI Academy WhatsApp"
    ></a>

    <a
      className="social-link social-facebook"
      href="https://www.facebook.com/profile.php?id=61579587487638"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="AI Academy Facebook"
    ></a>

    <a
      className="social-link social-instagram"
      href="https://www.instagram.com/ai.academy.my/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="AI Academy Instagram"
    ></a>

  </div>
</div>

      </div>
    </footer>
  );
}

function Page({ children }) {
  return (
    <>
      <Header />

      <main>{children}</main>

      <section className="trusted-section">
        <div className="container">
          <p className="trusted-title">
            Accredited &amp; Trusted By
          </p>
        </div>

        <div className="trusted-logo-marquee">
          <div className="trusted-logo-track">
            <img
              src="/images/Logos.png"
              alt="AI Academy accredited and trusted partners"
            />
            <img
              src="/images/Logos.png"
              alt=""
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Home() {
  return <Page>
  <section className="hero">
  <div className="container hero-content">

    <div className="hero-visual">
      <img
        src="/images/hero.png"
        alt="AI Academy training community"
      />
    </div>

    <div className="hero-copy">
      <span className="eyebrow">
        PROFESSIONAL CERTIFICATION &amp; TRAINING
      </span>

      <h1>
        Build Skills That <span>Industry Values</span>
      </h1>

      <p>
        Professional training and certification programmes designed to equip
        learners with practical, industry-relevant skills and recognised
        credentials.
      </p>

      <div className="hero-actions">
        <Link to="/registration" className="btn btn-dark">
          Join a Course
        </Link>
      </div>
    </div>

  </div>
  </section>

    <section className="certification-section">
  <div className="container">

    <div className="cert-grid">

      <article className="cert-card">
        <div className="cert-image">
          <img
            src="/images/sca.png"
            alt="Specialty Coffee Association"
          />
        </div>

        <div className="cert-body">
          <h3>Specialty Coffee Association Barista Skills</h3>

          <p>
            Professional coffee preparation, espresso,
            brewing techniques, and café operations.
          </p>

          <Link to="/coursetraining#coffee" className="cert-link">
            Learn More <span>→</span>
          </Link>
        </div>
      </article>


      <article className="cert-card">
        <div className="cert-image">
          <img
            src="/images/hrd.png"
            alt="Drone Training Programme"
          />
        </div>

        <div className="cert-body">
          <h3>Drone Training Programme</h3>

          <p>
            Drone operation, flight safety,
            aviation regulations, and practical flight training.
          </p>

          <Link to="/coursetraining" className="cert-link">
            Learn More <span>→</span>
          </Link>
        </div>
      </article>


      <article className="cert-card">
        <div className="cert-image">
          <img
            src="/images/jpk.png"
            alt="Jabatan Pembangunan Kemahiran"
          />
        </div>

        <div className="cert-body">
          <h3>Jabatan Pembangunan Kemahiran</h3>

          <p>
            Skills in Makeup Artistry and Barista Services level 2 and 3
            through industry focused, hands on training.
          </p>

          <Link to="/coursetraining#skm" className="cert-link">
            Learn More <span>→</span>
          </Link>
        </div>
      </article>


      <article className="cert-card">
        <div className="cert-image">
          <img
            src="/images/seda.png"
            alt="Sustainable Energy Development Authority"
          />
        </div>

        <div className="cert-body">
          <h3>Sustainable Energy Development Authority</h3>

          <p>
            Energy management, energy auditing,
            building efficiency, and sustainable practices.
          </p>

          <Link to="/coursetraining#energy" className="cert-link">
            Learn More <span>→</span>
          </Link>
        </div>
      </article>

    </div>

  </div>
</section>

    <section className="future-section">
  <div className="container">

    <h2>Building Future-Ready Professionals</h2>

    <div className="future-grid">

      <div className="future-item">
        <h3>Training</h3>
        <p>Practical, industry-focused skills.</p>
      </div>

      <div className="future-item">
        <h3>Certification</h3>
        <p>Recognised professional and TVET pathways.</p>
      </div>

      <div className="future-item">
        <h3>Industry</h3>
        <p>Training developed with industry needs in mind.</p>
      </div>

      <div className="future-item">
        <h3>Career</h3>
        <p>Pathways towards employment and entrepreneurship.</p>
      </div>

    </div>

  </div>
</section>

<section className="endorsed-section">
  <div className="container">

    <h2>Professionally Endorsed Training</h2>

    <p className="endorsed-intro">
      At AI Academy, we believe in practical skills development, creativity and
      adaptability. Our mission is to ensure that every graduate is confident,
      capable and ready to excel in beauty, modern coffee and technology industries.
    </p>

    <div className="endorsed-grid">

      <div className="endorsed-card">
        <h3>Artistry</h3>

        <p>
          We encourage innovation and originality, helping students refine their
          creative skills and develop their own artistic identity.
        </p>

        <div className="endorsed-image">
          <img
            src="/images/artistry.png"
            alt="Artistry"
          />
        </div>
      </div>

      <div className="endorsed-card">
        <h3>Intelligence</h3>

        <p>
          We emphasize critical thinking, adaptability, and problem-solving skills,
          enabling learners to effectively manage technology while improving
          efficiency and performance.
        </p>

        <div className="endorsed-image">
          <img
            src="/images/intelligence.png"
            alt="Intelligence"
          />
        </div>
      </div>

      <div className="endorsed-card">
        <h3>Aspiration</h3>

        <p>
          We motivate students to strive for excellence, embrace continuous learning,
          and reach new heights in their careers.
        </p>

        <div className="endorsed-image">
          <img
            src="/images/aspiration.png"
            alt="Aspiration"
          />
        </div>
      </div>
    </div>
  </div>
</section>

    <section className="home-courses-section">
  <div className="container">

    <h2 className="home-courses-title">COURSES</h2>

    <div className="home-courses-grid">

      <Link to="/coursetraining" className="home-course-item">
        <img src="/images/coffee.png" alt="Coffee Skills Course" />
        <h3>COFFEE SKILLS COURSE</h3>
      </Link>

      <Link to="/coursetraining" className="home-course-item">
        <img src="/images/makeup.png" alt="Make-Up Artistry Course" />
        <h3>MAKE-UP ARTISTRY COURSE</h3>
      </Link>

      <Link to="/coursetraining" className="home-course-item">
        <img src="/images/drone.png" alt="Drone Pilot Course" />
        <h3>DRONE PILOT COURSE</h3>
      </Link>

      <Link to="/coursetraining" className="home-course-item">
        <img src="/images/greentech.png" alt="Green Technology Course" />
        <h3>GREEN TECHNOLOGY COURSE</h3>
      </Link>

    </div>

  </div>
</section>


</Page>;
}

function CourseCard({ course }) {
  return <article className="course-card">
    <div className="course-image"><img src={course.image} alt="" /></div>
    <div className="course-body">
      <span className="tag">{course.tag}</span>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <Link to="/registration" className="text-link">Register →</Link>
    </div>
  </article>;
}

function AboutCompany() {
  return <Page>
    <section className="about-page">

  <div className="container">
    <h1 className="about-page-title">About Us</h1>
  </div>

  <div className="about-history-section">
    <div className="container">

      <div className="about-history-grid">

        <div className="about-history-image">
          <img
            src="/images/about-building.png"
            alt="AI Academy building"
          />
        </div>

        <div className="about-history-content">

          <h2>History And Background</h2>

          <p>
            AI Academy is an accredited training provider registered with the
            Department of Skills Development (JPK) and HRD Corp, offering
            certified and industry-relevant programmes. The academy is well known
            for its strong track record in make-up artistry training, producing
            skilled graduates through a combination of creative, technical, and
            hands-on learning.
          </p>

          <p>
            To stay aligned with industry trends, AI Academy has expanded its
            programmes to include Coffee Skills and Green Technology. These new
            programmes provide practical training in barista skills, café
            operations, and sustainable practices, preparing learners with
            versatile and future-ready skills for today's job market.
          </p>

        </div>

      </div>

    </div>
  </div>

</section>

    <section className="vision-mission-section">
  <div className="container">

    <div className="vision-block">
      <h3>OUR VISION</h3>
      <p>
        To be the leading global professional education institution empowers
        future-ready talent, elevates industry standards and transforms lives
        through world-class skills education and real career opportunities.
      </p>
    </div>

    <div className="mission-block">
      <h3>OUR MISSION</h3>
      <p>
        To deliver world-class, industry-driven training that equips learners
        with in-demand skills and connects them to meaningful career
        opportunities.
      </p>
    </div>

    <div className="about-gallery">
      <img src="/images/makeup1.png" alt="AI Academy training session" />
      <img src="/images/coffee1.png" alt="AI Academy classroom training" />
      <img src="/images/drone1.png" alt="AI Academy drone training" />
    </div>

  </div>
</section>

   <section className="values-section">
  <div className="container values-layout">

    <div className="values-title">
      <h2>Our Values</h2>
    </div>

    <div className="values-list">

      <div className="value-item">
        <div className="value-heading">
          <span className="value-icon circle"></span>
          <h3>Artistry</h3>
        </div>

        <p>
          We encourage innovation and originality, helping students refine
          their creative skills and develop their own artistic identity.
        </p>
      </div>

      <div className="value-item">
        <div className="value-heading">
          <span className="value-icon diamond"></span>
          <h3>Intelligence</h3>
        </div>

        <p>
          We emphasize critical thinking, adaptability, and problem-solving
          skills, ensuring students can navigate the dynamic beauty industry
          with confidence and expertise.
        </p>
      </div>

      <div className="value-item">
        <div className="value-heading">
          <span className="value-icon triangle"></span>
          <h3>Aspiration</h3>
        </div>

        <p>
          We motivate students to strive for excellence, embrace continuous
          learning, and reach new heights in their careers.
        </p>
      </div>

    </div>

  </div>
</section>

  </Page>;
}

function PageHero({ title, crumb }) {
  return <section className="page-hero">
    <div className="container">
      <span className="eyebrow">CI ACADEMY</span>
      <h1>{title}</h1>
      <p>Home / {crumb}</p>
    </div>
  </section>;
}

function ScrollToCourse() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const id = decodeURIComponent(hash.slice(1));

    const scrollTimer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);

    return () => window.clearTimeout(scrollTimer);
  }, [pathname, hash]);

  return null;
}

function Courses() {
  return <Page>
    <section className="section">
      <div className="container">
        <div className="course-list">
          <section className="courses-page-heading">
  <div className="container">
    <h1>Courses</h1>
  </div>
</section>

<section id="skm" className="course-detail-section">
  <div className="container">

    <div className="course-detail-grid">

      <div className="course-detail-content">

        <h2>SKM MAKE-UP ARTISTRY</h2>

        <div className="course-detail-text">

          <p>
            <strong>Certification:</strong><br />
            <strong>JPK / Government Accredited (SKM Level 2 &amp; 3)</strong>
          </p>

          <p>
            <strong>Courses Offered</strong><br />

            <strong>1. Bridal Make-up (Modular):</strong> 13-week course combining
            theory, practical training, and competency assessments leading to
            official SKM Modular Certification in Bridal Make-up.
            <br />

            <strong>2. SKM Make-up Artistry Level 2 &amp; Level 3:</strong> Flexible
            3 days/week schedule combining theory and hands-on practice, designed
            for aspiring and experienced makeup artists seeking official certification.
          </p>

          <p>
            <strong>Duration:</strong> 13 Weeks (Modular) / Flexible Part-Time<br />
            <strong>Certification:</strong> SKM Level 2 &amp; Level 3 (JPK)<br />
            <strong>Career Pathways:</strong> Bridal Makeup Specialist, Media &amp; TV
            Makeup Artist, Studio Manager, Beauty Consultant<br />
            <strong>Intake:</strong> Flexible
          </p>

        </div>

        <Link to="/registration" className="btn btn-dark">
          Register Now
        </Link>

      </div>

      <div className="course-detail-image">
        <img
          src="/images/course-makeup.png"
          alt="SKM Make-Up Artistry training"
        />
      </div>

    </div>

  </div>
</section>

<section id="coffee" className="course-detail-section course-detail-reverse">
  <div className="container">

    <div className="course-detail-grid">

      <div className="course-detail-image">
        <img
          src="/images/course-coffee.png"
          alt="Barista and Coffee Skills training"
        />
      </div>

      <div className="course-detail-content">

        <h2>BARISTA &amp; COFFEE SKILLS</h2>

        <div className="course-detail-text">

          <p>
            <strong>Certification:</strong><br />
            Specialty Coffee Association (SCA) &amp; JPK Accredited
          </p>

          <p>
            <strong>Courses Offered</strong><br />

            <strong>1. SKM Barista Services Level 2 &amp; 3:</strong> Flexible
            3 days/week classes equipping trainees with professional espresso
            preparation, brewing, customer service, and café operations.
            <br />

            <strong>2. SCA Barista Skills:</strong> Intensive 7-day course focused
            on SCA global standards, including grinder calibration, milk texturing,
            workflow efficiency, and equipment maintenance.
          </p>

          <p>
            <strong>Duration:</strong> 7 Days (SCA) / Flexible 3 Days/Week (SKM)<br />
            <strong>Certification:</strong> SCA Barista Skills / SKM (JPK)<br />
            <strong>Career Pathways:</strong> Head Barista, Café Manager, Beverage
            Developer, Specialty Coffee Entrepreneur<br />
            <strong>Intake:</strong> Flexible
          </p>

        </div>

        <Link to="/registration" className="btn btn-dark">
          Register Now
        </Link>

      </div>

    </div>

  </div>
</section>

<section id="drone" className="course-detail-section">
  <div className="container">

    <div className="course-detail-grid">

      <div className="course-detail-content">

        <h2>DRONE TECHNOLOGY &amp; OPERATIONS</h2>

        <div className="course-detail-text">

          <p>
            <strong>Certification:</strong><br />
            <strong>Industry Professional, HRD Corp</strong>
          </p>

          <p>
            <strong>Courses Offered</strong><br />

            <strong>1. Basic UAV Training:</strong> Introduction to Drones
            <br />

            <strong>2. Level 1 Drone Training:</strong> Basic UAV Piloting
            <br />

            <strong>3. Advanced UAV Training:</strong> Agriculture Module
            <br />

            <strong>4. Drone for Facade, Road and Bridge Inspection</strong>
            <br />

            <strong>Course Overview:</strong> Hands-on drone training combining
            theory, simulator practice and supervised flight sessions.
            Covers drone technology, regulations and safety, piloting skills,
            agricultural drone operations, and structural inspection
            (facades, roads and bridges), with an individual assessment
            at the end of every course.
          </p>

          <p>
            <strong>Duration:</strong> 2 to 5 days per course (14 to 40 hours)<br />
            <strong>Certification:</strong> HRD Corp<br />
            <strong>Career Pathways:</strong> Commercial Drone Operator,
            Agricultural Aerial Surveyor, Infrastructure Inspector<br />
            <strong>Intake:</strong> Flexible
          </p>

        </div>

        <Link to="/registration" className="btn btn-dark">
          Register Now
        </Link>

      </div>

      <div className="course-detail-image">
        <img
          src="/images/course-drone.png"
          alt="Drone Technology and Operations training"
        />
      </div>

    </div>

  </div>
</section>

<section id="energy" className="course-detail-section course-detail-reverse">
  <div className="container">

    <div className="course-detail-grid">

      <div className="course-detail-image">
        <img
          src="/images/greentech.png"
          alt="Energy Management and Auditing in Buildings"
        />
      </div>

      <div className="course-detail-content">

        <h2>ENERGY MANAGEMENT &amp; AUDITING<br />IN BUILDINGS</h2>

        <div className="course-detail-text">

          <p>
            <strong>Certification:</strong><br />
            <strong>SEDA Certified</strong>
          </p>

          <p>
            <strong>Courses Offered</strong><br />

            <strong>1. Energy Management in Buildings (SEDA):</strong> 3-day course
            on building energy efficiency, operational cost reduction, and
            sustainable management practices.
            <br />

            <strong>2. Energy Audit in Buildings (SEDA):</strong> 3-day course
            focused on energy auditing techniques, building performance
            assessment, and regulatory compliance reporting.
          </p>

          <p>
            <strong>Duration:</strong> 3 Days per module<br />
            <strong>Certification:</strong> Sustainable Energy Development Authority (SEDA)<br />
            <strong>Career Pathways:</strong> Building Energy Auditor, Sustainability
            Officer, Energy Management Consultant<br />
            <strong>Intake:</strong> Flexible
          </p>

        </div>

        <Link to="/registration" className="btn btn-dark">
          Register Now
        </Link>

      </div>

    </div>

  </div>
</section>

<section className="course-detail-section">
  <div className="container">

    <div className="course-detail-grid">

      <div className="course-detail-content">

        <h2>SOLAR PV INSTALLATION &amp;<br />MAINTENANCE</h2>

        <div className="course-detail-text">

          <p>
            <strong>Certification:</strong><br />
            <strong>SEDA Certified</strong>
          </p>

          <p>
            <strong>Course Overview:</strong> Practical hands-on training covering
            solar PV panel installation, system wiring, inverter setup, and grid
            maintenance built strictly to national SEDA standards.
          </p>

          <p>
            <strong>Duration:</strong> 5 Days Intensive<br />
            <strong>Certification:</strong> SEDA Certified PV Installer<br />
            <strong>Career Pathways:</strong> Solar Technician, PV Systems Installer,
            Renewable Energy Project Assistant<br />
            <strong>Intake:</strong> Flexible
          </p>

        </div>

        <Link to="/registration" className="btn btn-dark">
          Register Now
        </Link>

      </div>

      <div className="course-detail-image">
        <img
          src="/images/course-solar.png"
          alt="Solar PV Installation and Maintenance training"
        />
      </div>

    </div>

  </div>
</section>

        </div>
      </div>
    </section>
    <section className="corporate-courses-section">
  <div className="container">

    <h2 className="corporate-courses-title">
      Corporate Claimable Courses
    </h2>

    <div className="corporate-courses-grid">

      {/* JPK */}
      <div className="corporate-course-card">

        <div className="corporate-logo">
          <img src="/images/jpk.png" alt="JPK" />
        </div>

        <h3>SKM Make-up Artistry / Barista Course</h3>

        <p>
          SKM Level 2 and 3
        </p>

        <Link to="/contact-us" className="corporate-contact">
          Contact Us →
        </Link>

      </div>


      {/* SCA */}
      <div className="corporate-course-card">

        <div className="corporate-logo">
          <img src="/images/sca.png" alt="Specialty Coffee Association" />
        </div>

        <h3>SCA Barista Skills</h3>

        <p>
          Internationally recognised training in professional coffee
          preparation, espresso, milk texturing, and brewing techniques.
        </p>

        <Link to="/contact-us" className="corporate-contact">
          Contact Us →
        </Link>

      </div>

      {/* HRD CORP - DRONE TRAINING */}
      <div className="corporate-course-card">

        <div className="corporate-logo">
          <img
            src="/images/hrd.png"
            alt="HRD Corp Registered Training Provider"
          />
        </div>

        <h3>Drone Pilot Training Programme &amp; Certification</h3>

        <p>
          Basic UAV Training: Introduction to Drones,
          Level 1 Drone Training – Basic UAV Piloting,
          Advanced UAV Training: Agriculture Module,
          Drone for Facade, Road and Bridge Inspection 
        </p>

        <Link to="/contact-us" className="corporate-contact">
          Contact Us →
        </Link>

      </div>


      {/* SEDA */}
      <div className="corporate-course-card">

        <div className="corporate-logo">
          <img src="/images/seda.png" alt="SEDA Malaysia" />
        </div>

        <h3>Energy Management / Audit</h3>

        <p>
          Energy management, energy auditing, building efficiency,
          and sustainable practices.
        </p>

        <Link to="/contact-us" className="corporate-contact">
          Contact Us →
        </Link>

      </div>

    </div>

  </div>
</section>

  </Page>;
}

function Contact() {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactError, setContactError] = useState("");

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    setContactSubmitting(true);
    setContactSubmitted(false);
    setContactError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      first_name: formData.get("first_name"),
      last_name: formData.get("last_name"),
      email: formData.get("email"),
      message: formData.get("message")
    };

    try {
      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Your message could not be sent."
        );
      }

      setContactSubmitted(true);
      form.reset();

    } catch (error) {
      console.error(error);

      setContactError(
        error.message ||
        "Something went wrong. Please try again."
      );

    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <Page>

      <section className="contact-page-section">
        <div className="container">

          <h1 className="contact-page-title">
            Contact Us
          </h1>

          <div className="contact-page-grid">

            <form
              className="contact-page-form"
              onSubmit={handleContactSubmit}
            >

              <div className="contact-name-row">

                <label>
                  First name
                  <input
                    type="text"
                    name="first_name"
                    placeholder="Jane"
                    required
                  />
                </label>

                <label>
                  Last name
                  <input
                    type="text"
                    name="last_name"
                    placeholder="Smitherton"
                    required
                  />
                </label>

              </div>

              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  placeholder="email@janesfakedomain.net"
                  required
                />
              </label>

              <label>
                Your message
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Enter your question or message"
                  required
                ></textarea>
              </label>

              <button
                type="submit"
                className="contact-submit"
                disabled={contactSubmitting}
              >
                {contactSubmitting ? "Sending..." : "Submit"}
              </button>

              {contactError && (
                <div className="contact-error">
                  {contactError}
                </div>
              )}

              {contactSubmitted && (
                <div className="success">
                  Thank you. Your message has been sent successfully.
                </div>
              )}

            </form>


            <div className="contact-whatsapp-card">

              <h2>Reach Us Out Here</h2>

              <a
                href="https://wa.link/qli8mh"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-whatsapp-link"
              >
                <img
                  src="/images/whatsapp.png"
                  alt="Contact AI Academy on WhatsApp"
                />
              </a>

            </div>

          </div>

        </div>
      </section>


      <section className="contact-location-section">
        <div className="container">

          <div className="contact-location-grid">

            <div className="contact-location-info">

              <h2>HQ Seri Kembangan</h2>

              <p>
                7-2 Jalan Equine 10B,<br />
                Taman Equine, 43300 Seri Kembangan, Selangor
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=7-2+Jalan+Equine+10B+Taman+Equine+43300+Seri+Kembangan+Selangor"
                target="_blank"
                rel="noopener noreferrer"
                className="direction-btn"
              >
                Direction →
              </a>

            </div>


            <div className="contact-location-map">

              <a
                href="https://www.google.com/maps/search/?api=1&query=7-2+Jalan+Equine+10B+Taman+Equine+43300+Seri+Kembangan+Selangor"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open AI Academy location in Google Maps"
              >
                <img
                  src="/images/HQ.png"
                  alt="AI Academy Seri Kembangan location map"
                />
              </a>

            </div>

          </div>

        </div>
      </section>


      <section className="branches-section">
        <div className="container">

          <div className="branches-grid">

            <div className="branch-card">

              <h2>Kuantan Branch</h2>

              <p>
                Third Floor, Jalan Air Putih, Taman Sentosa Baru,
                25300 Kuantan, Pahang
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Jalan+Air+Putih+Taman+Sentosa+Baru+25300+Kuantan+Pahang"
                target="_blank"
                rel="noopener noreferrer"
                className="direction-btn"
              >
                Direction →
              </a>

              <div className="branch-map">

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Jalan+Air+Putih+Taman+Sentosa+Baru+25300+Kuantan+Pahang"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Kuantan Branch in Google Maps"
                >
                  <img
                    src="/images/kuantan.png"
                    alt="AI Academy Kuantan Branch map"
                  />
                </a>

              </div>

            </div>


            <div className="branch-card">

              <h2>Penang Branch</h2>

              <p>
                No. 2, Lorong Saga Jaya 3, Taman Perindustrian Saga Jaya,<br />
                13600 Perai, Pulau Pinang, Malaysia
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=No.+2+Lorong+Saga+Jaya+3+Taman+Perindustrian+Saga+Jaya+13600+Perai+Pulau+Pinang+Malaysia"
                target="_blank"
                rel="noopener noreferrer"
                className="direction-btn"
              >
                Direction →
              </a>

              <div className="branch-map">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=No.+2+Lorong+Saga+Jaya+3+Taman+Perindustrian+Saga+Jaya+13600+Perai+Pulau+Pinang+Malaysia"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Penang Branch in Google Maps"
                >
                  <img
                    src="/images/penang.png"
                    alt="AI Academy Penang Branch location map"
                  />
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>



    </Page>
  );
}

function Registration() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleRegistrationSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setSubmitted(false);
    setSubmitError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const selectedCourses = [];
    const intakeDetails = [];

    const courseCards = form.querySelectorAll(
      ".registration-course-card"
    );

    courseCards.forEach((card) => {
      const checkbox = card.querySelector(
        'input[name="selectedCourses"]'
      );

      if (checkbox && checkbox.checked) {
        const selects = card.querySelectorAll("select");

        const month = selects[0]?.value || "";
        const year = selects[1]?.value || "";

        selectedCourses.push(checkbox.value);

        intakeDetails.push({
          course: checkbox.value,
          month: month,
          year: year
        });
      }
    });

    if (selectedCourses.length === 0) {
      setSubmitError("Please select at least one course.");
      setSubmitting(false);
      return;
    }

    const payload = {
      full_name: formData.get("full_name"),
      phone_number: formData.get("phone_number"),
      email: formData.get("email"),
      ic_number: formData.get("ic_number"),
      date_of_birth: formData.get("date_of_birth"),
      gender: formData.get("gender"),
      address: formData.get("address"),
      state: formData.get("state"),
      postcode: formData.get("postcode"),
      selected_courses: selectedCourses,
      intake_details: intakeDetails
    };

    try {
      const response = await fetch("/api/register.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Registration could not be submitted."
        );
      }

      setSubmitted(true);
      form.reset();

    } catch (error) {
      console.error(error);

      setSubmitError(
        error.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Page>

      <section className="registration-page-section">
        <div className="container">

          <h1 className="registration-page-title">
            Registration Form
          </h1>

          <form
            className="registration-page-form"
            onSubmit={handleRegistrationSubmit}
          >

            {/* PERSONAL INFORMATION */}
            <div className="registration-block">

              <h2>Personal Information</h2>

              <div className="registration-grid">

                <label>
                  Full Name
                  <input
                    type="text"
                    name="full_name"
                    placeholder="Enter your full name"
                    required
                  />
                </label>

                <label>
                  Phone Number
                  <input
                    type="tel"
                    name="phone_number"
                    placeholder="+60-12 345 6789"
                    required
                  />
                </label>

                <label>
                  Email Address
                  <input
                    type="email"
                    name="email"
                    placeholder="example@mail.com"
                    required
                  />
                </label>

                <label>
                  IC Number
                  <input
                    type="text"
                    name="ic_number"
                    placeholder="Enter your IC number"
                    required
                  />
                </label>

                <label>
                  Date of Birth
                  <input
                    type="date"
                    name="date_of_birth"
                    required
                  />
                </label>

                <label>
                  Gender
                  <select
                    name="gender"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Female / Male
                    </option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </label>

              </div>
            </div>


            {/* ADDRESS INFORMATION */}
            <div className="registration-block">

              <h2>Address Information</h2>

              <label className="registration-full-field">
                Address
                <textarea
                  name="address"
                  rows="2"
                  placeholder="Enter your address"
                  required
                ></textarea>
              </label>

              <div className="registration-grid">

                <label>
                  State
                  <input
                    type="text"
                    name="state"
                    placeholder="Enter your state"
                    required
                  />
                </label>

                <label>
                  Postcode
                  <input
                    type="text"
                    name="postcode"
                    placeholder="Enter your postcode"
                    required
                  />
                </label>

              </div>
            </div>


            {/* CHOOSE YOUR COURSE */}
            <div className="registration-courses">

              <h2>Choose Your Course</h2>

              <div className="registration-course-grid">

                {registrationCourses.map((course) => (
                  <div
                    className="registration-course-card"
                    key={course.title}
                  >

                    <img
                      src={course.image}
                      alt={course.title}
                    />

                    <h3>{course.title}</h3>

                    <p className="registration-certification">
                      {course.certification}
                    </p>

                    <p className="intake-label">
                      Intake Month
                    </p>

                    <div className="intake-selects">

                      <select defaultValue="Sep">
                        <option value="Jan">Jan</option>
                        <option value="Feb">Feb</option>
                        <option value="Mar">Mar</option>
                        <option value="Apr">Apr</option>
                        <option value="May">May</option>
                        <option value="Jun">Jun</option>
                        <option value="Jul">Jul</option>
                        <option value="Aug">Aug</option>
                        <option value="Sep">Sep</option>
                        <option value="Oct">Oct</option>
                        <option value="Nov">Nov</option>
                        <option value="Dec">Dec</option>
                      </select>

                      <select defaultValue="2026">
                        <option value="2026">2026</option>
                        <option value="2027">2027</option>
                      </select>

                    </div>

                    <label className="course-checkbox">
                      <input
                        type="checkbox"
                        name="selectedCourses"
                        value={course.title}
                      />
                      <span>Select Course</span>
                    </label>

                  </div>
                ))}

              </div>


              {/* AVAILABILITY NOTICE */}
              <div className="intake-notice">
                Intake months are subject to change. Please contact us to confirm availability.
              </div>


              {/* TERMS */}
              <label className="registration-terms">
                <input
                  type="checkbox"
                  required
                />
                <span>
                  I agree to the Terms &amp; Conditions and Privacy Policy
                </span>
              </label>


              {/* REGISTER BUTTON */}
              <button
                type="submit"
                className="registration-submit"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Register Now"}
              </button>

              {submitError && (
                <div className="registration-error">
                  {submitError}
                </div>
              )}

              {submitted && (
                <div className="success">
                  Thank you. Your registration has been received.
                </div>
              )}

            </div>

          </form>

        </div>
      </section>


    </Page>
  );
}

function Features() {
  return (
    <Page>

      <section className="simple-page">
        <div className="container">

          <div className="simple-page-heading">
            <span className="eyebrow">AI ACADEMY</span>

            <h1>Features</h1>

            <p>
              Professional training designed around practical learning,
              recognised certification and real industry needs.
            </p>
          </div>


          <div className="features-page-grid">

            <div className="simple-feature-card">
              <h3>Hands-On Training</h3>

              <p>
                Practical learning environments that allow students to
                develop confidence through real activities and guided practice.
              </p>
            </div>


            <div className="simple-feature-card">
              <h3>Recognised Certification</h3>

              <p>
                Training pathways aligned with recognised bodies including
                JPK, SCA, CAAM and SEDA.
              </p>
            </div>


            <div className="simple-feature-card">
              <h3>Industry-Focused Programmes</h3>

              <p>
                Courses developed around current industry requirements,
                practical competencies and career-ready skills.
              </p>
            </div>


            <div className="simple-feature-card">
              <h3>Flexible Learning</h3>

              <p>
                Selected programmes provide flexible schedules and intake
                options to accommodate different learner needs.
              </p>
            </div>


            <div className="simple-feature-card">
              <h3>Experienced Trainers</h3>

              <p>
                Learn from trainers with practical experience and knowledge
                relevant to their respective industries.
              </p>
            </div>


            <div className="simple-feature-card">
              <h3>Career Development</h3>

              <p>
                Build practical capabilities that support employment,
                professional development and further learning opportunities.
              </p>
            </div>

          </div>


          <div className="simple-page-action">

            <Link
              className="btn btn-dark"
              to="/coursetraining"
            >
              Explore Our Courses
            </Link>

          </div>

        </div>
      </section>

    </Page>
  );
}



function LearnMore() {
  return (
    <Page>

      <section className="simple-page">
        <div className="container">

          <div className="simple-page-heading">

            <span className="eyebrow">
              DISCOVER AI ACADEMY
            </span>

            <h1>Learn More</h1>

            <p>
              Find out how AI Academy helps learners develop practical
              skills through professional and certification-based training.
            </p>

          </div>


          <div className="learn-more-grid">

            <div className="learn-more-block">

              <span>01</span>

              <h2>Choose Your Programme</h2>

              <p>
                Explore training opportunities across make-up artistry,
                coffee skills, drone technology, energy management and
                green technology.
              </p>

              <Link to="/coursetraining">
                View Courses →
              </Link>

            </div>


            <div className="learn-more-block">

              <span>02</span>

              <h2>Select Your Intake</h2>

              <p>
                Choose your preferred programme and available intake month
                through our online registration form.
              </p>

              <Link to="/registration">
                Register Online →
              </Link>

            </div>


            <div className="learn-more-block">

              <span>03</span>

              <h2>Begin Your Training</h2>

              <p>
                Participate in practical learning, competency development
                and assessment according to the requirements of your course.
              </p>

              <Link to="/about-company">
                About AI Academy →
              </Link>

            </div>

          </div>


          <div className="learn-more-contact">

            <h2>
              Need help choosing a course?
            </h2>

            <p>
              Contact our team and we will help you find a programme
              suitable for your learning goals.
            </p>

            <Link
              className="btn btn-dark"
              to="/contact-us"
            >
              Contact Us
            </Link>

          </div>

        </div>
      </section>

    </Page>
  );
}



function Support() {
  return (
    <Page>

      <section className="simple-page">
        <div className="container">

          <div className="simple-page-heading">

            <span className="eyebrow">
              WE'RE HERE TO HELP
            </span>

            <h1>Support</h1>

            <p>
              Need assistance with courses, registration or general
              enquiries? Our team is ready to help.
            </p>

          </div>


          <div className="support-grid">

            <div className="support-card">

              <h3>Course Enquiries</h3>

              <p>
                Ask about programme content, certification, duration,
                intake dates and course requirements.
              </p>

              <Link to="/coursetraining">
                Browse Courses →
              </Link>

            </div>


            <div className="support-card">

              <h3>Registration Support</h3>

              <p>
                Need assistance completing your registration or selecting
                the correct programme and intake?
              </p>

              <Link to="/registration">
                Registration Form →
              </Link>

            </div>


            <div className="support-card">

              <h3>Contact Admissions</h3>

              <p>
                Send your enquiry directly to our admissions team through
                the Contact Us form.
              </p>

              <Link to="/contact-us">
                Contact Admissions →
              </Link>

            </div>

          </div>


          <div className="support-whatsapp">

            <div>

              <h2>
                Prefer WhatsApp?
              </h2>

              <p>
                Reach our team directly for quick enquiries and assistance.
              </p>

            </div>


            <a
              href="https://wa.link/qli8mh"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark"
            >
              WhatsApp Us
            </a>

          </div>

        </div>
      </section>

    </Page>
  );
}

export default function App() {
  
  <ScrollToCourse />
  return <Routes>


  <Route
    path="/"
    element={<Home />}
  />

  <Route
    path="/about-company"
    element={<AboutCompany />}
  />

  <Route
    path="/coursetraining"
    element={<Courses />}
  />

  <Route
    path="/contact-us"
    element={<Contact />}
  />

  <Route
    path="/registration"
    element={<Registration />}
  />


  <Route
    path="/features"
    element={<Features />}
  />

  <Route
    path="/learn-more"
    element={<LearnMore />}
  />

  <Route
    path="/support"
    element={<Support />}
  />

</Routes>
}
