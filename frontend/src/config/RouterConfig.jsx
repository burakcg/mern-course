import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from '../pages/Home.jsx';
import CreatePage from '../pages/CreatePage.jsx';

function RouterConfig() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreatePage />} />
        </Routes>
    )
}

export default RouterConfig