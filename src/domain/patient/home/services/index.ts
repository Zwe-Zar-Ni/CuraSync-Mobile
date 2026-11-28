import { httpClient } from '@/common/api/apiClient';
import { DoctorResource, Specialization } from '@/common/types/doctor';
import {
  CreateAppointmentInput,
  DoctorSchedule,
  SlotGenerationResponse,
  SlotsGenerationInput,
} from '../types';
import { Appointment } from '@/common/types/appointment';

class HomeService {
  async getSpecializations() {
    const response = await httpClient.get<Specialization[]>(
      '/public/specializations',
    );
    return response.data;
  }

  async getSpecializationDetails(id?: number) {
    const response = await httpClient.get<Specialization>(
      `/public/specializations/${id}`,
    );
    return response.data;
  }

  async getDoctorDetails(id?: number) {
    const response = await httpClient.get<DoctorResource>(
      `/public/doctors/${id}`,
    );
    return response.data;
  }

  async getDoctorSchedules(id: number) {
    const response = await httpClient.get<DoctorSchedule[]>(
      `/public/doctors/${id}/schedules`,
    );
    return response.data;
  }

  async generateSlots(id: number, input: SlotsGenerationInput) {
    const response = await httpClient.post<SlotGenerationResponse>(
      `/public/doctors/${id}/schedules/slots`,
      input,
    );
    return response.data;
  }

  async makeAppointment(input: CreateAppointmentInput) {
    const response = await httpClient.post<[]>(`/patients/appointments`, input);
    return response.data;
  }

  async getUpcomingAppointments() {
    const response = await httpClient.get<Appointment[]>(
      '/patients/appointments/upcoming',
    );
    return response.data;
  }
}

const homeService = new HomeService();

export default homeService;
