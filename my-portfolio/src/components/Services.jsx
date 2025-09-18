import React from "react";
import styled from "styled-components";
import { FaCode, FaMobileAlt, FaPaintBrush } from "react-icons/fa";
import { motion } from "framer-motion";

const Section = styled.section`
  padding: 4rem 2rem;
  background: #fff;
  text-align: center;
`;

const Title = styled(motion.h2)`
  font-size: 2rem;
  margin-bottom: 2rem;
`;

const ServicesWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const Card = styled(motion.div)`
  background: #f1f1f1;
  padding: 2rem;
  border-radius: 10px;
  cursor: pointer;
  &:hover {
    background: #00bcd4;
    color: #fff;
    transform: scale(1.05);
  }
`;

const Icon = styled.div`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const Services = () => {
  return (
    <Section id="services">
      <Title
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        My Services
      </Title>
      <ServicesWrapper>
        <Card
          whileHover={{ scale: 1.1 }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Icon><FaCode /></Icon>
          <h3>Web Development</h3>
          <p>Building responsive and modern websites using React.js and JavaScript.</p>
        </Card>
        <Card
          whileHover={{ scale: 1.1 }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <Icon><FaMobileAlt /></Icon>
          <h3>Responsive Design</h3>
          <p>Ensuring websites work seamlessly on all devices.</p>
        </Card>
        <Card
          whileHover={{ scale: 1.1 }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <Icon><FaPaintBrush /></Icon>
          <h3>UI/UX Design</h3>
          <p>Designing user-friendly interfaces with a modern touch.</p>
        </Card>
      </ServicesWrapper>
    </Section>
  );
};

export default Services;
