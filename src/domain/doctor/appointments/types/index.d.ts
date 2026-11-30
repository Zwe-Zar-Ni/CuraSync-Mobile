import { Appointment } from '@/common/types/appointment';
import { PatientResource } from '@/common/types/patient';

export type AppointmentsByPatientResponse = {
  appointments: Appointment[];
  patient: PatientResource;
};
