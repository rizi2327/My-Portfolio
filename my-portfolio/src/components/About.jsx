import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const Section = styled.section`
  padding: 4rem 2rem;
  background: #f9f9f9;
  text-align: center;
`;

const Title = styled(motion.h2)`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const Text = styled(motion.p)`
  max-width: 700px;
  margin: auto;
  font-size: 1.1rem;
  line-height: 1.6;
`;

const About = () => {
  return (
    <Section id="about">
      <Title
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        About Me
      </Title>
      <Text
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        I am a frontend developer with experience in building responsive and
        interactive websites using React.js, JavaScript, HTML, and CSS. I love
        creating modern, clean designs.
      </Text>
    </Section>
  );
};

export default About;
