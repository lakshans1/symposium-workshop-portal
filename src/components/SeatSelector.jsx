
import { useState, useEffect } from "react";

function SeatSelector() {
  const [seatCount, setSeatCount] = useState(0);
  const [totalFee, setTotalFee] = useState(0);

  useEffect(() => {
    setTotalFee(seatCount * 2000);
  }, [seatCount]);

  return (
    <div className="seat-box">
      <h2>Seats: {seatCount}</h2>

      <button
        onClick={() =>
          setSeatCount((prev) => prev + 1)
        }
      >
        +
      </button>

      <button
        onClick={() =>
          setSeatCount((prev) => Math.max(0, prev - 1))
        }
      >
        -
      </button>

      <p>Total Fee: Rs. {totalFee}</p>
    </div>
  );
}

export default SeatSelector;
