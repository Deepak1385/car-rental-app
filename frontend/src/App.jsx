import { useState } from "react";

import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import Personal from "./pages/Personal";
import Book from "./pages/Book";

function App() {
  const [page, setPage] = useState("signin");
  const [userEmail, setUserEmail] = useState("");

  return (
    <>
      {page === "signin" && (
        <SignIn setPage={setPage} setUserEmail={setUserEmail} />
      )}

      {page === "signup" && (
        <SignUp setPage={setPage} />
      )}

      {page === "home" && (
        <Home setPage={setPage} />
      )}

      {page === "personal" && (
        <Personal setPage={setPage} />
      )}

      {page === "book" && (
        <Book setPage={setPage} />
      )}
    </>
  );
}

export default App;
