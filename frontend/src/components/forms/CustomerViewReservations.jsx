// Logged-in customer ki bookings lane wala API helper import hai.
import { useEffect, useState } from 'react';
import { getMyReservations } from '../../services/api';

// Customer ki apni table reservations list karta hai.
function CustomerViewReservations() {
  // Reservation list, loading aur error ka UI state.
  const [reservations, setReservations] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(true);

  // Page load par customer ki reservations backend se mangwata hai.
  useEffect(() => {
    async function loadReservations() {
      try {
        const result = await getMyReservations();
        setReservations(result.data);
      } catch (error) {
        console.error('Error fetching customer reservations:', error);
        setLoadError(error.response?.data?.message || 'Unable to load your reservations.');
      } finally {
        setLoading(false);
      }
    }

    loadReservations();
  }, []);

  // Loading, error, empty result ya reservations table dikhata hai.
  return (
    <div className="admin-card mx-auto mb-4">
      <h3 className="mb-4">My Reservations</h3>
      {loading ? (
        <p className="mb-0">Loading your reservations...</p>
      ) : loadError ? (
        <p className="text-danger mb-0" role="alert">{loadError}</p>
      ) : reservations.length === 0 ? (
        <p className="mb-0">You have not made any reservations yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Phone</th>
                <th scope="col">Date</th>
                <th scope="col">Time</th>
                <th scope="col">Guests</th>
                <th scope="col">Special Request</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation._id}>
                  <td>{reservation.name}</td>
                  <td>{reservation.phone}</td>
                  <td>{reservation.date}</td>
                  <td>{reservation.time}</td>
                  <td>{reservation.guests}</td>
                  <td>{reservation.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default CustomerViewReservations;
