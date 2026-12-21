import { Routes, Route } from "react-router-dom";
import Layout from "./Components/Layout";
import Home from "./Home";
import Archive from "./Components/Projects/Archive";
import './App.css'
import ScrollToTop from "./Components/Other/ScrollToTop";
function App() {
  return (
     <>
      <ScrollToTop/>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="archive" element={<Archive />} />
      </Route>
    </Routes>
    </>
  );
}

export default App;
