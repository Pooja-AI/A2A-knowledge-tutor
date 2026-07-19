import { HashRouter, Routes, Route } from "react-router-dom";
import A2A from "./pages/A2ACookBook";
import Navbar from "./components/Navbar";

function App() {
  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<A2A />} />
      </Routes>
    </HashRouter>
  );
}

export default App;