import { View } from 'react-native';
import SkeletonLoading from 'expo-skeleton-loading';
import useTheme from '@/common/hooks/useTheme';

const SpecializationsLoader = () => {
  const { colors } = useTheme();
  return (
    <SkeletonLoading background={colors.surface} highlight={colors.background}>
      <View className="flex-row gap-2">
        <View className="bg-surface rounded-full w-27 h-10" />
        <View className="bg-surface rounded-full w-27 h-10" />
        <View className="bg-surface rounded-full w-27 h-10" />
        <View className="bg-surface rounded-full w-27 h-10" />
        <View className="bg-surface rounded-full w-27 h-10" />
      </View>
    </SkeletonLoading>
  );
};

export default SpecializationsLoader;
