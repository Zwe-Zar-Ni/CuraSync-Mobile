import { ApiError, PaginatedResponse } from '@/common/types';
import { Appointment } from '@/common/types/appointment';
import { useQuery } from '@tanstack/react-query';
import appointmentService from '../services';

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
