import { useState } from "react";
import AuthPage from "./components/AuthPage";
import TopBar from "./components/TopBar";
import Feed from "./components/Feed";

export default function App() {
  const [user, setUser] = useState(() => localStorage.getItem("username"));

  const login = ({ token, username }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("username", username);
    setUser(username);
  };
  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  if (!user) return <AuthPage onAuth={login} />;
  return (
    <>
      <TopBar username={user} onLogout={logout} />
      <Feed me={user} />
    </>
  );
}