import { View } from 'react-native';
import SkeletonLoading from 'expo-skeleton-loading';
import useTheme from '@/common/hooks/useTheme';

const DoctorsLoader = () => {
  const { colors } = useTheme();
  return (
    <View>
      <SkeletonLoading
        background={colors.surface}
        highlight={colors.background}
      >
        <View className="flex-row flex-wrap gap-2 justify-center">
          <View className="bg-surface w-[48%] h-60 rounded-xl" />
          <View className="bg-surface w-[48%] h-60 rounded-xl" />
          <View className="bg-surface w-[48%] h-60 rounded-xl" />
          <View className="bg-surface w-[48%] h-60 rounded-xl" />
          <View className="bg-surface w-[48%] h-60 rounded-xl" />
          <View className="bg-surface w-[48%] h-60 rounded-xl" />
        </View>
      </SkeletonLoading>
    </View>
  );
};

export default DoctorsLoader;
