import { DoctorResource } from '@/common/types/doctor';

export type Consultation = {
  id: number;
  doctor: DoctorResource;
  scheduled_at: string;
  visit_type: 'virtual' | 'in_person';
};

export type DoctorSchedule = {
  id: number;
  date: string;
  start_time: string;
  end_time: string;
  slot_duration_minutes: number;
};

export type SlotsGenerationInput = {
  schedule_id: number;
  date: string;
};

export type ScheduleSlot = {
  end_time: string;
  is_taken: boolean;
  start_time: string;
};

export type SlotGenerationResponse = {
  schedule: DoctorSchedule;
  slots: ScheduleSlot[];
};

export type CreateAppointmentInput = {
  doctor_id: number;
  date: string;
  start_time: string;
  end_time: string;
  reason_for_visit: string;
};
