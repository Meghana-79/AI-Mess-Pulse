import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import StudentHome from "./pages/StudentHome";
import Feedback from "./pages/Feedback";
import StaffDashboard from "./pages/StaffDashboard";
import PublishMenu from "./pages/PublishMenu";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/student" element={<StudentHome />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/staff" element={<StaffDashboard />} />
        <Route path="/publish-menu" element={<PublishMenu />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;