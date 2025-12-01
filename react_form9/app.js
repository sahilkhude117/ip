import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import FormPage from './FormPage';
import ListPage from './ListPage';

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Form</Link> |
        <Link to="/list"> List</Link>
      </nav>

      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/list" element={<ListPage />} />
      </Routes>
    </div>
  );
}

export default App;
