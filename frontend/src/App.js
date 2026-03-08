import React from "react";
import { AuthProvider } from "./context/AuthContext";
import LoginRegister from "./pages/LoginRegister";
import ImagesPage from "./pages/ImagesPage";

function App() {
  const token = localStorage.getItem("token");

  return (
    <AuthProvider>
      {token ? <ImagesPage /> : <LoginRegister />}
    </AuthProvider>
  );
}

export default App;
