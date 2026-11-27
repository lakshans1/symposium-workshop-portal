import { useNavigate } from "react-router-dom";

import ThemeProvider from "../components/ThemeProvider";
import ThemedComponent from "../components/ThemedComponent";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="page">

      <h3>Welcome to the Symposium Home Page</h3>

      <button onClick={() => navigate("/workshops")}>
        Go to Workshops
      </button>

      <button onClick={() => navigate("/register")}>
        Go to Register
      </button>

      <ThemeProvider>
        <ThemedComponent />
      </ThemeProvider>

    </div>
  );
}

export default Home;