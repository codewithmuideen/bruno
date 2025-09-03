import React from 'react';
import styled from 'styled-components';
import { FaPaintRoller, FaHandshake, FaHome, FaTools } from 'react-icons/fa'; 
import images from '../constants/images';

const WhyChooseUsSection = styled.section`
  padding: 80px 20px;
  text-align: center;
  background-color: #fff;
`;

const SectionTitle = styled.h2`
  font-size: 36px;
  color: #333;
  margin-bottom: 40px;
`;

const Illustration = styled.img`
  width: 100%;
  max-width: 500px;
  height: auto;
  margin: 0 auto 50px;
  display: block;

  @media (max-width: 768px) {
    max-width: 300px;
    margin-bottom: 30px;
  }

  @media (max-width: 480px) {
    max-width: 220px;
    margin-bottom: 20px;
  }
`;

const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px 100px;
  max-width: 1200px;
  margin: 0 auto;
  align-items: stretch;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const FeatureCard = styled.div`
  background: #fff;
  padding: 30px 25px;
  border-radius: 15px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
  }

  &:nth-child(2n) {
    align-items: flex-end;
    text-align: right;
  }

  @media (max-width: 992px) {
    align-items: center !important;
    text-align: center !important;
  }
`;

const IconWrapper = styled.div`
  font-size: 40px;
  color: #f07b3f;
  margin-bottom: 15px;
`;

const FeatureTitle = styled.h3`
  font-size: 24px;
  color: #333;
  margin-bottom: 10px;
`;

const FeatureDescription = styled.p`
  font-size: 16px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
`;

const Button = styled.a`
  padding: 12px 25px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease;
  border: none;
  text-decoration: none;
  text-align: center;

  ${props =>
    props.primary
      ? `
    background-color: #f07b3f;
    color: #fff;

    &:hover {
      background-color: #e06c2e;
    }
  `
      : `
    background-color: #333;
    color: #fff;

    &:hover {
      background-color: #1a1a1a;
    }
  `}
`;

const WhyChooseUs = () => {
  return (
    <WhyChooseUsSection>
      <SectionTitle>Why Choose Us</SectionTitle>

      <Illustration src={images.painter} alt="Construction tools illustration" />

      <ContentWrapper>
        <FeatureCard>
          <IconWrapper><FaPaintRoller /></IconWrapper>
          <FeatureTitle>Tailored to Your Style</FeatureTitle>
          <FeatureDescription>
            We ensure every detail is designed to match your unique taste and lifestyle.
          </FeatureDescription>
          <Button href="/contact">GET STARTED</Button>
        </FeatureCard>

        <FeatureCard>
          <IconWrapper><FaHandshake /></IconWrapper>
          <FeatureTitle>Personalized Service</FeatureTitle>
          <FeatureDescription>
            We work closely with you throughout the entire process, ensuring your vision is brought to life.
          </FeatureDescription>
          <Button primary href="/contact">GET STARTED</Button>
        </FeatureCard>

        <FeatureCard>
          <IconWrapper><FaHome /></IconWrapper>
          <FeatureTitle>Increase Home Value</FeatureTitle>
          <FeatureDescription>
            We remodel your space professionally and enhance your living experience.
          </FeatureDescription>
          <Button href="/contact">GET STARTED</Button>
        </FeatureCard>

        <FeatureCard>
          <IconWrapper><FaTools /></IconWrapper>
          <FeatureTitle>High-Quality Craftsmanship</FeatureTitle>
          <FeatureDescription>
            We are result-oriented and ensure high-quality service.
          </FeatureDescription>
          <Button href="/contact">GET STARTED</Button>
        </FeatureCard>
      </ContentWrapper>
    </WhyChooseUsSection>
  );
};

export default WhyChooseUs;
