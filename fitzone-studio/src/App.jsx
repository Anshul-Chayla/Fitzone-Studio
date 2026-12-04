import { useState } from "react";
import "./App.css";
import heroImage from "./assets/hero-gym.jpg";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        FIT<span>ZONE</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#membership">Membership</a>
        <a href="#trainers">Trainers</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-button">
        Join Now
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow">YOUR FITNESS. YOUR FUTURE.</p>

        <h1>
          BUILD YOUR
          <br />
          <span>STRONGER</span>
          <br />
          SELF.
        </h1>

        <p className="hero-description">
          Transform your body, challenge your limits and become the strongest
          version of yourself.
        </p>

        <div className="hero-actions">
          <a href="#membership" className="primary-button">
            Explore Membership
          </a>

          <a href="#about" className="secondary-button">
            Discover FitZone
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>01</strong>
            <span>YOUR JOURNEY</span>
          </div>
          <div>
            <strong>02</strong>
            <span>YOUR STRENGTH</span>
          </div>
          <div>
            <strong>03</strong>
            <span>YOUR RESULTS</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-image-placeholder">
          <img src={heroImage} alt="Athlete training at FitZone Studio" />
        </div>
        <div className="floating-label">TRAIN HARD. LIVE STRONG.</div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <p className="eyebrow">MORE THAN JUST A GYM</p>

        <h2>
          BUILT FOR
          <br />
          <span>YOUR BEST.</span>
        </h2>

        <p className="about-description">
          At FitZone Studio, we believe fitness is a lifestyle. Our goal is to
          help you build strength, confidence, and healthy habits in a
          motivating environment.
        </p>

        <a href="#membership" className="primary-button">
          FIND YOUR PLAN
        </a>
      </div>

      <div className="about-highlights">
        <div className="highlight-card">
          <span>01</span>
          <h3>MODERN EQUIPMENT</h3>
          <p>Train with quality equipment designed for your progress.</p>
        </div>

        <div className="highlight-card">
          <span>02</span>
          <h3>EXPERT TRAINERS</h3>
          <p>Get guidance and motivation throughout your journey.</p>
        </div>

        <div className="highlight-card">
          <span>03</span>
          <h3>SUPPORTIVE COMMUNITY</h3>
          <p>Stay motivated in an environment that pushes you forward.</p>
        </div>
      </div>
    </section>
  );
}

