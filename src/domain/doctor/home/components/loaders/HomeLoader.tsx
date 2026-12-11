import { View } from 'react-native';
import SkeletonLoading from 'expo-skeleton-loading';
import useTheme from '@/common/hooks/useTheme';

const HomeLoader = () => {
  const { colors } = useTheme();
  return (
    <SkeletonLoading background={colors.surface} highlight={colors.background}>
      <View
        style={{
          width: 100,
          height: 100,
          backgroundColor: colors.surface,
          borderRadius: 10,
        }}
      />
    </SkeletonLoading>
  );
};

export default HomeLoader;
