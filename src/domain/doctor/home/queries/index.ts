import { ApiError } from '@/common/types';
import { Appointment } from '@/common/types/appointment';
import { useQuery } from '@tanstack/react-query';
import homeService from '../services';

export const useGetUpcomingAppointments = () => {
  return useQuery<Appointment[], ApiError>({
    queryKey: ['upcoming-appointments'],
    queryFn: homeService.getUpcomingAppointments,
  });
};
