import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import NotFound from "./components/NotFound";
import Profile from "./components/Profile";

{
  /* The following line can be included in your src/index.js or App.js file */
}
import 'bootstrap/dist/css/bootstrap.min.css';
import HTUForm from "./components/HTUForm";


function App() {


  return (
    <>


      <Router>

        <div style={{ textAlign: "center", padding: "20px" }}>
          <h1>🔀 React Router Demo</h1>


          {/* header */}
          {/* Navigation Links */}
          <nav style={{ marginBottom: "20px" }}>
            <Link to="/" style={{ margin: "0 10px" }}>Home</Link>
            <Link to="/about" style={{ margin: "0 10px" }}>About</Link>
            <Link to="/profile/Razan" style={{ margin: "0 10px" }}>My Profile</Link>
            <Link to="/form" style={{ margin: "0 10px" }}>HTU Form</Link>
          </nav>


          {/* main */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/profile/:username" element={<Profile/>} />
            <Route path="/form" element={<HTUForm/>} />
            <Route path="*" element={<NotFound />} />


          </Routes>


        </div>

        {/* footer */}
        <p>all rights reserved 2026</p>
      </Router>

    </>
  )
}

export default App
