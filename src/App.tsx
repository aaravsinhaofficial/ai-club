import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Home from './Home.tsx';
import About from './About.tsx';
import Events from './Events.tsx';
import Projects from './Projects.tsx';
import Members from './Members.tsx';
import Contact from './Contact.tsx';

function App(): JSX.Element {
  return (
    <Router>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/events">Events</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/members">Members</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/members" element={<Members />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  )
}

export default App
