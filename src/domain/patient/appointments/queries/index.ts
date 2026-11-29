import { ApiError, PaginatedResponse } from '@/common/types';
import { Appointment } from '@/common/types/appointment';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import appointmentService from '../services';
import { AppointmentsByDoctorResponse } from '../types';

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

export const useGetAppointmentsByDoctor = (doctor_id: number) => {
  return useQuery<AppointmentsByDoctorResponse, ApiError>({
    queryKey: ['appointments-by-doctor', doctor_id],
    queryFn: () => appointmentService.getAppointmentsByDoctor(doctor_id),
    enabled: !!doctor_id && doctor_id !== 0,
  });
};

export const useCancelAppointment = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation<[], ApiError>({
    mutationKey: ['cancel-appointment', id],
    mutationFn: () => appointmentService.cancelAppointment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointment-details', id] });
      queryClient.invalidateQueries({ queryKey: ['upcoming-appointments'] });
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
};
