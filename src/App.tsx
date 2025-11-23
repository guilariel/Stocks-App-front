import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './Home';
import InciateSesion from './InciateSesion';
import { UserProvider } from './UserProvider';
import { AddPossessionUI } from './AddPossessionUI';
import { GetPossessionsUI } from './GetPossessionsUI';
import FundsUI from './FundsUI';

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<InciateSesion />} />
            <Route path="/home" element={<Home/>} />
            <Route path='/purchase' element={<AddPossessionUI />} />
            <Route path='/possessions' element={<GetPossessionsUI />} />
            <Route path='/funds' element={<FundsUI />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  )
}

export default App
