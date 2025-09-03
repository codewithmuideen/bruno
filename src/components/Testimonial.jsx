import React from "react";
import styled from "styled-components";

const TestimonialsSection = styled.section`
  padding: 100px 20px;
  background-color: #000; /* Sleek black background */
  color: #ecf0f1;
  text-align: center;
`;

const SectionTitle = styled.h2`
  font-size: 42px;
  font-weight: 700;
  color: #ec6a2b; /* Brand color for title */
  margin-bottom: 70px;
  position: relative;

  &::after {
    content: "";
    display: block;
    width: 80px;
    height: 4px;
    background: #ec6a2b;
    margin: 15px auto 0;
    border-radius: 2px;
  }
`;

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
`;

const TestimonialCard = styled.div`
  background: #111;
  padding: 35px;
  border-radius: 15px;
  text-align: left;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6);
  }
`;

const Stars = styled.div`
  margin-bottom: 20px;

  span {
    font-size: 22px;
    color: #ec6a2b; /* Use brand accent color instead of yellow */
    margin-right: 4px;
  }
`;

const QuoteText = styled.p`
  font-size: 18px;
  line-height: 1.8;
  color: #ddd;
  margin-bottom: 25px;
  font-style: italic;
`;

const AuthorInfo = styled.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 20px;
`;

const AuthorName = styled.h4`
  font-size: 20px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 5px;
`;

const AuthorTitle = styled.p`
  font-size: 14px;
  color: #999;
`;

const Testimonial = () => {
  const testimonialsData = [
    {
      stars: 5,
      quote:
        "BrunoCustomsremodelling transformed my interior beautifully, with precision, professionalism, and exceptional attention to detail. Highly recommended!",
      author: "Michele Harmond",
      title: "Happy client",
    },
    {
      stars: 5,
      quote:
        "The team exceeded our expectations! Their innovative designs and flawless execution brought our dream home to life. Truly outstanding work.",
      author: "David Chen",
      title: "Homeowner",
    },
    {
      stars: 4,
      quote:
        "Professional, reliable, and incredibly skilled. BrunoCustomsremodelling handled our kitchen renovation with expertise, making the process smooth and enjoyable.",
      author: "Sarah Johnson",
      title: "Satisfied Customer",
    },
    // {
    //   stars: 5,
    //   quote:
    //     "From concept to completion, their commitment to quality was evident. Our office space now feels modern and highly functional. A fantastic experience!",
    //   author: "Mark T. Peterson",
    //   title: "Business Owner",
    // },
  ];

  return (
    <TestimonialsSection>
      <SectionTitle>What Our Clients Say</SectionTitle>
      <TestimonialsGrid>
        {testimonialsData.map((testimonial, index) => (
          <TestimonialCard key={index}>
            <Stars>
              {Array.from({ length: testimonial.stars }, (_, i) => (
                <span key={i}>★</span>
              ))}
            </Stars>
            <QuoteText>{testimonial.quote}</QuoteText>
            <AuthorInfo>
              <AuthorName>{testimonial.author}</AuthorName>
              <AuthorTitle>{testimonial.title}</AuthorTitle>
            </AuthorInfo>
          </TestimonialCard>
        ))}
      </TestimonialsGrid>
    </TestimonialsSection>
  );
};

export default Testimonial;
