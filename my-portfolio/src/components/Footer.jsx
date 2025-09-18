import React from "react";
import styled from "styled-components";

const Foot = styled.footer`
  background: #111;
  color: #fff;
  text-align: center;
  padding: 1rem;
`;

const Footer = () => {
  return (
    <Foot>
      <p>© 2025 MyPortfolio | All Rights Reserved</p>
    </Foot>
  );
};

export default Footer;
