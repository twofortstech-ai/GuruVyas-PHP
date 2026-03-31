import "@/index.css";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { School } from "./pages/School";
import { JuniorCollegeScience } from "./pages/JuniorCollegeScience";
import { JuniorCollegeCommerce } from "./pages/JuniorCollegeCommerce";
import { DegreeCollege } from "./pages/DegreeCollege";
import { NIOS } from "./pages/NIOS";
import { Faculty } from "./pages/Faculty";
import { Blog } from "./pages/Blog";
import { Contact } from "./pages/Contact";
import { Admin } from "./pages/Admin";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/school" element={<School />} />
            <Route path="/junior-college-science" element={<JuniorCollegeScience />} />
            <Route path="/junior-college-commerce" element={<JuniorCollegeCommerce />} />
            <Route path="/degree-college" element={<DegreeCollege />} />
            <Route path="/nios" element={<NIOS />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </div>
  );
}

export default App;
