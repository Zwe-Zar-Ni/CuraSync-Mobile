import { httpClient } from '@/common/api/apiClient';
import { PaginatedResponse } from '@/common/types';
import { Appointment } from '@/common/types/appointment';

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
}

const appointmentService = new AppointmentService();
export default appointmentService;
