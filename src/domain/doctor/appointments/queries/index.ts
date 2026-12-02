import { ApiError, PaginatedResponse } from '@/common/types';
import { Appointment, AppointmentStatus } from '@/common/types/appointment';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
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

export const useUpdateAppointment = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation<[], ApiError, AppointmentStatus>({
    mutationKey: ['update-appointment', id],
    mutationFn: (status: AppointmentStatus) =>
      appointmentService.updateAppointmentStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointment-details', id] });
      queryClient.invalidateQueries({ queryKey: ['upcoming-appointments'] });
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
};
