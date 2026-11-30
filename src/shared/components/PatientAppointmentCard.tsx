import { Appointment } from '@/common/types/appointment';
import { View, Text, Pressable } from 'react-native';
import AppointmentStatusBadge from './AppointmentStatusBadge';
import DoctorProfileImage from './DoctorProfileImage';
import { router } from 'expo-router';
import { DoctorResource } from '@/common/types/doctor';

type Props = {
  appointment: Appointment;
  doctor?: DoctorResource;
};

const PatientAppointmentCard = ({ appointment, doctor }: Props) => {
  return (
    <Pressable
      onPress={() =>
        router.push(`/patient/appointments/${appointment.id}`, {
          withAnchor: true,
        })
      }
      className="my-3 p-3 bg-surface rounded-xl"
    >
      <View className="flex-row gap-3">
        <DoctorProfileImage
          url={
            doctor ? doctor.profile_image : appointment.doctor?.profile_image
          }
          className="w-18 h-18 rounded-lg"
        />
        <View className="flex-1">
          <Text className="text-text-primary text-base font-medium">
            {doctor
              ? doctor.name
              : appointment.doctor
                ? appointment.doctor.name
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

export default PatientAppointmentCard;
