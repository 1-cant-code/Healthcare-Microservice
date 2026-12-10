import LoginForm from "./components/LoginForm";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <div className="login-card">
        <h1>Healthcare Platform</h1>
        <p>Welcome back! Please sign in.</p>

        <LoginForm />
      </div>
    </div>
  );
}

export default App;
