import { httpClient } from '@/common/api/apiClient';
import { PaginatedResponse } from '@/common/types';
import { Appointment } from '@/common/types/appointment';
import { AppointmentsByDoctorResponse } from '../types';

class AppointmentService {
  async getUpcomingAppointments() {
    const response = await httpClient.get<Appointment[]>(
      '/patients/appointments/upcoming',
    );
    return response.data;
  }
  async getAppointments() {
    const response = await httpClient.get<PaginatedResponse<Appointment>>(
      '/patients/appointments',
    );
    return response.data;
  }
  async getAppointmentDetails(id: number) {
    const response = await httpClient.get<Appointment>(
      `/patients/appointments/${id}`,
    );
    return response.data;
  }
  async getAppointmentsByDoctor(doctor_id: number) {
    const response = await httpClient.get<AppointmentsByDoctorResponse>(
      `/patients/appointments/history/${doctor_id}`,
    );
    return response.data;
  }
  async cancelAppointment(id: number) {
    const response = await httpClient.put<[]>(`/patients/appointments/${id}`);
    return response.data;
  }
}

const appointmentService = new AppointmentService();
export default appointmentService;
