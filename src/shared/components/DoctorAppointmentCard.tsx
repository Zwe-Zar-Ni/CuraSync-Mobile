import { Appointment } from '@/common/types/appointment';
import { View, Text, Pressable } from 'react-native';
import AppointmentStatusBadge from './AppointmentStatusBadge';
import { router } from 'expo-router';
import { PatientResource } from '@/common/types/patient';
import PatientProfileImage from './PatientProfileImage';

type Props = {
  appointment: Appointment;
  patient?: PatientResource;
};

const DoctorAppointmentCard = ({ appointment, patient }: Props) => {
  return (
    <Pressable
      onPress={() =>
        router.push(`/doctor/appointments/${appointment.id}`, {
          withAnchor: true,
        })
      }
      className="my-3 p-3 bg-surface rounded-xl"
    >
      <View className="flex-row gap-3">
        <PatientProfileImage
          url={
            patient ? patient.profile_image : appointment.patient?.profile_image
          }
          className="w-18 h-18 rounded-lg"
        />
        <View className="flex-1">
          <Text className="text-text-primary text-base font-medium">
            {patient
              ? patient?.name
              : appointment.patient
                ? appointment.patient?.name
                : ''}
          </Text>
          <Text className="text-text-primary text-xs font-normal">
            {appointment.consultation_fee} MMK
          </Text>
          <Text className="text-text-primary text-sm font-medium mt-1">
            {appointment.date}
          </Text>
          <Text className="text-text-primary text-sm font-normal">
            {appointment.start_time} - {appointment.end_time}
          </Text>
        </View>
        <View>
          <AppointmentStatusBadge status={appointment.status} />
        </View>
      </View>
      <Text className="mt-1 text-text-secondary font-normal text-sm">
        {appointment.reason_for_visit}
      </Text>
    </Pressable>
  );
};

export default DoctorAppointmentCard;
