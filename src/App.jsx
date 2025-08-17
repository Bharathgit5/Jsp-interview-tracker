import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminLogin from "./components/pages/admin/AdminLogin";
import BatchSelect from "./components/pages/admin/BatchSelect";
import StudentList from "./components/pages/admin/StudentList";
import AddRequirement from "./components/pages/admin/AddRequirement";
import AdminStudentProfile from "./components/pages/admin/AdminStudentProfile";
import StudentLogin from "./components/pages/student/StudentLogin";
import Dashboard from "./components/pages/student/Dashboard";
import WriteExperience from "./components/pages/student/WriteExperience";
import ReadExperiences from "./components/pages/student/ReadExperiences";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminLogin/>} />
        <Route path="/batch-select" element={<BatchSelect/>} />
        <Route path="/student-list" element={<StudentList/>} />
         <Route path="/add-requirement" element={<AddRequirement/>} />
           <Route path="/student-profile" element={<AdminStudentProfile/>} />
           <Route path="/student/login" element={<StudentLogin/>} />
             <Route path="/student/dashboard" element={<Dashboard/>} />
            <Route path="/student/write-experience" element={<WriteExperience/>} /> 
             <Route path="/student/read-experiences" element={<ReadExperiences/>} /> 
      </Routes>
    </Router>
  );
}

export default App;
