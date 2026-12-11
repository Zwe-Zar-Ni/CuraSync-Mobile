import { AppointmentStatus } from '@/common/types/appointment';
import { useTranslation } from 'react-i18next';
import { View, Text } from 'react-native';

type Props = {
  status: AppointmentStatus;
};

const STATUS_KEYS: Record<AppointmentStatus, string> = {
  PENDING: 'appointmentStatus.pending',
  CONFIRMED: 'appointmentStatus.confirmed',
  CHECKED_IN: 'appointmentStatus.checkedIn',
  IN_PROGRESS: 'appointmentStatus.inProgress',
  COMPLETED: 'appointmentStatus.completed',
  CANCELLED: 'appointmentStatus.cancelled',
  NO_SHOW: 'appointmentStatus.noShow',
};

const AppointmentStatusBadge = ({ status }: Props) => {
  const { t } = useTranslation();

  return (
    <View className="px-3 py-1 rounded-full bg-background">
      <Text className="text-text-primary text-base font-medium">
        {t(STATUS_KEYS[status])}
      </Text>
    </View>
  );
};

export default AppointmentStatusBadge;
