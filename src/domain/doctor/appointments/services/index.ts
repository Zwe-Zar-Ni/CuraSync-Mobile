import { httpClient } from '@/common/api/apiClient';
import { PaginatedResponse } from '@/common/types';
import { Appointment, AppointmentStatus } from '@/common/types/appointment';
import { AppointmentsByPatientResponse } from '../types';

class AppointmentService {
  async getUpcomingAppointments() {
    const response = await httpClient.get<Appointment[]>(
      '/doctors/appointments/upcoming',
    );
    return response.data;
  }
  async getAppointments() {
    const response = await httpClient.get<PaginatedResponse<Appointment>>(
      '/doctors/appointments',
    );
    return response.data;
  }
  async getAppointmentDetails(id: number) {
    const response = await httpClient.get<Appointment>(
      `/doctors/appointments/${id}`,
    );
    return response.data;
  }
  async getAppointmentsByPatient(patient_id: number) {
    const response = await httpClient.get<AppointmentsByPatientResponse>(
      `/doctors/appointments/history/${patient_id}`,
    );
    return response.data;
  }

  //? IN_PROGRESS,COMPLETED,NO_SHOW
  async updateAppointmentStatus(id: number, status: AppointmentStatus) {
    const response = await httpClient.put<[]>(`/doctors/appointments/${id}`, {
      status,
    });
    return response.data;
  }
}

const appointmentService = new AppointmentService();
export default appointmentService;
