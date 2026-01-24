import { Container, Row, Col, Tab, Nav, Modal, Button } from "react-bootstrap";
import { useState } from "react";
import { ProjectCard } from "./ProjectCard";
import projImg1 from "../assets/img/project-image1.jpg";
import projImg2 from "../assets/img/project-image2.jpg";
import projImg3 from "../assets/img/project-image3.jpg";
import colorSharp2 from "../assets/img/color-sharp2.png";
import "animate.css";
import TrackVisibility from "react-on-screen";

export const Projects = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Task Manager",
      description: "Java/FX Design & Development",
      imgUrl: projImg1,
      githubUrl: "https://github.com/youoldmiyoung/TaskApp",     
      youtubeUrl: "https://youtu.be/7dYxwStFKb4" 
    },
    {
      title: "Recipe Aggregator",
      description: "Full Stack Design & Development",
      imgUrl: projImg2,
      githubUrl: "https://github.com/youoldmiyoung/Recipe-Collection",
      websiteUrl: "https://youoldmiyoung.github.io/Recipe-Website/index.html" 
    },
    {
      title: "Automated Plant Watering System",
      description: "Embedded System Coming Soon...",
      imgUrl: projImg3,
      githubUrl: "https://github.com/YOURNAME/YOURREPO",// TODO 
      youtubeUrl: "https://www.youtube.com/watch?v=YOURVIDEO"// TODO 
    }
  ];

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const closeProjectModal = () => {
    setShowModal(false);
    setSelectedProject(null);
  };

  const openLink = (url) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Projects</h2>
                  <p>Welcome to my projects tab, where you'll find all the fun things I've been working on in my free time.</p>

                  <Tab.Container id="projects-tabs" defaultActiveKey="first">
                    <Nav
                      variant="pills"
                      className="nav-pills mb-5 justify-content-center align-items-center"
                      id="pills-tab"
                    >
                      <Nav.Item>
                        <Nav.Link eventKey="first">External Projects</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="second">Sudoku</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="third">Pacman</Nav.Link>
                      </Nav.Item>
                    </Nav>

                    <Tab.Content
                      id="slideInUp"
                      className={isVisible ? "animate__animated animate__slideInUp" : ""}
                    >
                      <Tab.Pane eventKey="first">
                        <Row>
                          {projects.map((project, index) => (
                            <ProjectCard
                              key={index}
                              {...project}
                              onClick={
                                project.title === "Task Manager" ||
                                project.title === "Recipe Aggregator"
                                  ? () => openProjectModal(project)
                                  : undefined
                              }
                            />

                          ))}
                        </Row>
                      </Tab.Pane>

                      <Tab.Pane eventKey="second">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "flex-start",
                            width: "100%",
                            paddingTop: "2rem",
                          }}
                        >
                          <iframe
                            src="/projects/sudoku/index.html"
                            title="Sudoku"
                            style={{
                              width: "50%",
                              height: "600px",
                              border: "none",
                              borderRadius: "12px",
                            }}
                          />
                        </div>
                      </Tab.Pane>

                      <Tab.Pane eventKey="third">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "100%",
                            paddingTop: "2rem",
                          }}
                        >
                          <div
                            style={{
                              width: "100%",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              paddingTop: "2rem",
                            }}
                          >
                            <iframe
                              src="/projects/pacman/index.html"
                              title="Pacman"
                              tabIndex={0}
                              scrolling="no"
                              style={{
                                width: "100%",
                                maxWidth: "800px",
                                height: "700px",
                                border: "none",
                                borderRadius: "12px",
                                overflow: "hidden",
                                display: "block",
                                margin: "0 auto",
                              }}
                            />
                          </div>
                        </div>
                      </Tab.Pane>
                    </Tab.Content>
                  </Tab.Container>

                  {/* MODAL */}
                  <Modal show={showModal} onHide={closeProjectModal} centered>
                    <Modal.Header closeButton>
                      <Modal.Title>{selectedProject?.title}</Modal.Title>
                    </Modal.Header>

                    <Modal.Body>
                      <p>{selectedProject?.description}</p>

                      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>


                        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                          <Button
                            variant="dark"
                            onClick={() => openLink(selectedProject?.githubUrl)}
                            disabled={!selectedProject?.githubUrl}
                          >
                            Open GitHub
                          </Button>

                          {selectedProject?.title === "Task Manager" && (
                            <Button
                              variant="danger"
                              onClick={() => openLink(selectedProject?.youtubeUrl)}
                            >
                              Watch YouTube Walkthrough
                            </Button>
                          )}

                          {selectedProject?.title === "Recipe Aggregator" && (
                            <Button
                              variant="success"
                              onClick={() => openLink(selectedProject?.websiteUrl)}
                            >
                              Open Website
                            </Button>
                          )}
                        </div>

                      </div>
                    </Modal.Body>
                  </Modal>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>

      <img className="background-image-right" src={colorSharp2} alt="" />
    </section>
  );
};
