import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin, FaPinterest } from "react-icons/fa";

export const Footer = () => {
  return (
    <section className="footer">
      <div className="share">
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaLinkedin /></a>
        <a href="#"><FaPinterest /></a>
      </div>

      <div className="credit">
        <p>Designed by <span>Phan Ngoc Thach</span></p>
        <p>Developed by <span>Nguyen Tien Dat</span></p>
      </div>

      <div className="links">
        <p>Phone:&nbsp;<a href="#">032xxxxxxx</a></p>
        <a href="#">thachpn.22git@vku.udn.vn</a>
        <a href="#">datnt.22git@vku.udn.vn</a>
      </div>

      <div className="language">
        <a href="#">eng/English</a>
      </div>
    </section>
  );
};
