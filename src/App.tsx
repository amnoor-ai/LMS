import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import Dashboard from "./Pages/Dashboard";
import Courses from "./Pages/Courses";
import Learners from "./Pages/Learners";
import Calendar from "./Pages/Calender";
import MyTasks from "./Pages/MyTasks";
import News from "./Pages/News";
import Plans from "./Pages/Plans";
import "./index.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          
          <Route index element={<Dashboard />} />
          <Route path="courses" element={<Courses />} />
          <Route path="learners" element={<Learners />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="tasks" element={<MyTasks />} />
          <Route path="news" element={<News />} />
          <Route path="plans" element={<Plans />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
