import { ApiError } from '@/common/types';
import homeService from '../services';
import { useMutation, useQuery } from '@tanstack/react-query';
import { DoctorResource, Specialization } from '@/common/types/doctor';
import {
  CreateAppointmentInput,
  DoctorSchedule,
  SlotGenerationResponse,
  SlotsGenerationInput,
} from '../types';
import { Appointment } from '@/common/types/appointment';

export const useGetSpecializations = () => {
  return useQuery<Specialization[], ApiError>({
    queryKey: ['specializations'],
    queryFn: homeService.getSpecializations,
  });
};

export const useGetSpecializationDetails = (id: number) => {
  return useQuery<Specialization, ApiError>({
    queryKey: ['specialization-details', id],
    queryFn: () => homeService.getSpecializationDetails(id),
  });
};

export const useGetDoctorDetails = (id: number) => {
  return useQuery<DoctorResource, ApiError>({
    queryKey: ['doctor-details', id],
    queryFn: () => homeService.getDoctorDetails(id),
  });
};

export const useGetDoctorSchedules = (id: number) => {
  return useQuery<DoctorSchedule[], ApiError>({
    queryKey: ['doctor-schedules', id],
    queryFn: () => homeService.getDoctorSchedules(id),
  });
};

export const useGenerateSlots = (id: number) => {
  return useMutation<SlotGenerationResponse, ApiError, SlotsGenerationInput>({
    mutationKey: ['slots-generation', id],
    mutationFn: (input) => homeService.generateSlots(id, input),
  });
};

export const useMakeAppointment = () => {
  return useMutation<[], ApiError, CreateAppointmentInput>({
    mutationKey: ['make-appointment'],
    mutationFn: (input) => homeService.makeAppointment(input),
  });
};

export const useGetUpcomingAppointments = () => {
  return useQuery<Appointment[], ApiError>({
    queryKey: ['upcoming-appointments'],
    queryFn: homeService.getUpcomingAppointments,
  });
};
