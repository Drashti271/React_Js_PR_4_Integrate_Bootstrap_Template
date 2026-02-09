import React from "react";

const Home = () => {
  return (
    <>
      <div>
        <header
          id="header"
          className="header d-flex align-items-center fixed-top"
        >
          <div className="container-fluid container-xl position-relative d-flex align-items-center">
            <a
              href="index.html"
              className="logo d-flex align-items-center me-auto"
            >
              {/* Uncomment the line below if you also wish to use an image logo */}
              {/* <img src="assets/img/logo.webp" alt=""> */}
              <h1 className="sitename">Craftivo</h1>
            </a>
            <nav id="navmenu" className="navmenu">
              <ul>
                <li>
                  <a href="#hero" className="active">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <a href="#resume">Resume</a>
                </li>
                <li>
                  <a href="#services">Services</a>
                </li>
                <li>
                  <a href="#portfolio">Portfolio</a>
                </li>
                <li className="dropdown">
                  <a href="#">
                    <span>Dropdown</span>{" "}
                    <i className="bi bi-chevron-down toggle-dropdown" />
                  </a>
                  <ul>
                    <li>
                      <a href="#">Dropdown 1</a>
                    </li>
                    <li className="dropdown">
                      <a href="#">
                        <span>Deep Dropdown</span>{" "}
                        <i className="bi bi-chevron-down toggle-dropdown" />
                      </a>
                      <ul>
                        <li>
                          <a href="#">Deep Dropdown 1</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 2</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 3</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 4</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 5</a>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <a href="#">Dropdown 2</a>
                    </li>
                    <li>
                      <a href="#">Dropdown 3</a>
                    </li>
                    <li>
                      <a href="#">Dropdown 4</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
              <i className="mobile-nav-toggle d-xl-none bi bi-list" />
            </nav>
            <a className="btn-getstarted" href="#about">
              Get Started
            </a>
          </div>
        </header>
        <main className="main">
          {/* Hero Section */}
          <section id="hero" className="hero section dark-background">
            <img
              src="assets/img/profile/profile-bg-5.webp"
              alt
              data-aos="fade-in"
            />
            <div className="container" data-aos="fade-up" data-aos-delay={100}>
              <div className="row justify-content-center">
                <div className="col-lg-8 text-center">
                  <h2>Hi, I'm Alex Morgan</h2>
                  <p>
                    I'm a{" "}
                    <span
                      className="typed"
                      data-typed-items="Designer, Developer, Freelancer, Photographer"
                    />
                    <span className="typed-cursor" aria-hidden="true" />
                  </p>
                  <div className="social-links">
                    <a href="#">
                      <i className="bi bi-twitter-x" />
                    </a>
                    <a href="#">
                      <i className="bi bi-facebook" />
                    </a>
                    <a href="#">
                      <i className="bi bi-instagram" />
                    </a>
                    <a href="#">
                      <i className="bi bi-linkedin" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* /Hero Section */}
          {/* About Section */}
          <section id="about" className="about section">
            {/* Section Title */}
            <div className="container section-title" data-aos="fade-up">
              <span className="subtitle">About Me</span>
              <h2>About Me</h2>
              <p>
                Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
                consectetur velit. Sed ut perspiciatis unde omnis iste natus
                error sit voluptatem accusantium doloremque laudantium totam rem
                aperiam
              </p>
            </div>
            {/* End Section Title */}
            <div className="container" data-aos="fade-up" data-aos-delay={100}>
              <div className="row gy-5">
                <div
                  className="col-lg-4"
                  data-aos="zoom-in"
                  data-aos-delay={150}
                >
                  <div className="profile-card">
                    <div className="profile-header">
                      <div className="profile-avatar">
                        <img
                          src="assets/img/profile/profile-square-3.webp"
                          className="img-fluid"
                          alt
                        />
                        <div className="status-indicator" />
                      </div>
                      <h3>Jordan Mitchell</h3>
                      <span className="role">Full Stack Developer</span>
                      <div className="rating">
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-fill" />
                        <i className="bi bi-star-half" />
                        <span>4.8</span>
                      </div>
                    </div>
                    <div className="profile-stats">
                      <div className="stat-item">
                        <h4>156</h4>
                        <p>Projects</p>
                      </div>
                      <div className="stat-item">
                        <h4>8+</h4>
                        <p>Years</p>
                      </div>
                      <div className="stat-item">
                        <h4>42</h4>
                        <p>Awards</p>
                      </div>
                    </div>
                    <div className="profile-actions">
                      <a href="#" className="btn-primary">
                        <i className="bi bi-download" /> Download CV
                      </a>
                      <a href="#" className="btn-secondary">
                        <i className="bi bi-envelope" /> Contact
                      </a>
                    </div>
                    <div className="social-connect">
                      <a href="#">
                        <i className="bi bi-linkedin" />
                      </a>
                      <a href="#">
                        <i className="bi bi-github" />
                      </a>
                      <a href="#">
                        <i className="bi bi-twitter" />
                      </a>
                      <a href="#">
                        <i className="bi bi-instagram" />
                      </a>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-8"
                  data-aos="fade-left"
                  data-aos-delay={200}
                >
                  <div className="content-wrapper">
                    <div className="bio-section">
                      <div className="section-tag">About Me</div>
                      <h2>Transforming Ideas into Digital Reality</h2>
                      <p>
                        At vero eos et accusamus et iusto odio dignissimos
                        ducimus qui blanditiis praesentium voluptatum deleniti
                        atque corrupti quos dolores et quas molestias excepturi
                        sint occaecati cupiditate non provident, similique sunt
                        in culpa qui officia deserunt mollitia animi.
                      </p>
                      <p>
                        Temporibus autem quibusdam et aut officiis debitis aut
                        rerum necessitatibus saepe eveniet ut et voluptates
                        repudiandae sint et molestiae non recusandae.
                      </p>
                    </div>
                    <div className="details-grid">
                      <div
                        className="detail-item"
                        data-aos="fade-up"
                        data-aos-delay={250}
                      >
                        <i className="bi bi-briefcase" />
                        <div className="detail-content">
                          <span>Experience</span>
                          <strong>8+ Years</strong>
                        </div>
                      </div>
                      <div
                        className="detail-item"
                        data-aos="fade-up"
                        data-aos-delay={300}
                      >
                        <i className="bi bi-mortarboard" />
                        <div className="detail-content">
                          <span>Degree</span>
                          <strong>Master of Science</strong>
                        </div>
                      </div>
                      <div
                        className="detail-item"
                        data-aos="fade-up"
                        data-aos-delay={350}
                      >
                        <i className="bi bi-geo-alt" />
                        <div className="detail-content">
                          <span>Based In</span>
                          <strong>Portland, OR</strong>
                        </div>
                      </div>
                      <div
                        className="detail-item"
                        data-aos="fade-up"
                        data-aos-delay={100}
                      >
                        <i className="bi bi-envelope" />
                        <div className="detail-content">
                          <span>Email</span>
                          <strong>contact@example.com</strong>
                        </div>
                      </div>
                      <div
                        className="detail-item"
                        data-aos="fade-up"
                        data-aos-delay={150}
                      >
                        <i className="bi bi-phone" />
                        <div className="detail-content">
                          <span>Phone</span>
                          <strong>+1 (555) 234-5678</strong>
                        </div>
                      </div>
                      <div
                        className="detail-item"
                        data-aos="fade-up"
                        data-aos-delay={200}
                      >
                        <i className="bi bi-calendar-check" />
                        <div className="detail-content">
                          <span>Availability</span>
                          <strong>Open to Work</strong>
                        </div>
                      </div>
                    </div>
                    <div
                      className="skills-showcase"
                      data-aos="fade-up"
                      data-aos-delay={250}
                    >
                      <div className="section-tag">Core Skills</div>
                      <h3>Technical Proficiency</h3>
                      <div className="skills-list skills-animation">
                        <div className="skill-item">
                          <div className="skill-info">
                            <span className="skill-name">
                              React &amp; Next.js
                            </span>
                            <span className="skill-percent">95%</span>
                          </div>
                          <div className="progress">
                            <div
                              className="progress-bar"
                              role="progressbar"
                              aria-valuenow={95}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            />
                          </div>
                        </div>
                        <div className="skill-item">
                          <div className="skill-info">
                            <span className="skill-name">
                              Node.js &amp; Express
                            </span>
                            <span className="skill-percent">90%</span>
                          </div>
                          <div className="progress">
                            <div
                              className="progress-bar"
                              role="progressbar"
                              aria-valuenow={90}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            />
                          </div>
                        </div>
                        <div className="skill-item">
                          <div className="skill-info">
                            <span className="skill-name">
                              UI/UX &amp; Figma
                            </span>
                            <span className="skill-percent">88%</span>
                          </div>
                          <div className="progress">
                            <div
                              className="progress-bar"
                              role="progressbar"
                              aria-valuenow={88}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            />
                          </div>
                        </div>
                        <div className="skill-item">
                          <div className="skill-info">
                            <span className="skill-name">
                              MongoDB &amp; PostgreSQL
                            </span>
                            <span className="skill-percent">85%</span>
                          </div>
                          <div className="progress">
                            <div
                              className="progress-bar"
                              role="progressbar"
                              aria-valuenow={85}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            />
                          </div>
                        </div>
                        <div className="skill-item">
                          <div className="skill-info">
                            <span className="skill-name">Docker &amp; AWS</span>
                            <span className="skill-percent">80%</span>
                          </div>
                          <div className="progress">
                            <div
                              className="progress-bar"
                              role="progressbar"
                              aria-valuenow={80}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* /About Section */}
          {/* Resume Section */}
          <section id="resume" className="resume section">
            {/* Section Title */}
            <div className="container section-title" data-aos="fade-up">
              <span className="subtitle">Resume</span>
              <h2>Resume</h2>
              <p>
                Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
                consectetur velit. Sed ut perspiciatis unde omnis iste natus
                error sit voluptatem accusantium doloremque laudantium totam rem
                aperiam
              </p>
            </div>
            {/* End Section Title */}
            <div className="container" data-aos="fade-up" data-aos-delay={100}>
              <div className="row gy-5">
                <div className="col-lg-6">
                  <div className="experience-section">
                    <div
                      className="section-header"
                      data-aos="fade-right"
                      data-aos-delay={200}
                    >
                      <div className="header-content">
                        <span className="section-badge">Experience</span>
                        <h2>Professional Journey</h2>
                        <p>
                          Lorem ipsum dolor sit amet consectetur adipisicing
                          elit sed do eiusmod tempor incididunt ut labore et
                          dolore magna aliqua.
                        </p>
                      </div>
                    </div>
                    <div className="experience-cards">
                      <div
                        className="exp-card featured"
                        data-aos="zoom-in"
                        data-aos-delay={300}
                      >
                        <div className="card-header">
                          <div className="company-logo">
                            <i className="bi bi-buildings" />
                          </div>
                          <div className="period-badge">Current</div>
                        </div>
                        <div className="card-body">
                          <h3>Senior Creative Director</h3>
                          <p className="company-name">
                            Digital Innovation Labs
                          </p>
                          <span className="duration">2023 - Present</span>
                          <p className="description">
                            Ut enim ad minim veniam quis nostrud exercitation
                            ullamco laboris nisi ut aliquip ex ea commodo
                            consequat duis aute.
                          </p>
                          <div className="skills-tags">
                            <span className="skill-tag">Leadership</span>
                            <span className="skill-tag">Strategy</span>
                            <span className="skill-tag">Innovation</span>
                          </div>
                        </div>
                      </div>
                      <div
                        className="exp-card"
                        data-aos="zoom-in"
                        data-aos-delay={350}
                      >
                        <div className="card-header">
                          <div className="company-logo">
                            <i className="bi bi-laptop" />
                          </div>
                        </div>
                        <div className="card-body">
                          <h3>Product Design Lead</h3>
                          <p className="company-name">TechForward Solutions</p>
                          <span className="duration">2020 - 2023</span>
                          <p className="description">
                            Sed ut perspiciatis unde omnis iste natus error sit
                            voluptatem accusantium doloremque laudantium totam
                            rem aperiam.
                          </p>
                        </div>
                      </div>
                      <div
                        className="exp-card"
                        data-aos="zoom-in"
                        data-aos-delay={400}
                      >
                        <div className="card-header">
                          <div className="company-logo">
                            <i className="bi bi-palette" />
                          </div>
                        </div>
                        <div className="card-body">
                          <h3>UX Designer</h3>
                          <p className="company-name">Creative Studio Inc</p>
                          <span className="duration">2017 - 2020</span>
                          <p className="description">
                            Excepteur sint occaecat cupidatat non proident sunt
                            in culpa qui officia deserunt mollit anim id est
                            laborum.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="education-section">
                    <div
                      className="section-header"
                      data-aos="fade-left"
                      data-aos-delay={200}
                    >
                      <div className="header-content">
                        <span className="section-badge">Education</span>
                        <h2>Academic Background</h2>
                        <p>
                          Quis autem vel eum iure reprehenderit qui in ea
                          voluptate velit esse quam nihil molestiae consequatur
                          vel illum.
                        </p>
                      </div>
                    </div>
                    <div
                      className="education-timeline"
                      data-aos="fade-left"
                      data-aos-delay={300}
                    >
                      <div className="timeline-track">
                        <div className="timeline-item">
                          <div className="timeline-marker">
                            <i className="bi bi-mortarboard-fill" />
                          </div>
                          <div className="timeline-content">
                            <div className="education-meta">
                              <span className="year-range">2015 - 2017</span>
                              <span className="degree-level">Masters</span>
                            </div>
                            <h4>Master of Design Innovation</h4>
                            <p className="institution">
                              Institute of Creative Arts
                            </p>
                            <p className="description">
                              Lorem ipsum dolor sit amet consectetur adipisicing
                              elit sed do eiusmod tempor incididunt ut labore.
                            </p>
                            <div className="achievement">
                              <i className="bi bi-award" />
                              <span>Summa Cum Laude</span>
                            </div>
                          </div>
                        </div>
                        <div className="timeline-item">
                          <div className="timeline-marker">
                            <i className="bi bi-book" />
                          </div>
                          <div className="timeline-content">
                            <div className="education-meta">
                              <span className="year-range">2011 - 2015</span>
                              <span className="degree-level">Bachelor</span>
                            </div>
                            <h4>Bachelor of Fine Arts</h4>
                            <p className="institution">
                              Creative Arts University
                            </p>
                            <p className="description">
                              Duis aute irure dolor in reprehenderit in
                              voluptate velit esse cillum dolore eu fugiat nulla
                              pariatur.
                            </p>
                          </div>
                        </div>
                        <div className="timeline-item">
                          <div className="timeline-marker">
                            <i className="bi bi-patch-check-fill" />
                          </div>
                          <div className="timeline-content">
                            <div className="education-meta">
                              <span className="year-range">2016 - 2023</span>
                              <span className="degree-level">Certificates</span>
                            </div>
                            <h4>Professional Certifications</h4>
                            <div className="certifications-list">
                              <div className="cert-item">
                                <span className="cert-name">
                                  Advanced UX Research
                                </span>
                                <span className="cert-year">2023</span>
                              </div>
                              <div className="cert-item">
                                <span className="cert-name">
                                  Design Leadership
                                </span>
                                <span className="cert-year">2022</span>
                              </div>
                              <div className="cert-item">
                                <span className="cert-name">
                                  Digital Strategy
                                </span>
                                <span className="cert-year">2021</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* /Resume Section */}
          {/* Services Section */}
          <section id="services" className="services section">
            {/* Section Title */}
            <div className="container section-title" data-aos="fade-up">
              <span className="subtitle">Services</span>
              <h2>Services</h2>
              <p>
                Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
                consectetur velit. Sed ut perspiciatis unde omnis iste natus
                error sit voluptatem accusantium doloremque laudantium totam rem
                aperiam
              </p>
            </div>
            {/* End Section Title */}
            <div className="container" data-aos="fade-up" data-aos-delay={100}>
              <div className="row gy-4">
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-delay={100}
                >
                  <div className="service-item">
                    <div className="icon-wrapper">
                      <i className="bi bi-palette" />
                    </div>
                    <h4>Brand Identity</h4>
                    <p>
                      Curabitur non nulla sit amet nisl tempus convallis quis ac
                      lectus vivamus magna.
                    </p>
                    <a href="service-details.html" className="read-more">
                      <span>Explore</span>
                      <i className="bi bi-arrow-right" />
                    </a>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-delay={200}
                >
                  <div className="service-item featured">
                    <div className="featured-tag">Featured</div>
                    <div className="icon-wrapper">
                      <i className="bi bi-layout-text-window-reverse" />
                    </div>
                    <h4>UI/UX Design</h4>
                    <p>
                      Vestibulum ac diam sit amet quam vehicula elementum sed
                      sit amet dui donec rutrum.
                    </p>
                    <a href="service-details.html" className="read-more">
                      <span>Explore</span>
                      <i className="bi bi-arrow-right" />
                    </a>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-delay={300}
                >
                  <div className="service-item">
                    <div className="icon-wrapper">
                      <i className="bi bi-code-slash" />
                    </div>
                    <h4>Development</h4>
                    <p>
                      Praesent sapien massa convallis a pellentesque nec egestas
                      non nisi cras ornare arcu.
                    </p>
                    <a href="service-details.html" className="read-more">
                      <span>Explore</span>
                      <i className="bi bi-arrow-right" />
                    </a>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-delay={400}
                >
                  <div className="service-item">
                    <div className="icon-wrapper">
                      <i className="bi bi-phone" />
                    </div>
                    <h4>Mobile Apps</h4>
                    <p>
                      Vivamus suscipit tortor eget felis porttitor volutpat
                      quisque velit nisi pretium ut lacinia.
                    </p>
                    <a href="service-details.html" className="read-more">
                      <span>Explore</span>
                      <i className="bi bi-arrow-right" />
                    </a>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-delay={100}
                >
                  <div className="service-item">
                    <div className="icon-wrapper">
                      <i className="bi bi-megaphone" />
                    </div>
                    <h4>Digital Marketing</h4>
                    <p>
                      Nulla porttitor accumsan tincidunt curabitur aliquet quam
                      id dui posuere blandit mauris.
                    </p>
                    <a href="service-details.html" className="read-more">
                      <span>Explore</span>
                      <i className="bi bi-arrow-right" />
                    </a>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-delay={200}
                >
                  <div className="service-item">
                    <div className="icon-wrapper">
                      <i className="bi bi-search" />
                    </div>
                    <h4>SEO Services</h4>
                    <p>
                      Pellentesque in ipsum id orci porta dapibus donec
                      sollicitudin molestie malesuada proin.
                    </p>
                    <a href="service-details.html" className="read-more">
                      <span>Explore</span>
                      <i className="bi bi-arrow-right" />
                    </a>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-delay={300}
                >
                  <div className="service-item">
                    <div className="icon-wrapper">
                      <i className="bi bi-graph-up-arrow" />
                    </div>
                    <h4>Analytics</h4>
                    <p>
                      Sed porttitor lectus nibh curabitur arcu erat accumsan id
                      imperdiet et porttitor at sem.
                    </p>
                    <a href="service-details.html" className="read-more">
                      <span>Explore</span>
                      <i className="bi bi-arrow-right" />
                    </a>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-delay={400}
                >
                  <div className="service-item">
                    <div className="icon-wrapper">
                      <i className="bi bi-shield-check" />
                    </div>
                    <h4>Security</h4>
                    <p>
                      Vivamus magna justo lacinia eget consectetur sed convallis
                      at tellus mauris blandit aliquet.
                    </p>
                    <a href="service-details.html" className="read-more">
                      <span>Explore</span>
                      <i className="bi bi-arrow-right" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="row mt-5">
                <div className="col-12" data-aos="fade-up" data-aos-delay={200}>
                  <div className="cta-box">
                    <div className="row align-items-center">
                      <div className="col-lg-8">
                        <h3>Transform Your Vision Into Reality</h3>
                        <p>
                          Partner with us to bring your ideas to life with
                          innovative solutions tailored to your needs
                        </p>
                      </div>
                      <div className="col-lg-4 text-lg-end text-center">
                        <a href="service-details.html" className="cta-btn">
                          Start Your Project
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* /Services Section */}
          {/* Portfolio Section */}
          <section id="portfolio" className="portfolio section">
            {/* Section Title */}
            <div className="container section-title" data-aos="fade-up">
              <span className="subtitle">Portfolio</span>
              <h2>Portfolio</h2>
              <p>
                Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
                consectetur velit. Sed ut perspiciatis unde omnis iste natus
                error sit voluptatem accusantium doloremque laudantium totam rem
                aperiam
              </p>
            </div>
            {/* End Section Title */}
            <div className="container" data-aos="fade-up" data-aos-delay={100}>
              <div
                className="isotope-layout"
                data-default-filter="*"
                data-layout="masonry"
                data-sort="original-order"
              >
                <ul
                  className="portfolio-filters isotope-filters"
                  data-aos="fade-up"
                  data-aos-delay={200}
                >
                  <li data-filter="*" className="filter-active">
                    All Work
                  </li>
                  <li data-filter=".filter-creative">Creative</li>
                  <li data-filter=".filter-digital">Digital</li>
                  <li data-filter=".filter-strategy">Strategy</li>
                  <li data-filter=".filter-development">Development</li>
                </ul>
                <div
                  className="row gy-4 isotope-container"
                  data-aos="fade-up"
                  data-aos-delay={300}
                >
                  <div className="col-lg-4 col-md-6 portfolio-item isotope-item filter-creative">
                    <div className="portfolio-card">
                      <div className="portfolio-image-container">
                        <img
                          src="assets/img/portfolio/portfolio-1.webp"
                          alt="Creative Project"
                          className="img-fluid"
                          loading="lazy"
                        />
                        <div className="portfolio-overlay">
                          <div className="portfolio-info">
                            <span className="project-category">
                              Creative Design
                            </span>
                            <h4>Visual Identity System</h4>
                          </div>
                          <div className="portfolio-actions">
                            <a
                              href="assets/img/portfolio/portfolio-1.webp"
                              className="glightbox portfolio-link"
                            >
                              <i className="bi bi-plus-lg" />
                            </a>
                            <a href="#" className="portfolio-details">
                              <i className="bi bi-arrow-right" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="portfolio-meta">
                        <div className="project-tags">
                          <span className="tag">Branding</span>
                          <span className="tag">Identity</span>
                        </div>
                        <div className="project-year">2024</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 portfolio-item isotope-item filter-digital">
                    <div className="portfolio-card">
                      <div className="portfolio-image-container">
                        <img
                          src="assets/img/portfolio/portfolio-2.webp"
                          alt="Digital Project"
                          className="img-fluid"
                          loading="lazy"
                        />
                        <div className="portfolio-overlay">
                          <div className="portfolio-info">
                            <span className="project-category">
                              Digital Experience
                            </span>
                            <h4>Interactive Web Platform</h4>
                          </div>
                          <div className="portfolio-actions">
                            <a
                              href="assets/img/portfolio/portfolio-2.webp"
                              className="glightbox portfolio-link"
                            >
                              <i className="bi bi-plus-lg" />
                            </a>
                            <a href="#" className="portfolio-details">
                              <i className="bi bi-arrow-right" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="portfolio-meta">
                        <div className="project-tags">
                          <span className="tag">Web Design</span>
                          <span className="tag">Development</span>
                        </div>
                        <div className="project-year">2024</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 portfolio-item isotope-item filter-strategy">
                    <div className="portfolio-card">
                      <div className="portfolio-image-container">
                        <img
                          src="assets/img/portfolio/portfolio-3.webp"
                          alt="Strategy Project"
                          className="img-fluid"
                          loading="lazy"
                        />
                        <div className="portfolio-overlay">
                          <div className="portfolio-info">
                            <span className="project-category">
                              Brand Strategy
                            </span>
                            <h4>Market Positioning</h4>
                          </div>
                          <div className="portfolio-actions">
                            <a
                              href="assets/img/portfolio/portfolio-3.webp"
                              className="glightbox portfolio-link"
                            >
                              <i className="bi bi-plus-lg" />
                            </a>
                            <a href="#" className="portfolio-details">
                              <i className="bi bi-arrow-right" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="portfolio-meta">
                        <div className="project-tags">
                          <span className="tag">Strategy</span>
                          <span className="tag">Consulting</span>
                        </div>
                        <div className="project-year">2023</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 portfolio-item isotope-item filter-development">
                    <div className="portfolio-card">
                      <div className="portfolio-image-container">
                        <img
                          src="assets/img/portfolio/portfolio-4.webp"
                          alt="Development Project"
                          className="img-fluid"
                          loading="lazy"
                        />
                        <div className="portfolio-overlay">
                          <div className="portfolio-info">
                            <span className="project-category">Full Stack</span>
                            <h4>Custom Application</h4>
                          </div>
                          <div className="portfolio-actions">
                            <a
                              href="assets/img/portfolio/portfolio-4.webp"
                              className="glightbox portfolio-link"
                            >
                              <i className="bi bi-plus-lg" />
                            </a>
                            <a href="#" className="portfolio-details">
                              <i className="bi bi-arrow-right" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="portfolio-meta">
                        <div className="project-tags">
                          <span className="tag">React</span>
                          <span className="tag">Node.js</span>
                        </div>
                        <div className="project-year">2024</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 portfolio-item isotope-item filter-creative">
                    <div className="portfolio-card">
                      <div className="portfolio-image-container">
                        <img
                          src="assets/img/portfolio/portfolio-5.webp"
                          alt="Creative Project"
                          className="img-fluid"
                          loading="lazy"
                        />
                        <div className="portfolio-overlay">
                          <div className="portfolio-info">
                            <span className="project-category">
                              Art Direction
                            </span>
                            <h4>Campaign Design</h4>
                          </div>
                          <div className="portfolio-actions">
                            <a
                              href="assets/img/portfolio/portfolio-5.webp"
                              className="glightbox portfolio-link"
                            >
                              <i className="bi bi-plus-lg" />
                            </a>
                            <a href="#" className="portfolio-details">
                              <i className="bi bi-arrow-right" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="portfolio-meta">
                        <div className="project-tags">
                          <span className="tag">Creative</span>
                          <span className="tag">Campaign</span>
                        </div>
                        <div className="project-year">2024</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 portfolio-item isotope-item filter-digital">
                    <div className="portfolio-card">
                      <div className="portfolio-image-container">
                        <img
                          src="assets/img/portfolio/portfolio-6.webp"
                          alt="Digital Project"
                          className="img-fluid"
                          loading="lazy"
                        />
                        <div className="portfolio-overlay">
                          <div className="portfolio-info">
                            <span className="project-category">
                              Digital Product
                            </span>
                            <h4>Mobile Experience</h4>
                          </div>
                          <div className="portfolio-actions">
                            <a
                              href="assets/img/portfolio/portfolio-6.webp"
                              className="glightbox portfolio-link"
                            >
                              <i className="bi bi-plus-lg" />
                            </a>
                            <a href="#" className="portfolio-details">
                              <i className="bi bi-arrow-right" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="portfolio-meta">
                        <div className="project-tags">
                          <span className="tag">Mobile</span>
                          <span className="tag">UI/UX</span>
                        </div>
                        <div className="project-year">2023</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="portfolio-bottom"
                data-aos="fade-up"
                data-aos-delay={400}
              >
                <div className="row align-items-center">
                  <div className="col-lg-8">
                    <h3>Like what you see?</h3>
                    <p>
                      Donec rutrum congue leo eget malesuada. Vivamus suscipit
                      tortor eget felis porttitor volutpat.
                    </p>
                  </div>
                  <div className="col-lg-4 text-lg-end">
                    <a href="#contact" className="btn btn-accent">
                      Let's Work Together
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* /Portfolio Section */}
          {/* Contact Section */}
          <section id="contact" className="contact section">
            {/* Section Title */}
            <div className="container section-title" data-aos="fade-up">
              <span className="subtitle">Contact</span>
              <h2>Contact</h2>
              <p>
                Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
                consectetur velit. Sed ut perspiciatis unde omnis iste natus
                error sit voluptatem accusantium doloremque laudantium totam rem
                aperiam
              </p>
            </div>
            {/* End Section Title */}
            <div className="container">
              <div className="row gy-4">
                <div className="col-lg-4">
                  <div className="info-item">
                    <div className="icon-wrapper">
                      <i className="bi bi-geo-alt" />
                    </div>
                    <div>
                      <h3>Address</h3>
                      <p>2847 Oak Street, San Francisco, CA 94102</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <div className="icon-wrapper">
                      <i className="bi bi-telephone" />
                    </div>
                    <div>
                      <h3>Call Me</h3>
                      <p>+1 (555) 234-5678</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <div className="icon-wrapper">
                      <i className="bi bi-envelope" />
                    </div>
                    <div>
                      <h3>Email Me</h3>
                      <p>alex@example.com</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-8">
                  <form
                    action="forms/contact.php"
                    method="post"
                    className="php-email-form"
                  >
                    <div className="row gy-4">
                      <div className="col-md-6">
                        <input
                          type="text"
                          name="name"
                          className="form-control"
                          placeholder="Your Name"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <input
                          type="email"
                          className="form-control"
                          name="email"
                          placeholder="Your Email"
                          required
                        />
                      </div>
                      <div className="col-md-12">
                        <input
                          type="text"
                          className="form-control"
                          name="subject"
                          placeholder="Subject"
                          required
                        />
                      </div>
                      <div className="col-md-12">
                        <textarea
                          className="form-control"
                          name="message"
                          rows={6}
                          placeholder="Message"
                          required
                          defaultValue={""}
                        />
                      </div>
                      <div className="col-md-12 text-center">
                        <div className="loading">Loading</div>
                        <div className="error-message" />
                        <div className="sent-message">
                          Your message has been sent. Thank you!
                        </div>
                        <button type="submit">Send Message</button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </section>
          {/* /Contact Section */}
        </main>
        <footer id="footer" className="footer">
          <div className="container footer-top">
            <div className="row gy-4">
              <div className="col-lg-5 col-md-12 footer-about">
                <a href="index.html" className="logo d-flex align-items-center">
                  <span className="sitename">Craftivo</span>
                </a>
                <p>
                  Cras fermentum odio eu feugiat lide par naso tierra. Justo
                  eget nada terra videa magna derita valies darta donna mare
                  fermentum iaculis eu non diam phasellus.
                </p>
                <div className="social-links d-flex mt-4">
                  <a href>
                    <i className="bi bi-twitter-x" />
                  </a>
                  <a href>
                    <i className="bi bi-facebook" />
                  </a>
                  <a href>
                    <i className="bi bi-instagram" />
                  </a>
                  <a href>
                    <i className="bi bi-linkedin" />
                  </a>
                </div>
              </div>
              <div className="col-lg-2 col-6 footer-links">
                <h4>Useful Links</h4>
                <ul>
                  <li>
                    <a href="#">Home</a>
                  </li>
                  <li>
                    <a href="#">About us</a>
                  </li>
                  <li>
                    <a href="#">Services</a>
                  </li>
                  <li>
                    <a href="#">Terms of service</a>
                  </li>
                  <li>
                    <a href="#">Privacy policy</a>
                  </li>
                </ul>
              </div>
              <div className="col-lg-2 col-6 footer-links">
                <h4>Our Services</h4>
                <ul>
                  <li>
                    <a href="#">Web Design</a>
                  </li>
                  <li>
                    <a href="#">Web Development</a>
                  </li>
                  <li>
                    <a href="#">Product Management</a>
                  </li>
                  <li>
                    <a href="#">Marketing</a>
                  </li>
                  <li>
                    <a href="#">Graphic Design</a>
                  </li>
                </ul>
              </div>
              <div className="col-lg-3 col-md-12 footer-contact text-center text-md-start">
                <h4>Contact Us</h4>
                <p>A108 Adam Street</p>
                <p>New York, NY 535022</p>
                <p>United States</p>
                <p className="mt-4">
                  <strong>Phone:</strong> <span>+1 5589 55488 55</span>
                </p>
                <p>
                  <strong>Email:</strong> <span>info@example.com</span>
                </p>
              </div>
            </div>
          </div>
          <div className="container copyright text-center mt-4">
            <p>
              © <span>Copyright</span>{" "}
              <strong className="px-1 sitename">Craftivo</strong>{" "}
              <span>All Rights Reserved</span>
            </p>
            <div className="credits">
              {/* All the links in the footer should remain intact. */}
              {/* You can delete the links only if you've purchased the pro version. */}
              {/* Licensing information: https://bootstrapmade.com/license/ */}
              {/* Purchase the pro version with working PHP/AJAX contact form: [buy-url] */}
              Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a>{" "}
              | <a href="https://bootstrapmade.com/tools/">DevTools</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Home;
