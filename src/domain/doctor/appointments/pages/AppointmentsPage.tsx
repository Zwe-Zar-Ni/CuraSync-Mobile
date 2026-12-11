import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGetAppointments } from '../queries';
import { FlashList } from '@shopify/flash-list';
import DoctorAppointmentCard from '@/shared/components/DoctorAppointmentCard';
import { useTranslation } from 'react-i18next';

const AppointmentsPage = () => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const { data, refetch, isRefetching } = useGetAppointments();

  return (
    <View
      className="flex-1 bg-background px-3"
      style={{ paddingTop: insets.top + 8 }}
    >
      <Text className="text-text-primary text-xl font-semibold">
        {t('appointments.title')}
      </Text>
      <FlashList
        data={data ? data.data : []}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <DoctorAppointmentCard appointment={item} />}
        refreshing={isRefetching}
        onRefresh={refetch}
      />
    </View>
  );
};

export default AppointmentsPage;
