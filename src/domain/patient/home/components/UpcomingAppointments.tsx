import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useGetUpcomingAppointments } from '../queries';
import PatientAppointmentCard from '@/shared/components/PatientAppointmentCard';

const UpcomingAppointments = () => {
  const { t } = useTranslation();
  const { data } = useGetUpcomingAppointments();

  if (!data) {
    return null;
  }

  return (
    <View className="mt-8">
      <Text className="text-text-primary text-xl font-semibold">
        {t('home.upcomingAppointments')}
      </Text>
      {data.map((app) => (
        <PatientAppointmentCard appointment={app} key={app.id} />
      ))}
    </View>
  );
};

export default UpcomingAppointments;
