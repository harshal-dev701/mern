import logo from './logo.svg';
import './App.css';
import Home from './pages/home';
import CreateUser from './pages/createUser';
import { Routes, Route } from "react-router-dom";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/createuser" element={<CreateUser />} />
    </Routes>
  )
}

export default App;
