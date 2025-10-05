import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AppContext } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Upload from "./pages/Upload";
import Jobs from "./pages/Jobs";
import Search from "./pages/Search";
import Resume from "./components/Resume";

// ProtectedRoute wrapper
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useContext(AppContext);
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

function App() {
  const { isLoggedIn } = useContext(AppContext);

  return (
    <div className="App flex flex-col min-h-screen">
      {isLoggedIn && <Navbar />}

      <div className="flex-grow">
        <Routes>
          {/* Login route */}
          <Route
            path="/login"
            element={isLoggedIn ? <Navigate to="/" replace /> : <Login />}
          />

          {/* Home page */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Upload />
              </ProtectedRoute>
            }
          />

          {/* Redirect /upload to / */}
          <Route
            path="/upload"
            element={<Navigate to="/" replace />}
          />

          {/* Other protected routes */}
          <Route
            path="/jobs"
            element={
              <ProtectedRoute>
                <Jobs />
              </ProtectedRoute>
            }
          />
          <Route
            path="/search"
            element={
              <ProtectedRoute>
                <Search />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resume"
            element={
              <ProtectedRoute>
                <Resume />
              </ProtectedRoute>
            }
          />

          {/* Catch-all */}
          <Route
            path="*"
            element={<Navigate to={isLoggedIn ? "/" : "/login"} replace />}
          />
        </Routes>
      </div>

      {isLoggedIn && <Footer />}
    </div>
  );
}

export default App;
