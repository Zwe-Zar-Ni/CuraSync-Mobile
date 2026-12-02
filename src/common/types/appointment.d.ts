import { DoctorResource } from './doctor';
import { PatientResource } from './patient';

export type AppointmentStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'CHECKED_IN'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'NO_SHOW';

export type Appointment = {
  id: number;
  status: AppointmentStatus;
  doctor_id: number;
  patient_id: number;
  date: string;
  start_time: string;
  end_time: string;
  reason_for_visit: string;
  consultation_fee: number;
  created_at: string;
  doctor: DoctorResource;
  patient: PatientResource;
};
