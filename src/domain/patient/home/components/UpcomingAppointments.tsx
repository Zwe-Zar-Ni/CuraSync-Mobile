import { View, Text } from 'react-native';
import { useGetUpcomingAppointments } from '../queries';
import PatientAppointmentCard from '@/shared/components/PatientAppointmentCard';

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
        <PatientAppointmentCard appointment={app} key={app.id} />
      ))}
    </View>
  );
};

export default UpcomingAppointments;
