
import { useState, useEffect } from "react";

function Workshop() {
  const [workshops, setWorkshops] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/workshops")
      .then((res) => res.json())
      .then((data) => setWorkshops(data))
      .catch((error) => console.log(error));
  }, []);

  const registerWorkshop = (id) => {
    const selected = workshops.find(
      (workshop) => workshop.id === id
    );

    if (selected) {
      console.log("Workshop:", selected.title);
      console.log("20% Discount:", selected.fee * 0.20);

      setWorkshops((prev) =>
        prev.map((workshop) =>
          workshop.id === id
            ? { ...workshop, registered: true }
            : workshop
        )
      );
    }
  };

  return (
    <div className="workshop-container">
      <h3>Workshops Page</h3>

      <div className="workshop-grid">
        {workshops.map((workshop) => (
          <div className="workshop-card" key={workshop.id}>
            <img src={workshop.img} alt={workshop.title} />

            <h4>{workshop.title}</h4>

            <p>Fee: Rs. {workshop.fee}</p>

            {workshop.registered ? (
              <p className="success">Already Registered</p>
            ) : (
              <>
                <p>Book Your Seat</p>

                <button
                  onClick={() => registerWorkshop(workshop.id)}
                >
                  Register Now
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Workshop;
