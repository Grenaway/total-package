
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <header className="header">
        <div className="brand">
          <span className="brand-name">Corianos</span>
          <span className="brand-subtitle">Cleaning Service</span>
        </div>

        <nav>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#results">Our Work</a>
          <a href="tel:+18149254406" className="button">
            Call Us
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            A little help goes a long way
          </span>

          <h1>Life gets busy. We're here to help.</h1>

          <p>
            Between work, kids and everyday life, keeping up
            with the house isn't always easy. Let us give you
            one less thing to worry about.
          </p>

          <div className="price">
            $20 <span>per hour, per cleaner</span>
          </div>

          <div className="actions">
            <a href="tel:+18149254406" className="button">
              Call to Schedule
            </a>

            <a href="sms:+18149254406" className="button-outline">
              Send a Text
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <Image
            src="/images/owner.jpg"
            alt="Owner of Corianos Cleaning Service"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 40vw"
          />
        </div>
      </section>

      <section id="about" className="about">
        <span className="eyebrow">A personal touch</span>

        <h2>A little about me</h2>

        <p>
          I enjoy helping people and take pride in a job
          well done. I believe everyone deserves a clean,
          comfortable home at an affordable price.
        </p>

        <p>
          I treat every home with care and respect,
          just as I would my own.
        </p>
      </section>

      <section id="services" className="services">
        <span className="eyebrow">Here to make life easier</span>
        <h2>A fresh start for your home.</h2>

        <div className="service-grid">
          <article className="service-card">
            <h3>Everyday Cleaning</h3>
            <p>
              A helping hand with keeping your home fresh,
              tidy and comfortable.
            </p>
          </article>

          <article className="service-card">
            <h3>Deep Cleaning</h3>
            <p>
              Extra attention to the areas of your home
              that need a little more care.
            </p>
          </article>

          <article className="service-card">
            <h3>Move-In &amp; Move-Out</h3>
            <p>
              Helping you get your home ready for
              a fresh beginning.
            </p>
          </article>
        </div>
      </section>

      <section id="results" className="results">
        <span className="eyebrow">Real work. Real results.</span>
        <h2>See the difference.</h2>

        <div className="video-grid">
          <article className="video-card">
            <h3>Before</h3>
            <video controls playsInline preload="metadata">
              <source src="/videos/before.mp4" type="video/mp4" />
              Your browser does not support video playback.
            </video>
          </article>

          <article className="video-card">
            <h3>After</h3>
            <video controls playsInline preload="metadata">
              <source src="/videos/after.mp4" type="video/mp4" />
              Your browser does not support video playback.
            </video>
          </article>
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>From our home to yours.</h2>

        <p>
          Affordable cleaning. Honest work. A personal touch.
        </p>

        <div className="contact-price">
          $20 per hour, per cleaner
        </div>

        <a className="phone" href="tel:+18149254406">
          (814) 925-4406
        </a>

        <div className="actions">
          <a href="tel:+18149254406" className="button">
            Give Us a Call
          </a>

          <a href="sms:+18149254406" className="button-outline">
            Send a Text
          </a>
        </div>
      </section>

      <footer>
        Corianos Cleaning Service · Cleaning with care
      </footer>
    </main>
  );
}
