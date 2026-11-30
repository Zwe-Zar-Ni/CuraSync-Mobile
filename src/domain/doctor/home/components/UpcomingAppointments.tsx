import { View, Text } from 'react-native';
import { useGetUpcomingAppointments } from '../queries';
import DoctorAppointmentCard from '@/shared/components/DoctorAppointmentCard';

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
        <DoctorAppointmentCard appointment={app} key={app.id} />
      ))}
    </View>
  );
};

export default UpcomingAppointments;
