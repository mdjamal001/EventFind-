import NavBar from "./components/layout/NavBar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import EventPage from "./pages/EventPage";
import HistoryPage from "./pages/HistoryPage";
import HostNewPage from "./pages/HostNewPage";
import Layout from "./Layout";
import ScrollToTop from "./components/utils/ScrollToTop";
import { PageProvider } from "./contexts/PageContext";
import MyEvents from "./pages/MyEvents";
import { ThemeProvider } from "./contexts/ThemeContext";
import LogIn from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import BookingPage from "./pages/BookingPage";
import RegistrationPage from "./pages/RegistrationPage";
import { ProtectedRoute } from "./components/common/ProtectedRoute";
import HostEventPage from "./pages/HostEventPage";
import ProfilePage from "./pages/ProfilePage";
import EditEventPage from "./pages/EditEventPage";

const App = () => {
  return (
    <PageProvider>
      <ThemeProvider>
        <BrowserRouter>
          <ScrollToTop />

          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/u/:username" element={<ProfilePage />} />
              <Route path="/events/event/:id" element={<EventPage />} />
              <Route path="/hostevents/event/:id" element={<HostEventPage />} />

              <Route element={<ProtectedRoute />}>
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/hostnew" element={<HostNewPage />} />
                <Route path="/hostevents/edit/:id" element={<EditEventPage />} />
                <Route path="/myevents" element={<MyEvents />} />
                <Route path="/bookEvent/:id" element={<BookingPage />} />
                <Route
                  path="/qr/:registrationId"
                  element={<RegistrationPage />}
                />
              </Route>
            </Route>


            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<LogIn />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </PageProvider>
  );
};


export default App;
