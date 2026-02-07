import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { PostsPage } from "./pages/PostsPage";
import { PostXPage } from "./pages/PostXPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PostsPage />} />
        <Route path="/posts/:id" element={<PostXPage />} />
      </Routes>
    </Router>
  );
}

export default App;
