import { AppointmentStatus } from '@/common/types/appointment';
import { View, Text } from 'react-native';

type Props = {
  status: AppointmentStatus;
};

const AppointmentStatusBadge = ({ status }: Props) => {
  return (
    <View className="px-3 py-1 rounded-full bg-background">
      <Text className="text-text-primary text-base font-medium">
        {status
          .split('_')
          .join(' ')
          .toLowerCase()
          .replace(/\b\w/g, (c) => c.toUpperCase())}
      </Text>
    </View>
  );
};

export default AppointmentStatusBadge;
