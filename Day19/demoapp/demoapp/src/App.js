import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import ContactUs from "./ContactUS";
import Home from "./Home";

const App = () => {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/contactus">ContactUs</Link>
                <Link to="./home">Home</Link>
            </nav>
            <div>
                <Routes>
                    <Route path="/contactus" element={<ContactUs />} />
                    <Route path="./home" element={<Home/>}/>
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;