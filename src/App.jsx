import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import LearnIndex from "./pages/LearnIndex.jsx";
import LearnGroup from "./pages/LearnGroup.jsx";
import Practice from "./pages/Practice.jsx";
import Quiz from "./pages/Quiz.jsx";
import Results from "./pages/Results.jsx";
import { QuizProvider } from "./context/QuizContext.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <QuizProvider>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<LearnIndex />} />
        <Route path="/learn/:groupSlug" element={<LearnGroup />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/practice/quiz" element={<Quiz />} />
        <Route path="/practice/results" element={<Results />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </QuizProvider>
  );
}
