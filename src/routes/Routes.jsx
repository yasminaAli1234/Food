import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


import Login from '@/pages/Login';

import BookAppointment from '@/pages/BookAppointment';
import Dashboard from '@/pages/Dashboard';


export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="dashboard/:name" element={<Dashboard />} />
        <Route path="bookAppointment" element={<BookAppointment />} />
      </Routes>
    </Router>
  );
}
