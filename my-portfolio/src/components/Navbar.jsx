import React, { useState } from "react";
import styled from "styled-components";
import { FaBars, FaTimes } from "react-icons/fa";
const Nav = styled.nav`
  background: #111;
  height: 70px;
  display: flex;
  justify-content: space-between;
  padding: 0 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Logo = styled.h1`
  color: #fff;
  font-size: 1.5rem;
  font-weight: bold;
`;

const Menu = styled.ul`
  display: flex;
  gap: 2rem;
  list-style: none;
  align-items: center;

  @media (max-width: 768px) {
    gap:1rem;
    top: 70px;
    left: ${({ open }) => (open ? "0" : "-100%")};
    width: 100%;
    background: #111;
    padding-top: 2rem;
    transition: left 0.3s ease;
  }
`;

const MenuItem = styled.li`
  a {
    color: #fff;
    text-decoration: none;
    font-size: 1.1rem;
    transition: 0.3s;
    &:hover {
      color: #00bcd4;
    }
  }
`;

const Toggle = styled.div`
  display: none;
  color: #fff;
  font-size: 1.8rem;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <Nav>
      <Logo>MyPortfolio</Logo>
      <Menu open={open}>
        <MenuItem><a href="#hero">Home</a></MenuItem>
        <MenuItem><a href="#about">About</a></MenuItem>
        <MenuItem><a href="#services">Services</a></MenuItem>
        <MenuItem><a href="#contact">Contact</a></MenuItem>
      </Menu>
    </Nav>
  );
};

export default Navbar;


