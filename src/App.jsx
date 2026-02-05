import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/home';
import About from './pages/about';

function App() {
  return (
    <BrowserRouter>

    <div style={{border:'1px solid red'}}>
      <Routes>
        <Route path="/" element={<Home />} />
  
      </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;