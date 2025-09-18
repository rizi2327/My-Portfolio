import React, { useState } from "react";
import styled from "styled-components";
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

const FilterBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const FilterBtn = styled.button`
  padding: 0.5rem 1.2rem;
  border: none;
  border-radius: 20px;
  background: ${({ active }) => (active ? "#00bcd4" : "#111")};
  color: #fff;
  cursor: pointer;
  transition: 0.3s;
  &:hover {
    background: ${({ active }) => (active ? "#0097a7" : "#333")};
  }
`;

const ProjectsWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
`;

const Card = styled(motion.div)`
  background: #f1f1f1;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: transform 0.3s;
  &:hover {
    transform: translateY(-10px);
  }
`;

const Img = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
`;

const Content = styled.div`
  padding: 1rem;
`;

const ProjectTitle = styled.h3`
  margin-bottom: 0.5rem;
`;

const Desc = styled.p`
  font-size: 0.9rem;
  color: #555;
`;

const Buttons = styled.div`
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
`;

const Btn = styled.a`
  padding: 0.5rem 1rem;
  border-radius: 6px;
  text-decoration: none;
  font-size: 0.9rem;
  background: ${({ primary }) => (primary ? "#00bcd4" : "#111")};
  color: #fff;
  transition: 0.3s;
  &:hover {
    background: ${({ primary }) => (primary ? "#0097a7" : "#333")};
  }
`;

const Projects = () => {
  const allProjects = [
    {
  title: "UserLists Website",
  desc: "Personal portfolio built with React and styled-components.",
  img: "/images/userlist.png",   // ✅ no leading space
  demo: "https://riziuserlist.netlify.app/",
  github: "#",
  category: "Web"
}
,
    {
      title: "Picachu Website",
      desc: "Full-stack e-commerce with cart & payments.",
      img: "/images/Picachu.png",
      demo: "https://pikachuali.netlify.app/",
      github: "#",
      category: "Web"
    },
    {
      title: "Weather App",
      desc: "Weather forecasting app using OpenWeather API.",
      img: "/images/Movies.png",
      demo: "https://alititanic.netlify.app/",
      github: "#",
      category: "Mobile"
    },
    {
      title: "UI Dashboard",
      desc: "Modern dashboard UI/UX for analytics.",
      img: "/images/todolist.png",
      demo: "https://rizitodolist.netlify.app/",
      github: "#",
      category: "UI/UX"
    }
  ];

  const categories = ["All", "Web", "Mobile", "UI/UX"];
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === selected);

  return (
    <Section id="projects">
      <Title
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        My Projects
      </Title>

      {/* 🔥 Filter Buttons */}
      <FilterBar>
        {categories.map((cat) => (
          <FilterBtn
            key={cat}
            active={selected === cat}
            onClick={() => setSelected(cat)}
          >
            {cat}
          </FilterBtn>
        ))}
      </FilterBar>

      {/* 🔥 Project Cards */}
      <ProjectsWrapper>
        {filtered.map((proj, i) => (
          <Card
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <Img src={proj.img} alt={proj.title} />
            <Content>
              <ProjectTitle>{proj.title}</ProjectTitle>
              <Desc>{proj.desc}</Desc>
              <Buttons>
                <Btn href={proj.demo} target="_blank" primary>
                  Live Demo
                </Btn>
                <Btn href={proj.github} target="_blank">
                  GitHub
                </Btn>
              </Buttons>
            </Content>
          </Card>
        ))}
      </ProjectsWrapper>
    </Section>
  );
};

export default Projects;
