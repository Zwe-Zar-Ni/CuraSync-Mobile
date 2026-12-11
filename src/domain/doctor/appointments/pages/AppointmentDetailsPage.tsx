import useTheme from '@/common/hooks/useTheme';
import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { View, Pressable, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useGetAppointmentDetails,
  useGetAppointmentsByPatient,
} from '../queries';
import DoctorAppointmentCard from '@/shared/components/DoctorAppointmentCard';
import { useState } from 'react';
import PatientConditions from '../components/PatientConditions';
import PatientAllergies from '../components/PatientAllergies';
import PatientContacts from '../components/PatientContacts';
import Button from '@/shared/components/Button';
import AppointmentFormSheet from '../components/AppointmentFormSheet';
import { useTranslation } from 'react-i18next';

const AppointmentDetailsPage = () => {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { text } = useTheme();
  const { t } = useTranslation();

  const { data } = useGetAppointmentDetails(Number(id));
  const { data: history } = useGetAppointmentsByPatient(data?.patient_id ?? 0);

  const [tab, setTab] = useState<'details' | 'history'>('details');
  const [isFormVisible, setIsFormVisible] = useState(false);

  if (!data) {
    return <Text>{t('appointments.notFoundTitle')}</Text>;
  }

  return (
    <View
      className="flex-1 bg-background px-3"
      style={{ paddingTop: insets.top + 8 }}
    >
      {data.status === 'CONFIRMED' ||
      data.status === 'CHECKED_IN' ||
      data.status === 'IN_PROGRESS' ? (
        <View className="absolute bottom-6 w-full z-50 left-3">
          <Button
            onPress={() => setIsFormVisible(true)}
            text={t('appointments.updateStatus')}
            className="w-full"
          />
        </View>
      ) : null}
      <AppointmentFormSheet
        id={Number(id)}
        isVisible={isFormVisible}
        onClose={() => setIsFormVisible(false)}
      />
      <View>
        {router.canGoBack() ? (
          <Pressable onPress={() => router.back()} className="mb-4">
            <ChevronLeft color={text.secondary} size={24} />
          </Pressable>
        ) : null}
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <DoctorAppointmentCard appointment={data} />
        <View className="flex-row justify-center items-center mt-2">
          <Pressable
            className={`border border-border border-r-0 py-2 px-6 rounded-tl-lg rounded-bl-lg ${tab === 'details' ? 'bg-primary' : 'bg-surface'}`}
            onPress={() => setTab('details')}
          >
            <Text
              className={`text-base font-normal ${tab === 'details' ? 'text-white' : 'text-text-secondary'}`}
            >
              {t('appointments.details')}
            </Text>
          </Pressable>
          <Pressable
            className={`border border-border border-l-0 py-2 px-6 rounded-tr-lg rounded-br-lg ${tab === 'history' ? 'bg-primary' : 'bg-surface'}`}
            onPress={() => setTab('history')}
          >
            <Text
              className={`text-base font-normal ${tab === 'history' ? 'text-white' : 'text-text-secondary'}`}
            >
              {t('appointments.history')}
            </Text>
          </Pressable>
        </View>
        {tab === 'details' ? (
          <View className="mt-4 mb-16">
            <PatientConditions
              conditions={data.patient ? data.patient.conditions : []}
            />
            <PatientAllergies
              allergies={data.patient ? data.patient.allergies : []}
            />
            <PatientContacts
              contacts={data.patient ? data.patient.contacts : []}
            />
          </View>
        ) : (
          <View className="mt-4 mb-16">
            <Text className="text-text-primary text-lg font-medium">
              {t('appointments.historyWith', {
                name: data.patient?.name ?? history?.patient.name ?? '',
              })}
            </Text>
            {history && history.appointments && history.appointments.length
              ? history.appointments
                  .filter((app) => app.id !== Number(id))
                  .map((appointment) => (
                    <DoctorAppointmentCard
                      appointment={appointment}
                      patient={history?.patient}
                      key={appointment.id}
                    />
                  ))
              : null}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default AppointmentDetailsPage;