function Membership() {
  const plans = [
    {
      name: "BASIC",
      price: "29",
      period: "month",
      features: [
        "Access to gym equipment",
        "Locker room access",
        "Basic fitness assessment",
        "Standard support",
      ],
    },
    {
      name: "PRO",
      price: "49",
      period: "month",
      popular: true,
      features: [
        "Everything in Basic",
        "Group fitness classes",
        "Personalized workout plan",
        "Priority support",
      ],
    },
    {
      name: "ELITE",
      price: "79",
      period: "month",
      features: [
        "Everything in Pro",
        "Personal training sessions",
        "Nutrition guidance",
        "Premium member benefits",
      ],
    },
  ];

  return (
    <section className="membership" id="membership">
      <div className="membership-heading">
        <p className="eyebrow">CHOOSE YOUR JOURNEY</p>
        <h2>
          MEMBERSHIP <span>PLANS.</span>
        </h2>
        <p>
          Find the right plan for your goals and start building a stronger
          version of yourself.
        </p>
      </div>

      <div className="membership-grid">
        {plans.map((plan) => (
          <div
            className={`plan-card ${plan.popular ? "popular" : ""}`}
            key={plan.name}
          >
            {plan.popular && <div className="popular-label">MOST POPULAR</div>}

            <h3>{plan.name}</h3>

            <div className="plan-price">
              <span>$</span>
              {plan.price}
              <small>/{plan.period}</small>
            </div>

            <div className="plan-divider" />

            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <span>✓</span> {feature}
                </li>
              ))}
            </ul>

            <a href="#contact" className="plan-button">
              CHOOSE PLAN
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Trainers() {
  const trainers = [
    {
      name: "ALEX MORGAN",
      role: "STRENGTH COACH",
      experience: "8 YEARS EXPERIENCE",
      image:
        "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=700",
    },
    {
      name: "SARAH WILLIAMS",
      role: "FITNESS TRAINER",
      experience: "6 YEARS EXPERIENCE",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700",
    },
    {
      name: "JAMES CARTER",
      role: "PERSONAL TRAINER",
      experience: "5 YEARS EXPERIENCE",
      image:
        "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700",
    },
  ];

  return (
    <section className="trainers" id="trainers">
      <div className="trainers-heading">
        <p className="eyebrow">MEET THE TEAM</p>
        <h2>
          EXPERTS BEHIND <span>YOUR SUCCESS.</span>
        </h2>
        <p>Meet the people who will help you push beyond your limits.</p>
      </div>

      <div className="trainers-grid">
        {trainers.map((trainer) => (
          <article className="trainer-card" key={trainer.name}>
            <div className="trainer-image">
              <img src={trainer.image} alt={trainer.name} />
              <span>{trainer.experience}</span>
            </div>

            <div className="trainer-info">
              <p>{trainer.role}</p>
              <h3>{trainer.name}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


function Contact() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();

    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mbgyrbyk", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <p className="eyebrow">TAKE THE FIRST STEP</p>

        <h2>
          START YOUR
          <br />
          <span>TRANSFORMATION.</span>
        </h2>

        <p>
          Ready to become stronger? Book your free trial and experience FitZone
          Studio.
        </p>

        <div className="contact-details">
          <div>
            <span>LOCATION</span>
            <strong>New York, USA</strong>
          </div>
          <div>
            <span>EMAIL</span>
            <strong>hello@fitzonestudio.com</strong>
          </div>
          <div>
            <span>PHONE</span>
            <strong>+1 212 555 0198</strong>
          </div>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <h3>BOOK YOUR FREE TRIAL</h3>

        <label htmlFor="name">Your Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          required
        />

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          required
        />

        <label htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="Enter your phone number"
          required
        />

        <label htmlFor="plan">Interested In</label>
        <select id="plan" name="plan" defaultValue="" required>
          <option value="" disabled>
            Select a membership plan
          </option>
          <option value="Basic">Basic</option>
          <option value="Pro">Pro</option>
          <option value="Elite">Elite</option>
          <option value="Free Trial">Free Trial Only</option>
        </select>

        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          name="message"
          rows="4"
          placeholder="Tell us about your fitness goals..."
        />

        <button
          type="submit"
          className="form-button"
          disabled={status === "sending"}
        >
          {status === "sending" ? "SENDING..." : "REQUEST FREE TRIAL"}
        </button>

        {status === "success" && (
          <p className="form-success">
            Thank you! Your request has been submitted.
          </p>
        )}

        {status === "error" && (
          <p className="form-error">Submission failed. Please try again.</p>
        )}

        <p className="form-note">We'll be in touch to confirm your request.</p>
      </form>
    </section>
  );
}


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="logo">
            FIT<span>ZONE</span>
          </a>

          <p>
            Build strength. Build confidence. Become the strongest version of
            yourself.
          </p>
        </div>

        <div className="footer-links">
          <h4>QUICK LINKS</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#membership">Membership</a>
          <a href="#trainers">Trainers</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h4>GET IN TOUCH</h4>
          <a href="mailto:hello@fitzonestudio.com">Email Us</a>
          <a href="tel:+12125550198">Call Us</a>
          <a href="#contact">Book a Free Trial</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FitZone Studio. All rights reserved.</p>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  const phoneNumber = "12125550198";
  const message = encodeURIComponent(
    "Hi FitZone Studio! I would like to know more about your membership plans.",
  );

  return (
    <a
      className="whatsapp-button"
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FitZone Studio on WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        width="27"
        height="27"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 .5A15.4 15.4 0 0 0 2.7 23.7L.6 31.4l7.9-2.1A15.5 15.5 0 1 0 16 .5Zm0 28.2c-2.4 0-4.7-.6-6.7-1.9l-.5-.3-4.7 1.2 1.3-4.6-.3-.5A12.8 12.8 0 1 1 16 28.7Zm7-9.6c-.4-.2-2.3-1.1-2.7-1.2-.4-.1-.6-.2-.9.2-.3.4-1 1.2-1.2 1.4-.2.3-.4.3-.8.1-.4-.2-1.7-.6-3.2-2-1.2-1-2-2.3-2.2-2.7-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.3 0-.5 0-.7-.1-.2-.9-2.1-1.3-2.8-.3-.7-.7-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.4 1.3-1.4 3.2s1.4 3.7 1.6 4c.2.3 2.8 4.3 6.8 6 .9.4 1.7.7 2.3.8 1 .3 1.8.2 2.5.1.8-.1 2.3-.9 2.6-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.5Z" />
      </svg>
    </a>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Membership />
        <Trainers />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
