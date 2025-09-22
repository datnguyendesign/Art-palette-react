// src/pages/About.tsx
import React from "react";

export default function About() {
  return (
    <div>
      {/* Title */}
      <div className="title-about">
        <h1>About Us</h1>
      </div>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <div className="box b1">
            <img src="src/assets/images/img7.jpg" alt="" />
          </div>

          <div className="box b2">
            <h2>Art palette</h2>
            <p>
              Is a product of Noodle Team, providing a creative space for artist,
              photographer,src.
            </p>
          </div>

          <div className="box b3">
            <h2>Sharing</h2>
            <p>
              Upload your art work, photos and more Share your ideas by making your
              own feed.
            </p>
          </div>

          <div className="box b4">
            <img src="src/assets/images/Llucia _ Photos-1.png" alt="" />
          </div>

          <div className="box b5">
            <img src="src/assets/images/img14.jpg" alt="" />
          </div>

          <div className="box b6">
            <h2>Inspiration</h2>
            <p>Find your inspiration by discovering artwork on the platform.</p>
          </div>

          <div className="box b7">
            <h2>Free download Image</h2>
            <p>
              High resolution image downloading, try our pro subscription to get the
              original resolution
            </p>
          </div>

          <div className="box b8">
            <img
              src="src/assets/images/How to Grow and Care for Snowdrop Flower.jpg"
              alt=""
            />
            <img
              src="src/assets/images/How to Grow and Care for Snowdrop Flower.jpg"
              alt=""
            />
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="problems">
        <div className="container">
          <div className="contents">
            <div className="title">
              <h2>Common problems</h2>
            </div>

            <div className="content">
              <h3>How to buy subscription?</h3>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quibusdam
                obcaecati expedita voluptates dolore natus maiores? Voluptas
                quibusdam expedita, voluptatibus excepturi mollitia, provident nulla
                vero natus explicabo atque, minus molestiae. Officiis?
              </p>
            </div>

            <div className="content">
              <h3>Sign up/Log in problem.</h3>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Amet
                officia laboriosam, ex doloremque rem delectus necessitatibus
                aspernatur labore iure dolores molestiae fugit qui? Est ducimus
                cupiditate quam. Sint incidunt voluptatem tempora dolore nisi minima
                facere vero quidem doloribus maiores deleniti ratione in delectus
                mollitia vel labore nesciunt, cumque saepe natus!
              </p>
            </div>

            <div className="content">
              <h3>Service</h3>
              <p>
                Contact us by the phone number: <a href="#">032xxxxx</a>, or send us
                email via: <a href="#">acvvsddf@artpalette.com</a>
              </p>
            </div>
          </div>

          <div className="image">
            <img
              src="src/assets/images/woman-with-headphones-and-microphone-with-computer-contact-us-customer-service-assistant-support-call-center-concept-cartoon-illustration-in-flat-style-vector.jpg"
              alt=""
            />
          </div>
        </div>
      </section>
    </div>
  );
}
