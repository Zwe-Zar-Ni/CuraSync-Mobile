import { View } from 'react-native';
import SkeletonLoading from 'expo-skeleton-loading';
import useTheme from '@/common/hooks/useTheme';

const DoctorDetailsLoader = () => {
  const { colors } = useTheme();
  return (
    <SkeletonLoading background={colors.surface} highlight={colors.background}>
      <View>
        <View className="w-52 h-52 bg-surface rounded-full" />
        <View className="w-full h-40 bg-surface rounded-xl my-4" />
        <View className="w-52 h-10 bg-surface rounded-xl" />
        <View className="flex-row gap-2 mt-2 mb-4">
          <View className="w-40 h-10 bg-surface rounded-xl" />
          <View className="w-40 h-10 bg-surface rounded-xl" />
          <View className="w-40 h-10 bg-surface rounded-xl" />
        </View>
        <View className="w-52 h-10 bg-surface rounded-xl mb-2" />
        <View className="w-full h-32 bg-surface rounded-xl mb-2" />
        <View className="w-full h-32 bg-surface rounded-xl mb-2" />
        <View className="w-full h-32 bg-surface rounded-xl mb-2" />
      </View>
    </SkeletonLoading>
  );
};

export default DoctorDetailsLoader;
