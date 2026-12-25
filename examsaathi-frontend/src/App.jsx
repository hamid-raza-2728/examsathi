
import Subjects from "./components/Subjects";
import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import BiharBoardInfo from "./pages/BiharBoardInfo";
import Class10 from "./pages/Class10";
import Class12 from "./pages/Class12";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import SelectBoard from "./pages/SelectBoard";
import ResourcePage from "./pages/ResourcePage";
import PreviousPapers from "./pages/PreviousPapers";
import PYQSubjects from "./pages/PYQSubjects";

import MockTest from "./pages/MockTest/MockTest";
import StartMockTest from "./pages/MockTest/StartMockTest";
import MockTestResult from "./pages/MockTest/MockTestResult";
import Class10MockTestConfirmation from "./pages/MockTest/MockTestConfirmation";

import MockTestCard from "./pages/MockTest12/MockTestCard";
import MockTestConfirmation from "./pages/MockTest12/MockTestConfirmation";

import Guide from "./pages/Guide/Guide";
import Class10Guide from "./pages/Guide/Class10/Class10Guide";
import Class12Guide from "./pages/Guide/Class12/Class12Guide";

import ChapterTests from "./pages/ChapterTests/ChapterTests";
import ChapterTestAttempt from "./pages/ChapterTests/ChapterTestAttempt";
import ChapterNotes from "./pages/ChapterNotes/ChapterNotes";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import ContactUs from "./ContactUs";

function App() {
  const { pathname } = useLocation();

  // Hide Navbar and Footer while attempting a mock test
  const isTakingMockTest =
    /^\/class10\/bihar\/mock-test\/(?!result$)[^/]+$/.test(pathname) ||
    /^\/class12\/bihar\/mock-test\/start\/[^/]+\/[^/]+$/.test(pathname) ||
    /^\/class(?:10|12)\/bihar\/chapter-tests\/[^/]+\/[^/]+$/.test(pathname);

  return (
    <AuthProvider>
    <ScrollToTop />
    <div className="App">
      {!isTakingMockTest && <NavBar />}

      <Routes>
        {/* Main pages */}
        <Route path="/" element={<Home />} />
        <Route path="/bihar-board-info" element={<BiharBoardInfo />} />
        {/* Class 10 */}
        <Route
          path="/class10"
          element={<SelectBoard className="10" />}
        />

        <Route
          path="/class10/bihar"
          element={<Class10 />}
        />

        <Route
          path="/class10/bihar/subjects"
          element={<Subjects className="Class 10" />}
        />

        <Route
          path="/class10/bihar/previous-papers"
          element={<PreviousPapers classNumber="10" />}
        />

        <Route
          path="/class10/bihar/previous-papers/:year"
          element={<PYQSubjects classNumber="10" />}
        />

        <Route
          path="/class10/bihar/:resource"
          element={<ResourcePage classNumber="10" />}
        />

        <Route
          path="/class10/bihar/mock-test"
          element={<MockTest classNumber="10" />}
        />

        <Route
          path="/class10/bihar/mock-test/confirm/:subject"
          element={<Class10MockTestConfirmation />}
        />

        <Route
          path="/class10/bihar/mock-test/:subject"
          element={<StartMockTest classNumber="10" />}
        />

        <Route
          path="/class10/bihar/mock-test/result"
          element={<MockTestResult classNumber="10" />}
        />

        {/* Class 12 */}
        <Route
          path="/class12"
          element={<SelectBoard className="12" />}
        />

        <Route
          path="/class12/bihar"
          element={<Class12 />}
        />

        <Route
          path="/class12/bihar/subjects"
          element={<Subjects className="Class 12" />}
        />

        <Route
          path="/class12/bihar/previous-papers"
          element={<PreviousPapers classNumber="12" />}
        />

        <Route
          path="/class12/bihar/previous-papers/:year"
          element={<PYQSubjects classNumber="12" />}
        />

        <Route
          path="/class12/bihar/:resource"
          element={<ResourcePage classNumber="12" />}
        />

        <Route
          path="/class12/bihar/mock-test"
          element={<MockTestCard />}
        />

        <Route
          path="/class12/bihar/mock-test/confirm/:stream/:subject"
          element={<MockTestConfirmation />}
        />

        <Route
          path="/class12/bihar/mock-test/start/:stream/:subject"
          element={<StartMockTest classNumber="12" />}
        />

        <Route
          path="/class12/bihar/mock-test/result"
          element={<MockTestResult classNumber="12" />}
        />

        {/* Chapter-wise Mock Tests (30 questions each) */}
        <Route
          path="/class10/bihar/chapter-tests/:subject"
          element={<ChapterTests classNumber="10" />}
        />
        <Route
          path="/class10/bihar/chapter-tests/:subject/:chapterIndex"
          element={<ChapterTestAttempt classNumber="10" />}
        />
        <Route
          path="/class12/bihar/chapter-tests/:subject"
          element={<ChapterTests classNumber="12" />}
        />
        <Route
          path="/class12/bihar/chapter-tests/:subject/:chapterIndex"
          element={<ChapterTestAttempt classNumber="12" />}
        />

        {/* Chapter-wise Short Notes */}
        <Route
          path="/class10/bihar/short-notes/:subject"
          element={<ChapterNotes classNumber="10" />}
        />
        <Route
          path="/class12/bihar/short-notes/:subject"
          element={<ChapterNotes classNumber="12" />}
        />

        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />

        {/* Guidance Pages */}
        <Route path="/guide" element={<Guide />} />
        <Route path="/guide/class10" element={<Class10Guide />} />
        <Route path="/guide/class12" element={<Class12Guide />} />

        {/* Info & Contact Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>

      {!isTakingMockTest && <Footer />}
    </div>
    </AuthProvider>
  );
}

export default App;
