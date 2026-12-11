import useTheme from '@/common/hooks/useTheme';
import { AppointmentStatus } from '@/common/types/appointment';
import { X } from 'lucide-react-native';
import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import Modal from 'react-native-modal';
import { useUpdateAppointment } from '../queries';
import Button from '@/shared/components/Button';
import { useTranslation } from 'react-i18next';

type Props = {
  id: number;
  isVisible: boolean;
  onClose: () => void;
};

const AVAILABLE_STATUSES: AppointmentStatus[] = [
  'IN_PROGRESS',
  'COMPLETED',
  'NO_SHOW',
];

const STATUS_KEYS: Record<AppointmentStatus, string> = {
  PENDING: 'appointmentStatus.pending',
  CONFIRMED: 'appointmentStatus.confirmed',
  CHECKED_IN: 'appointmentStatus.checkedIn',
  IN_PROGRESS: 'appointmentStatus.inProgress',
  COMPLETED: 'appointmentStatus.completed',
  CANCELLED: 'appointmentStatus.cancelled',
  NO_SHOW: 'appointmentStatus.noShow',
};

const AppointmentFormSheet = ({ isVisible, onClose, id }: Props) => {
  const { text } = useTheme();
  const { t } = useTranslation();

  const [selectedStatus, setSelectedStatus] =
    useState<AppointmentStatus | null>(null);

  const mutation = useUpdateAppointment(id);

  const updateAppointment = () => {
    if (selectedStatus === null) return;
    mutation.mutate(selectedStatus, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <Modal
      style={{ justifyContent: 'flex-end', margin: 0 }}
      backdropColor={'#0C0C0C'}
      avoidKeyboard
      onBackButtonPress={onClose}
      onBackdropPress={onClose}
      isVisible={isVisible}
    >
      <View className="bg-background">
        <View className="relative bg-surface py-3 px-2 items-center">
          <Text className="text-md text-text-primary font-medium">
            {t('appointments.updateStatusTitle')}
          </Text>
          <View className="absolute top-3 right-4">
            <Pressable onPress={onClose}>
              <X color={text.secondary} />
            </Pressable>
          </View>
        </View>
        <View className="flex-row items-center gap-3 my-8">
          {AVAILABLE_STATUSES.map((status) => (
            <Pressable
              key={status}
              onPress={() => setSelectedStatus(status)}
              className={`py-3 px-4 border rounded-full border-border ${selectedStatus === status ? 'bg-primary' : 'bg-surface'}`}
            >
              <Text
                className={`text-base font-normal ${selectedStatus === status ? 'text-white' : 'text-text-primary'}`}
              >
                {t(STATUS_KEYS[status])}
              </Text>
            </Pressable>
          ))}
        </View>
        <View className="px-4 pb-6 gap-3">
          <Button
            text={t('actions.save')}
            onPress={updateAppointment}
            disabled={mutation.isPending || selectedStatus === null}
          />
          <Button
            text={t('actions.cancel')}
            variant="outline"
            onPress={onClose}
            disabled={mutation.isPending}
          />
        </View>
      </View>
    </Modal>
  );
};

export default AppointmentFormSheet;
