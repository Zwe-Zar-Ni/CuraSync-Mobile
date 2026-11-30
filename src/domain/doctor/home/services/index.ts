import { httpClient } from '@/common/api/apiClient';
import { Appointment } from '@/common/types/appointment';

class HomeService {
  async getUpcomingAppointments() {
    const response = await httpClient.get<Appointment[]>(
      '/doctors/appointments/upcoming',
    );
    return response.data;
  }
}

const homeService = new HomeService();

export default homeService;
