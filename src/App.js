
import './App.css';
import Navbar from './component/Navbar';
import TextForm from './component/TextForm';
import About from './component/About';
import Alert from './component/Alert';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


function App() {

  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null)
    }, 1500)
  }

  return (
    <>

       <Router>
        <Navbar title="Apna College" home="Home" about="About" />
        <Alert alert={alert} />

        <div className='container my-3'>
          <Routes>
            <Route exact path="/about" element={<About />} />
            <Route exact path="/" element={<TextForm heading="Enter the text analyze below" showAlert={showAlert} />} />
          </Routes>
        </div>
      </Router>
     

    </>

  );
}

export default App;
