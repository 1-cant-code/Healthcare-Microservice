
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppointmentsPage from "./pages/AppointmentsPage";
import CallbackPage from "./pages/CallbackPage";
import RequireAuth from "./auth/RequireAuth";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <RequireAuth>
              <AppointmentsPage />
            </RequireAuth>
          }
        />

        <Route path="/callback" element={<CallbackPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
