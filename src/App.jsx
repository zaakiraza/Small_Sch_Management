// Packages
import React from "react";
import { Routes, Route } from "react-router-dom";

// pages
import StudentDashboard from "./pages/StudentDashboard/StudentDashboard";
import Teachers from "./pages/teacher/Teachers";
import Contact from "./pages/contact/Contact";
import Courses from "./pages/courses/Courses";
import Home from "./pages/home/Home";

// Components
import Navbar from "./components/navBar/Navbar";
import Footer from "./components/footer/Footer";

// data
import { teachers, courses, contactInfo, studentTasks } from "./data/DB";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/students"
          element={<StudentDashboard tasks={studentTasks} />}
        />
        <Route path="/teachers" element={<Teachers teachers={teachers} />} />
        <Route
          path="/contact"
          element={<Contact contactInfo={contactInfo} />}
        />
        <Route path="/courses" element={<Courses courses={courses} />} />
        <Route
          path="/home"
          element={<Home featuredCourses={courses} teachers={teachers} />}
        />
        <Route
          path="/"
          element={<Home featuredCourses={courses} teachers={teachers} />}
        />
        <Route
          path="*"
          element={<Home featuredCourses={courses} teachers={teachers} />}
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
