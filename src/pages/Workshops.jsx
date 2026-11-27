
import { useNavigate } from "react-router-dom";
import Workshop from "../components/Workshop";

function Workshops() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="button-group">
        <button onClick={() => navigate("/")}>
          Go to Home
        </button>

        <button onClick={() => navigate("/register")}>
          Go to Register
        </button>
      </div>

      <Workshop />
    </div>
  );
}

export default Workshops;
