import { router, useLocalSearchParams } from 'expo-router';
import { View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useGenerateSlots,
  useGetDoctorDetails,
  useMakeAppointment,
} from '../queries';
import DoctorProfileImage from '@/shared/components/DoctorProfileImage';
import Button from '@/shared/components/Button';
import { ChevronDown, ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';
import dayjs from 'dayjs';
import { CreateAppointmentInput, ScheduleSlot } from '../types';
import TextField from '@/shared/components/TextField';
import ScheduleDateSelection from '../components/ScheduleDateSelection';
import { useTranslation } from 'react-i18next';
import useTheme from '@/common/hooks/useTheme';
import ErrorIndicator from '@/shared/components/ErrorIndicator';
import {
  DoctorInfoLoader,
  SlotsLoader,
} from '../components/loaders/ScheduleLoaders';

const DoctorSchedulesPage = () => {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const { text } = useTheme();

  const { data: doctor, isPending: isDoctorPending } = useGetDoctorDetails(
    Number(id),
  );
  const mutation = useGenerateSlots(Number(id));
  const appointmentMutation = useMakeAppointment();

  const [slots, setSlots] = useState<ScheduleSlot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<ScheduleSlot | null>(null);
  const [reason, setReason] = useState('');

  const [selectedSchedule, setSelectedSchedule] = useState({
    modal: false,
    id: 0,
    date: '',
    time: '',
  });

  const generateSlots = (schedule_id: number, date: string) => {
    setSlotsLoading(true);
    mutation.mutate(
      { schedule_id, date: dayjs(date).format('YYYY-MM-DD') },
      {
        onSuccess: (data) => setSlots(data.slots),
        onError: (error) => console.log(error),
        onSettled: () => setSlotsLoading(false),
      },
    );
  };

  const makeAppointment = () => {
    const input: CreateAppointmentInput = {
      doctor_id: Number(id),
      date: dayjs(selectedSchedule.date).format('YYYY-MM-DD'),
      start_time: selectedSlot?.start_time ?? '',
      end_time: selectedSlot?.end_time ?? '',
      reason_for_visit: reason,
    };
    appointmentMutation.mutate(input, {
      onSuccess: () => router.push('/patient/home'),
      onError: (error) => console.log(error.data),
    });
  };

  if (!doctor) {
    return <ErrorIndicator title="Doctor Not Found." />;
  }

  return (
    <View
      className="flex-1 bg-background px-3"
      style={{ paddingTop: insets.top + 8 }}
    >
      <Pressable onPress={() => router.back()} className="p-2 pl-0">
        <ChevronLeft color={text.secondary} size={24} />
      </Pressable>

      {isDoctorPending ? (
        <DoctorInfoLoader />
      ) : (
        <View className="flex-row gap-4">
          <DoctorProfileImage
            url={doctor.profile_image}
            className="w-24 h-24 rounded-xl"
          />
          <View className="flex-1">
            <View className="flex-row justify-between items-center gap-4">
              <Text className="text-text-primary font-bold text-xl">
                {doctor.name}
              </Text>
              <View className="bg-surface rounded-full border border-border py-1 px-2">
                <Text className="text-text-secondary font-medium text-sm">
                  ★ {doctor.average_rating} / {doctor.rating_count}
                </Text>
              </View>
            </View>
            <Text className="text-text-secondary font-medium text-base">
              {doctor.standard_consultation_fee} MMK
            </Text>
            <Text className="text-text-primary font-normal text-sm">
              {t('booking.totalPatients', {
                count: doctor.total_patient_count,
              })}
            </Text>
          </View>
        </View>
      )}
      <View className="mt-4">
        <Button
          onPress={() =>
            setSelectedSchedule({ ...selectedSchedule, modal: true })
          }
          disabled={isDoctorPending}
          text={
            selectedSchedule.date
              ? dayjs(selectedSchedule.date).format('DD-MM-YYYY') +
                ' ' +
                selectedSchedule.time
              : t('booking.selectSchedule')
          }
          variant="outline"
          className="rounded-xl"
          suffixIcon={<ChevronDown size={16} color={text.secondary} />}
        />
      </View>
      {slotsLoading ? (
        <SlotsLoader />
      ) : slots.length && selectedSchedule.id && selectedSchedule.date ? (
        <View className="mt-4">
          <Text className="text-text-primary font-semibold">
            {t('booking.selectSlot')}
          </Text>
          <View className="mt-2 flex-row gap-3 flex-wrap justify-center">
            {slots.map((slot) => (
              <Pressable
                key={slot.start_time}
                className={`px-4 py-2 rounded-xl border border-border ${selectedSlot?.start_time === slot.start_time ? 'bg-primary' : 'bg-surface/50'} ${slot.is_taken ? 'opacity-20' : 'opacity-100'}`}
                disabled={slot.is_taken}
                onPress={() => setSelectedSlot(slot)}
              >
                <Text
                  className={`${selectedSlot?.start_time === slot.start_time ? 'text-white' : 'text-text-primary'} font-medium`}
                >
                  {slot.start_time} - {slot.end_time}
                </Text>
              </Pressable>
            ))}
          </View>
          <Text className="text-text-primary font-semibold mt-4 mb-1">
            {t('booking.reasonForVisit')}
          </Text>
          <TextField value={reason} onChangeText={(text) => setReason(text)} />
        </View>
      ) : null}
      <Button
        text={t('booking.makeAppointment')}
        onPress={makeAppointment}
        className="mt-8"
        disabled={
          !selectedSchedule.id ||
          !selectedSchedule.date ||
          !selectedSlot?.start_time ||
          appointmentMutation.isPending ||
          isDoctorPending ||
          slotsLoading
        }
      />
      <ScheduleDateSelection
        doctorId={Number(doctor.id)}
        isVisible={selectedSchedule.modal}
        onCancel={() =>
          setSelectedSchedule({ ...selectedSchedule, modal: false })
        }
        onSelect={(id, date, time) => {
          setSelectedSchedule({
            ...selectedSchedule,
            id,
            date,
            time,
            modal: false,
          });
          setSlots([]);
          generateSlots(id, date);
        }}
      />
    </View>
  );
};

export default DoctorSchedulesPage;
