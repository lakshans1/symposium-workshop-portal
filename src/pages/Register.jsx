
import { useNavigate } from "react-router-dom";
import SeatSelector from "../components/SeatSelector";
import RegistrationForm from "../components/RegistrationForm";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="button-group">
        <button onClick={() => navigate("/")}>
          Go to Home
        </button>

        <button onClick={() => navigate("/workshops")}>
          Go to Workshops
        </button>
      </div>

      <h3>Registration Page</h3>

      <div className="registration-layout">
        <SeatSelector />
        <RegistrationForm />
      </div>
    </div>
  );
}

export default Register;
