import { Routes, Route } from "react-router-dom";
import Header from "../src/components/Header";
import Createaccount from "../src/components/Createaccount"
import Home from "../src/components/Home"
import SendOtp from "./components/Sendotp";

function App() {
  return (
    <div className="App">
      <Header />
      


      <Routes>
         <Route path="/" element={<Home />} />
        <Route path="/create-account" element={<Createaccount />} />
        <Route path="/send-otp" element={<SendOtp />} />
        


      </Routes>


      
    </div>
  );
}

export default App;
