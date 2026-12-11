import useTheme from '@/common/hooks/useTheme';
import { View, Text, Pressable } from 'react-native';
import Button from '@/shared/components/Button';
import { X } from 'lucide-react-native';
import Modal from 'react-native-modal';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import { useGetDoctorSchedules } from '../queries';
import { useState } from 'react';

type Props = {
  doctorId: number;
  onCancel: () => void;
  onSelect: (id: number, date: string, time: string) => void;
  isVisible: boolean;
};

const ScheduleDateSelection = ({
  onCancel,
  isVisible,
  doctorId,
  onSelect,
}: Props) => {
  const { text } = useTheme();
  const { t } = useTranslation();

  const { data: schedules } = useGetDoctorSchedules(doctorId);

  const [selectedSchedule, setSelectedSchedule] = useState({
    id: 0,
    date: '',
    time: '',
  });

  return (
    <Modal
      style={{ justifyContent: 'flex-end', margin: 0 }}
      backdropColor={'#0C0C0C'}
      onBackButtonPress={onCancel}
      onBackdropPress={onCancel}
      isVisible={isVisible}
    >
      <View className="bg-background">
        <View className="relative bg-surface py-3 px-2 items-center">
          <Text className="text-md text-text-primary font-medium">
            {t('booking.selectAvailableDate')}
          </Text>
          <View className="absolute top-3 right-4">
            <Pressable onPress={onCancel}>
              <X color={text.secondary} />
            </Pressable>
          </View>
        </View>
        <View className="px-2 mt-4 flex-row flex-wrap">
          {schedules?.length ? (
            schedules.map((sche) => (
              <View className="w-1/2 p-2" key={sche.id}>
                <Pressable
                  className={`rounded-xl  px-2 py-1 ${selectedSchedule.id === sche.id ? 'bg-primary/50' : 'bg-surface/50'}`}
                  onPress={() =>
                    setSelectedSchedule({
                      ...selectedSchedule,
                      id: sche.id,
                      date: sche.date,
                      time: sche.start_time + ' - ' + sche.end_time,
                    })
                  }
                >
                  <Text className="text-text-primary text-base font-medium">
                    {dayjs(sche.date).format('DD-MM-YYYY')}
                  </Text>
                  <Text className="text-text-secondary text-sm font-regular">
                    {sche.start_time} - {sche.end_time}
                  </Text>
                </Pressable>
              </View>
            ))
          ) : (
            <Text className="text-sm text-text-secondary p-2">
              {t('booking.noActiveSchedule')}
            </Text>
          )}
        </View>
        <View className="px-4 mt-4 pb-6 gap-3">
          <Button
            text={t('booking.select')}
            onPress={() =>
              onSelect(
                selectedSchedule.id,
                selectedSchedule.date,
                selectedSchedule.time,
              )
            }
            disabled={false}
          />
          <Button
            text={t('actions.cancel')}
            variant="outline"
            onPress={onCancel}
            disabled={false}
          />
        </View>
      </View>
    </Modal>
  );
};

export default ScheduleDateSelection;
