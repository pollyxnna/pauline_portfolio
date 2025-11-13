import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

function App() {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = (section) => {
    setActiveModal(section);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <div className="App">
      <Header />
      <Navbar onOpenModal={openModal} />
      <About />
      <Projects />
      <Footer />

      {activeModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={closeModal}>×</button>
            {activeModal === 'about' && (
              <div>
                <h2>My About Section</h2>
                <About animateOvals={true} />
              </div>
            )}
            {activeModal === 'projects' && (
              <div>
                <h2>My Project Section</h2>
                <Projects animateItems={true} />
              </div>
            )}
            {activeModal === 'contacts' && (
              <div>
                <h2>My Contact Section</h2>
                <Footer animateContent={true} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
