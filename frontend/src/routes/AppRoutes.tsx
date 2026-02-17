import { Routes, Route } from "react-router-dom";

import SignIn from "../pages/SignIn";
import Home from "../pages/Home";
import Properties from "../pages/Properties";

export default function AppRoutes() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/SignIn" element={<SignIn />} />
      <Route path="/Properties" element={<Properties />} />
    </Routes>
  );
}
