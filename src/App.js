// import React from 'react';
// import { ThemeProvider } from '@mui/material/styles';
// import { darkTheme } from './components/ThemeToggle/theme';
// //import { darkTheme } from './theme';
// import { CssBaseline } from '@mui/material';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar/Navbar';
// import Footer from './components/Footer/Footer';
// import Home from './pages/Home/Home';
// import About from './pages/About/About';
// import Skills from './pages/Skills/Skills';
// //import Gallery from './pages/Gallery/Gallery';
// import Contact from './pages/Contact/Contact';

// function App() {
//   return (
//     <>
//     <ThemeProvider theme={darkTheme}>
//       <CssBaseline />
//       <Router>
//         <div className="App">
//           <Navbar />
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/skills" element={<Skills />} />
//             {/* <Route path="/gallery" element={<Gallery />} /> */}
//             <Route path="/contact" element={<Contact />} />
//           </Routes>
//           <Footer />
//         </div>
//       </Router>
//     </ThemeProvider>
//     </>
//   );
// }

// export default App;


import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { darkTheme } from './components/ThemeToggle/theme';
import { CssBaseline } from '@mui/material';
// ❌ Remove BrowserRouter import
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Skills from './pages/Skills/Skills';
import Gallery from './pages/Gallery/Gallery';
import Contact from './pages/Contact/Contact';
import { Routes, Route } from 'react-router-dom'; // ✅ Keep Routes/Route only

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
