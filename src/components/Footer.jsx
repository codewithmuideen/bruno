import React from "react";
import styled from "styled-components";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const FooterSection = styled.footer`
  background-color: #111; 
  color: #cbd5e0;
  padding: 60px 20px 30px 20px;
`;

const FooterContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
`;

const FooterColumn = styled.div`
  h3 {
    font-size: 20px;
    color: #ec6a2b;
    margin-bottom: 25px;
    position: relative;
    padding-bottom: 10px;
    text-align: left;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 40px;
      height: 3px;
      background-color: #ec6a2b;
      border-radius: 2px;
    }

    @media (max-width: 768px) {
      text-align: center;

      &::after {
        left: 50%;
        transform: translateX(-50%); /* ✅ keep underline centered */
      }
    }
  }

  p,
  a {
    font-size: 16px;
    line-height: 1.8;
    color: #cbd5e0;
    text-decoration: none;
    display: block;
    margin-bottom: 10px;
  }

  a:hover {
    color: #ec6a2b;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 15px;

  svg {
    color: #ec6a2b;
    font-size: 22px;
    margin-right: 15px;
    min-width: 22px;
  }

  div {
    text-align: left;
    max-width: 100%;
    white-space: nowrap;       
    overflow: hidden;
    text-overflow: ellipsis;   

    a {
      font-size: 16px; /* default size for desktop */
    }

    @media (max-width: 768px) {
      text-align: center;
      white-space: normal;     
      overflow: visible;
      text-overflow: unset;

      a {
        font-size: 13px; /* ✅ smaller on mobile */
        word-break: break-word; /* ✅ breaks nicely if still long */
      }
    }
  }
`;


const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: 40px;
  padding-top: 20px;
  text-align: center;
  font-size: 14px;
  color: #a0aec0;
`;

const Footer = () => {
  return (
    <FooterSection>
      <FooterContainer>
        {/* About Section */}
        <FooterColumn>
          <h3>About Us</h3>
          <p>
            Bruno Customs Remodeling LLC delivers high-quality interior and exterior
            remodeling services with a focus on craftsmanship, innovation, and customer satisfaction.
          </p>
        </FooterColumn>

        {/* Quick Links */}
        <FooterColumn>
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </FooterColumn>

        {/* Contact Info */}
        <FooterColumn>
          <h3>Contact Us</h3>
          <ContactItem>
            <FaMapMarkerAlt />
            <div>9508 Saric Dr, Highland, IN 46322</div>
          </ContactItem>
          <ContactItem>
            <FaPhoneAlt />
            <div>+1 (219) 545-1385</div>
          </ContactItem>
          <ContactItem>
            <FaEnvelope />
            <div>
              <a
                href="mailto:info@brunocustomsremodelingllc.com"
                title="info@brunocustomsremodelingllc.com"
              >
                info@brunocustomsremodelingllc.com
              </a>
            </div>
          </ContactItem>
        </FooterColumn>
      </FooterContainer>

      {/* Bottom Bar */}
      <FooterBottom>
        © {new Date().getFullYear()} Bruno Customs Remodeling LLC. All Rights Reserved.
      </FooterBottom>
    </FooterSection>
  );
};

export default Footer;
