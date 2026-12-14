import { ContactForm } from "./_components/contact-form";
import { Faq } from "./_components/faq";
import { PageEffects } from "./_components/page-effects";
import { Pricing } from "./_components/pricing";
import { SiteHeader } from "./_components/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="home">
          <div className="wrap hero-grid">
            <div className="reveal">
              <div className="eyebrow">NEXORA WEBTECH &nbsp; / &nbsp; DIGITAL STUDIO 01</div>
              <h1>
                Ideas deserve to become <em>extraordinary.</em>
              </h1>
              <p className="hero-copy">
                We design and develop thoughtful digital experiences, powerful websites and technology that help businesses move forward.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#contact">
                  Start a project <span>↗</span>
                </a>
                <a className="btn light" href="#work">
                  Explore our work ↓
                </a>
              </div>
              <div className="hero-note">
                <span className="dot"></span> Design · Development · Technology
              </div>
            </div>
            <div className="artboard reveal">
              <div className="blob"></div>
              <div className="paper-card main-art">
                <div>
                  <div className="eyebrow">A LITTLE CREATIVE THINKING</div>
                  <div className="bigN">N.</div>
                </div>
                <div>
                  <strong>Make your next move digital.</strong>
                  <br />
                  <small>
                    Thoughtful technology.
                    <br />
                    Built for what&apos;s next.
                  </small>
                </div>
              </div>
              <div className="sticker">
                ideas
                <br />
                into impact ✳
              </div>
              <div className="paper-card mini-card mini-one">
                DESIGN
                <br />
                WITH PURPOSE ↗
              </div>
              <div className="paper-card mini-card mini-two">
                BUILT TO
                <br />
                MOVE YOU
              </div>
              <div className="scribble">good things start here!</div>
            </div>
          </div>
        </section>

        <div className="ticker">
          <span>
            CREATIVE THINKING <b>✳</b> CLEAR DESIGN <b>✳</b> SMART DEVELOPMENT <b>✳</b> DIGITAL EXPERIENCES <b>✳</b> CREATIVE THINKING <b>✳</b>{" "}
            CLEAR DESIGN <b>✳</b>
          </span>
        </div>

        <section className="section intro" id="about">
          <div className="wrap intro-grid">
            <div className="intro-stamp reveal">
              A CREATIVE
              <br />
              TECH STUDIO
              <br />✳ EST. WITH IDEAS ✳
            </div>
            <div className="reveal">
              <div className="eyebrow">A LITTLE ABOUT NEXORA / 02</div>
              <h2>More than just digital services.</h2>
              <p>
                Nexora brings design, development and thoughtful problem-solving together to create useful digital products. From a first
                website to a custom online platform, we focus on making technology feel clear, useful and beautifully considered.
              </p>
              <span className="hand">Thoughtful by design. Practical by nature.</span>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <div className="eyebrow">WHAT WE CAN CREATE / 03</div>
                <h2>
                  Good ideas need
                  <br />
                  good digital homes.
                </h2>
              </div>
              <p>Four focused services. One creative approach: understand the need, shape the idea, then build it with care.</p>
            </div>
            <div className="services-grid">
              <a className="service-card reveal" href="#contact">
                <div className="service-icon">▧</div>
                <span className="num">01 / BUILD</span>
                <h3>Website Development</h3>
                <p>Responsive, professional websites that represent your business and its goals.</p>
                <span className="arrow">Explore service ↗</span>
              </a>
              <a className="service-card reveal" href="#contact">
                <div className="service-icon">⌘</div>
                <span className="num">02 / CREATE</span>
                <h3>Web Application Development</h3>
                <p>Interactive web software with custom features, dashboards and data handling.</p>
                <span className="arrow">Explore service ↗</span>
              </a>
              <a className="service-card reveal" href="#contact">
                <div className="service-icon">✳</div>
                <span className="num">03 / IMAGINE</span>
                <h3>UI/UX Design</h3>
                <p>Thoughtful interfaces and experiences that make digital products easier to use.</p>
                <span className="arrow">Explore service ↗</span>
              </a>
              <a className="service-card reveal" href="#contact">
                <div className="service-icon">◇</div>
                <span className="num">04 / SELL</span>
                <h3>E-commerce Development</h3>
                <p>Online stores to present products, manage orders and support your customers.</p>
                <span className="arrow">Explore service ↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section work" id="work">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <div className="eyebrow">SELECTED WORK / 04</div>
                <h2>
                  Made with curiosity.
                  <br />
                  Built with purpose.
                </h2>
              </div>
              <p>A glimpse of the kind of digital experiences Nexora can create. These are concept previews, not client projects.</p>
            </div>
            <div className="work-grid">
              <article className="project reveal">
                <div className="project-art one">
                  <div className="mock-window">
                    <div className="mock-top">
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>
                    <div className="eyebrow">STUDIO / CONCEPT</div>
                    <div style={{ font: "700 1.8rem var(--serif)", maxWidth: 220 }}>A clearer way to grow.</div>
                    <div className="mock-line"></div>
                    <div className="mock-line" style={{ width: "35%" }}></div>
                    <div className="mock-hero"></div>
                    <div className="mock-tiles">
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>
                  </div>
                </div>
                <div className="project-info">
                  <div>
                    <div className="eyebrow">CONCEPT WEBSITE</div>
                    <h3>North Studio</h3>
                    <p>Brand-led business website direction</p>
                  </div>
                  <span className="tag">Web design</span>
                </div>
              </article>
              <article className="project reveal">
                <div className="project-art two">
                  <div className="mock-window" style={{ transform: "rotate(3deg)" }}>
                    <div className="mock-top">
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>
                    <div className="eyebrow">SHOP / CONCEPT</div>
                    <div style={{ font: "700 1.8rem var(--serif)" }}>Objects with a story.</div>
                    <div className="mock-hero" style={{ background: "var(--peach)", height: 85 }}></div>
                    <div className="mock-tiles">
                      <i style={{ background: "var(--lav)" }}></i>
                      <i style={{ background: "var(--blue)" }}></i>
                      <i style={{ background: "var(--sage)" }}></i>
                    </div>
                  </div>
                </div>
                <div className="project-info">
                  <div>
                    <div className="eyebrow">CONCEPT STORE</div>
                    <h3>Sunday Objects</h3>
                    <p>Editorial e-commerce direction</p>
                  </div>
                  <span className="tag">E-commerce</span>
                </div>
              </article>
            </div>
            <div className="note-box">
              ✳ Portfolio note: These visual samples demonstrate creative direction only. Real client projects, screenshots, technologies
              and verified outcomes can be added here as the studio completes them.
            </div>
          </div>
        </section>

        <section className="section" id="process">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <div className="eyebrow">THE WAY WE WORK / 05</div>
                <h2>
                  From first thought
                  <br />
                  to finished thing.
                </h2>
              </div>
              <p>A clear process keeps everyone aligned and helps turn a big idea into manageable steps.</p>
            </div>
            <div className="process-grid">
              {[
                ["01", "Discover", "Understand your goals, audience, needs and challenges."],
                ["02", "Plan", "Agree on the scope, features, priorities and timeline."],
                ["03", "Design", "Shape the structure and visual experience before building."],
                ["04", "Develop", "Build the product with responsive layouts and useful features."],
                ["05", "Test", "Check usability, performance and functionality, then refine."],
                ["06", "Launch", "Prepare the finished project for delivery and agreed support."],
              ].map(([num, title, text]) => (
                <div key={num} className="step reveal">
                  <div className="stepnum">{num}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section why">
          <div className="wrap why-grid">
            <div className="reveal">
              <div className="eyebrow">WHY NEXORA / 06</div>
              <h2>Good work is a mix of imagination and intention.</h2>
              <p>
                We believe technology should solve real problems and feel good to use. That means listening closely, communicating clearly
                and caring about the details.
              </p>
              <a className="btn" href="#contact">
                Let&apos;s talk about your idea ↗
              </a>
            </div>
            <div className="value-list reveal">
              {[
                ["01 / Think", "Creativity with purpose"],
                ["02 / Share", "Clear communication"],
                ["03 / Make", "Careful craftsmanship"],
                ["04 / Improve", "Continuous learning"],
                ["05 / Work", "Real collaboration"],
                ["06 / Deliver", "Quality and responsibility"],
              ].map(([label, text]) => (
                <div key={label} className="value">
                  <span>{label}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section pricing" id="pricing">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <div className="eyebrow">SIMPLE STARTING POINTS / 07</div>
                <h2>
                  Choose a starting point.
                  <br />
                  We&apos;ll shape the details.
                </h2>
              </div>
              <p>Explore example starting prices. Final quotes depend on the features, scope and complexity of each project.</p>
            </div>
            <Pricing />
            <p className="pricing-foot">
              Prices shown are proposed examples from the supplied brief, not confirmed offers. Domain registration, hosting, paid
              third-party services and additional maintenance are separate unless agreed in writing. Delivery estimates and support
              arrangements are confirmed after project discovery.
            </p>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <div className="eyebrow">GOOD QUESTIONS / 08</div>
                <h2>
                  A few things you
                  <br />
                  might be wondering.
                </h2>
              </div>
              <p>Clear answers help make a good project even better. Specific arrangements are confirmed during the project discussion.</p>
            </div>
            <Faq />
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="wrap contact-grid">
            <div className="contact-copy reveal">
              <div className="eyebrow">YOUR IDEA STARTS HERE / 09</div>
              <h2>Have an idea worth building?</h2>
              <p>
                Tell us a little about what you&apos;re imagining. Share the big picture, the small details, or even just the problem you
                want to solve.
              </p>
              <div className="hand">Let&apos;s make it happen. ↗</div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-top">
            <div>
              <a className="brand" href="#home">
                <span className="brand-mark">N</span> nexora.
              </a>
              <p>Make your next move digital. Thoughtful technology, built for what&apos;s next.</p>
              <span className="hand" style={{ color: "var(--peach)" }}>
                Ideas deserve a good home.
              </span>
            </div>
            <div>
              <h4>Explore</h4>
              <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#services">Services</a>
                <a href="#pricing">Pricing</a>
                <a href="#work">Our Work</a>
              </div>
            </div>
            <div>
              <h4>Company</h4>
              <div className="footer-links">
                <a href="#about">About</a>
                <a href="#process">How we work</a>
                <a href="#faq">FAQ</a>
                <a href="#contact">Contact</a>
              </div>
            </div>
            <div>
              <h4>Let&apos;s connect</h4>
              <div className="footer-links">
                <a href="#contact">Start a project ↗</a>
                <span>Official email: add your email</span>
                <span>Social links: add your profiles</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © <span id="year"></span> Nexora WebTech. All rights reserved.
            </span>
            <span>Made with curiosity &amp; care ✳</span>
          </div>
        </div>
      </footer>
      <PageEffects />
    </>
  );
}
