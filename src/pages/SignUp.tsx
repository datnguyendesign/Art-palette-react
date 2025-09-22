import React from "react";
import "../assets/css/style.css";

const SignUp: React.FC = () => {
  return (
    <>
      {/* section background sign up */}
      <section className="background_sign-up">
        <div className="container">
          <div className="box tall">
            <img src="/src/assets/images/Koki Ikegami on Twitter.jpg" alt="" />
          </div>
          <div className="box tall">
            <img src="/src/assets/images/Thierry Gauthier on Twitter _ Flower background iphone, Pink flowers wallpaper, Cherry blossom wallpaper.jpg" alt="" />
          </div>
          <div className="box big">
            <img src="/src/assets/images/flower.jpg" alt="" />
          </div>
          <div className="box tall">
            <img src="/src/assets/images/Photos of world's most beautiful landscapes look they're from dreams.png" alt="" />
          </div>
          <div className="box wide">
            <img src="/src/assets/images/img1-1.png" alt="" />
          </div>
          <div className="box tall">
            <img src="/src/assets/images/Cherry Blossom Riverside Retreat.png" alt="" />
          </div>
          <div className="box tall">
            <img src="/src/assets/images/Pin de Alisson Pinheiro em Wallpapers _ Wallpaper pisicodelico, Imagem de fundo para iphone, Wallpapers bonitos.jpg" alt="" />
          </div>
          <div className="box wide">
            <img src="/src/assets/images/pinterest-babygirls.jpg" alt="" />
          </div>
          <div className="box tall">
            <img src="/src/assets/images/Warm, Loving, Elegant Skincare Brand & Logo Design The Lasting Creative.jpg" alt="" />
          </div>
          <div className="box tall">
            <img src="/src/assets/images/Stuff.jpg" alt="" />
          </div>
          <div className="box tall">
            <img src="/src/assets/images/18-Year-Old Creates Surreal Artworks to Express Emotions (1).jpg" alt="" />
          </div>
          <div className="box tall">
            <img src="/src/assets/images/14 Destinations to Visit and See Gorgeous Spring Flowers.jpg" alt="" />
          </div>
          <div className="box tall">
            <img src="/src/assets/images/AstroBank commercial illustrations-1.png" alt="" />
          </div>
          <div className="box tall">
            <img src="/src/assets/images/download.jpg" alt="" />
          </div>
          <div className="box tall">
            <img src="/src/assets/images/Landscape [7] - Moonlight Mountain by ncoll36 on DeviantArt.jpg" alt="" />
          </div>
          <div className="box big">
            <img src="/src/assets/images/pexels-ezra-comeau-2387418.jpg" alt="" />
          </div>
          <div className="box wide">
            <img src="/src/assets/images/Surreal Feminist Paintings Ponder the Meaning of Life.jpg" alt="" />
          </div>
        </div>
      </section>

      {/* section sign up form */}
      <section className="form_sign-up">
        <div className="container">
          <div className="title">
            <h1>Art Palette</h1>
          </div>

          <div className="box-email">
            <label htmlFor="email">Email</label>
            <input type="text" name="email" placeholder="Email address" />
          </div>

          <div className="box-pw">
            <label htmlFor="password">Password</label>
            <input type="password" name="password" placeholder="Password" />
          </div>

          <div className="box-name">
            <label htmlFor="name">Username</label>
            <input type="text" name="name" id="name" placeholder="Username" />
          </div>

          <div className="box-dob">
            <label htmlFor="birthday">Date of birth</label>
            <input type="date" name="birthday" />
          </div>

          <div className="box-check">
            <div className="checkbox">
              <input type="checkbox" id="cbx2" style={{ display: "none" }} />
              <label htmlFor="cbx2" className="check">
                <svg width="18px" height="18px" viewBox="0 0 18 18">
                  <path d="M 1 9 L 1 9 c 0 -5 3 -8 8 -8 L 9 1 C 14 1 17 5 17 9 L 17 9 c 0 4 -4 8 -8 8 L 9 17 C 5 17 1 14 1 9 L 1 9 Z"></path>
                  <polyline points="1 9 7 14 15 4"></polyline>
                </svg>
              </label>
            </div>
            <p>
              By continuing, you agree to Art Palette Company’s{" "}
              <a href="#">Terms of Use</a> and{" "}
              <a href="#">Privacy Policy</a>.
            </p>
          </div>

          <div className="box-btn">
            <a href="homepage_index.html">Sign up</a>
          </div>

          <div className="box-others">
            <div className="para">
              <p>Or continue with</p>
            </div>
            <div className="links">
              <a href="#" className="fa-brands fa-square-facebook"></a>
              <a href="#">
                {/* Google Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="705.6" height="720" viewBox="0 0 186.69 190.5">
                  <g transform="translate(1184.583 765.171)">
                    <path d="M-1089.333-687.239v36.888h51.262c-2.251 11.863-9.006 21.908-19.137 28.662l30.913 23.986c18.011-16.625 28.402-41.044 28.402-70.052 0-6.754-.606-13.249-1.732-19.483z" fill="#4285f4"/>
                    <path d="M-1142.714-651.791l-6.972 5.337-24.679 19.223c15.673 31.086 47.796 52.561 85.03 52.561 25.717 0 47.278-8.486 63.038-23.033l-30.913-23.986c-8.486 5.715-19.31 9.179-32.125 9.179-24.765 0-45.806-16.712-53.34-39.226z" fill="#34a853"/>
                    <path d="M-1174.365-712.61c-6.494 12.815-10.217 27.276-10.217 42.689s3.723 29.874 10.217 42.689l31.693-24.592c-1.905-5.715-3.031-11.776-3.031-18.098s1.126-12.383 3.031-18.098z" fill="#fbbc05"/>
                    <path d="M-1089.333-727.244c14.028 0 26.497 4.849 36.455 14.201l27.276-27.276c-16.539-15.413-38.013-24.852-63.731-24.852-37.234 0-69.359 21.388-85.032 52.561l31.692 24.592c7.533-22.514 28.575-39.226 53.34-39.226z" fill="#ea4335"/>
                  </g>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer">
            <div className="share">
              <a href="#" className="fab fa-twitter"></a>
              <a href="#" className="fab fa-instagram"></a>
              <a href="#" className="fab fa-facebook-f"></a>
            </div>
            <div className="language">
              <a href="#">eng/English</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SignUp;
