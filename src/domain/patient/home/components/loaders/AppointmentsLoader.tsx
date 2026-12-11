import { View } from 'react-native';
import SkeletonLoading from 'expo-skeleton-loading';
import useTheme from '@/common/hooks/useTheme';

const AppointmentsLoader = () => {
  const { colors } = useTheme();
  return (
    <SkeletonLoading background={colors.surface} highlight={colors.background}>
      <View>
        <View className="w-full h-40 bg-surface rounded-xl mt-4" />
      </View>
    </SkeletonLoading>
  );
};

export default AppointmentsLoader;
