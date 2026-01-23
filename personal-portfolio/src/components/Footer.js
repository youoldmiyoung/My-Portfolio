import { Container, Row, Col } from "react-bootstrap";
//import { MailchimpForm } from "./MailchimpForm";
import logo from "../assets/img/logo.svg";
import githubicon from "../assets/img/githubicon.svg";
import linkedinicon from "../assets/img/linkedinicon.svg";
import instagramicon from "../assets/img/instagramicon.svg";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <Col size={12} sm={6}>
            <img src={logo} alt="Logo" />
          </Col>
          <Col size={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a href="https://www.github.com/in/youoldmiyoung" target="_blank" rel="noopener noreferrer"><img src={githubicon} alt="Icon" /></a>
              <a href="https://instagram.com/miga.exe" target="_blank" rel="noopener noreferrer"><img src={instagramicon} alt="Icon" /></a>
              <a href="https://www.linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer"><img src={linkedinicon} alt="Icon" /></a>
            </div>
            <p>Copyright 2025. All Rights Reserved</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}
