import { View } from 'react-native';
import SkeletonLoading from 'expo-skeleton-loading';
import useTheme from '@/common/hooks/useTheme';

export const DoctorInfoLoader = () => {
  const { colors } = useTheme();
  return (
    <SkeletonLoading background={colors.surface} highlight={colors.background}>
      <View>
        <View className="flex-row gap-2">
          <View className="w-24 h-24 bg-surface rounded-xl" />
          <View className="flex-1 gap-1">
            <View className="w-full h-8 bg-surface rounded-xl" />
            <View className="w-full h-6 bg-surface rounded-xl" />
            <View className="w-1/2 h-4 bg-surface rounded-xl" />
          </View>
          <View className="w-20 h-8 bg-surface rounded-full" />
        </View>
      </View>
    </SkeletonLoading>
  );
};

export const SlotsLoader = () => {
  const { colors } = useTheme();
  return (
    <SkeletonLoading background={colors.surface} highlight={colors.background}>
      <View>
        <View className="w-2/3 h-8 bg-surface rounded-xl mt-8" />
        <View className="flex-row gap-2 flex-wrap justify-center mt-2">
          <View className="w-[30%] h-8 bg-surface rounded-xl" />
          <View className="w-[30%] h-8 bg-surface rounded-xl" />
          <View className="w-[30%] h-8 bg-surface rounded-xl" />
          <View className="w-[30%] h-8 bg-surface rounded-xl" />
          <View className="w-[30%] h-8 bg-surface rounded-xl" />
        </View>
        <View className="w-2/3 h-8 bg-surface rounded-xl mt-4" />
        <View className="w-full h-10 bg-surface rounded-xl mb-8 mt-1" />
      </View>
    </SkeletonLoading>
  );
};
