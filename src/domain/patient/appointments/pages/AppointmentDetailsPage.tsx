import useTheme from '@/common/hooks/useTheme';
import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { View, Pressable, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useCancelAppointment,
  useGetAppointmentDetails,
  useGetAppointmentsByDoctor,
} from '../queries';
import AppointmentStatusBadge from '@/shared/components/AppointmentStatusBadge';
import DoctorProfileImage from '@/shared/components/DoctorProfileImage';
import { FlashList } from '@shopify/flash-list';
import PatientAppointmentCard from '@/shared/components/PatientAppointmentCard';
import Button from '@/shared/components/Button';
import ErrorIndicator from '@/shared/components/ErrorIndicator';
import { useTranslation } from 'react-i18next';

const AppointmentDetailsPage = () => {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { text } = useTheme();
  const { t } = useTranslation();

  const { data } = useGetAppointmentDetails(Number(id));
  const { data: history } = useGetAppointmentsByDoctor(data?.doctor_id ?? 0);

  const cancelAppointmentMutation = useCancelAppointment(Number(id));

  const cancelAppointment = () => {
    cancelAppointmentMutation.mutate();
  };

  if (!data) {
    return (
      <ErrorIndicator
        title={t('appointments.notFoundTitle')}
        subtitle={t('appointments.notFoundSubtitle')}
        action={() => router.back()}
        actionTitle={t('appointments.goBack')}
      />
    );
  }

  return (
    <View
      className="flex-1 bg-background px-3"
      style={{ paddingTop: insets.top + 8 }}
    >
      <View className="mb-4">
        {router.canGoBack() ? (
          <Pressable onPress={() => router.back()} className="mb-4">
            <ChevronLeft color={text.secondary} size={24} />
          </Pressable>
        ) : null}
      </View>
      <View className="mb-4">
        <View className="flex-row gap-3">
          <DoctorProfileImage
            url={data.doctor?.profile_image}
            className="w-18 h-18 rounded-lg"
          />
          <View className="flex-1">
            <Text className="text-text-primary text-base font-medium">
              {data.doctor.name}
            </Text>
            <Text className="text-text-primary text-xs font-normal">
              {data.consultation_fee} MMK
            </Text>
            <Text className="text-text-primary text-sm font-medium mt-1">
              {data.date}
            </Text>
            <Text className="text-text-primary text-sm font-normal">
              {data.start_time} - {data.end_time}
            </Text>
          </View>
          <View>
            <AppointmentStatusBadge status={data.status} />
          </View>
        </View>
        <Text className="mt-1 text-text-secondary font-normal text-sm">
          {data.reason_for_visit}
        </Text>
      </View>
      {data.status === 'PENDING' || data.status === 'CONFIRMED' ? (
        <Button
          onPress={cancelAppointment}
          text={t('appointments.cancelAppointment')}
          variant="outline"
          disabled={cancelAppointmentMutation.isPending}
        />
      ) : null}
      {history && history.appointments && history.appointments.length ? (
        <FlashList
          data={history?.appointments.filter((app) => app.id !== Number(id))}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PatientAppointmentCard
              appointment={item}
              doctor={history?.doctor}
            />
          )}
          ListHeaderComponent={() => (
            <View className="mt-8">
              <Text className="text-text-primary text-lg font-medium">
                {t('appointments.historyWith', {
                  name: data.doctor.name,
                })}
              </Text>
            </View>
          )}
        />
      ) : null}
    </View>
  );
};

export default AppointmentDetailsPage;
