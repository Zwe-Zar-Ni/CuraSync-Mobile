import { Appointment } from '@/common/types/appointment';
import { DoctorResource } from '@/common/types/doctor';

export type AppointmentsByDoctorResponse = {
  appointments: Appointment[];
  doctor: DoctorResource;
};
