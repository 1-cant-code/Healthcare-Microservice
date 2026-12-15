
import { useEffect, useState } from "react";
import { appointmentApi } from "../api/appointmentApi";
import type { Appointment } from "../types/appointment";
import AuthStatus from "../components/AuthStatus";

function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAppointments = async () => {
      try {
        const data = await appointmentApi.getAppointments();
        setAppointments(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load appointments");
      } finally {
        setLoading(false);
      }
    };

    loadAppointments();
  }, []);

  return (
    <div>
      <AuthStatus />

      <h1>Appointments</h1>

      {loading && <p>Loading appointments...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && appointments.length === 0 && (
        <p>No appointments found.</p>
      )}

      {!loading && !error && appointments.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Practitioner ID</th>
              <th>Start time</th>
              <th>End time</th>
              <th>Status</th>
              <th>Reason</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.patientId}</td>
                <td>{appointment.practitionerId}</td>
                <td>{appointment.startTime}</td>
                <td>{appointment.endTime}</td>
                <td>{appointment.status ?? "-"}</td>
                <td>{appointment.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AppointmentsPage;
