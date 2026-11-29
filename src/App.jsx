import { Container, Row, Col } from 'react-bootstrap';
import './App.css';
import Catrousel from './components/Catrousel.jsx';
import Toggle from './components/Toggle.jsx';
import About from './components/About.jsx';
import { useIsMobile } from "./components/useIsMobile.jsx";



function App() {

  const isMobile = useIsMobile();

  return (
    <Container fluid className="container">

      <Toggle/>
      <About/>
      <p className='scroll-txt'> scroll </p>
      <Row> 
      <Col>
      {isMobile ? (
      <a className="contact" href="mailto:boopington@outlook.com">boopington@outlook.com</a>
      ) : ( <p className="contact">boopington@outlook.com</p> )}
      </Col> </Row>
      <Catrousel/>

    </Container>
  );
}

export default App;