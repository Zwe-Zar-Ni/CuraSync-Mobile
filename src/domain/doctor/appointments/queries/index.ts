import { ApiError, PaginatedResponse } from '@/common/types';
import { Appointment } from '@/common/types/appointment';
import { useQuery } from '@tanstack/react-query';
import appointmentService from '../services';
import { AppointmentsByPatientResponse } from '../types';

export const useGetUpcomingAppointments = () => {
  return useQuery<Appointment[], ApiError>({
    queryKey: ['upcoming-appointments'],
    queryFn: appointmentService.getUpcomingAppointments,
  });
};

export const useGetAppointments = () => {
  return useQuery<PaginatedResponse<Appointment>, ApiError>({
    queryKey: ['appointments'],
    queryFn: appointmentService.getAppointments,
  });
};

export const useGetAppointmentDetails = (id: number) => {
  return useQuery<Appointment, ApiError>({
    queryKey: ['appointment-details', id],
    queryFn: () => appointmentService.getAppointmentDetails(id),
  });
};

export const useGetAppointmentsByPatient = (patient_id: number) => {
  return useQuery<AppointmentsByPatientResponse, ApiError>({
    queryKey: ['appointments-by-patient', patient_id],
    queryFn: () => appointmentService.getAppointmentsByPatient(patient_id),
    enabled: !!patient_id && patient_id !== 0,
  });
};
