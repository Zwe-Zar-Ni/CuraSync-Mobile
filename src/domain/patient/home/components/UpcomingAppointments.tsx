import { View, Text } from 'react-native';
import { useGetUpcomingAppointments } from '../queries';
import DoctorProfileImage from '@/shared/components/DoctorProfileImage';
import AppointmentStatusBadge from '@/shared/components/AppointmentStatusBadge';

const UpcomingAppointments = () => {
  const { data } = useGetUpcomingAppointments();

  if (!data) {
    return null;
  }

  return (
    <View className="mt-8">
      <Text className="text-text-primary text-xl font-semibold">
        Upcoming Appointments
      </Text>
      {data.map((app) => (
        <View key={app.id} className="my-3 p-3 bg-surface rounded-xl">
          <View className="flex-row gap-3">
            <DoctorProfileImage
              url={app.doctor?.profile_image}
              className="w-18 h-18 rounded-lg"
            />
            <View className="flex-1">
              <Text className="text-text-primary text-base font-medium">
                {app.doctor.name}
              </Text>
              <Text className="text-text-primary text-xs font-normal">
                {app.consultation_fee} MMK
              </Text>
              <Text className="text-text-primary text-sm font-medium mt-1">
                {app.date}
              </Text>
              <Text className="text-text-primary text-sm font-normal">
                {app.start_time} - {app.end_time}
              </Text>
            </View>
            <View>
              <AppointmentStatusBadge status={app.status} />
            </View>
          </View>
          <Text className="mt-1 text-text-secondary font-normal text-sm">
            {app.reason_for_visit}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default UpcomingAppointments;
