import { View } from 'react-native';
import SkeletonLoading from 'expo-skeleton-loading';
import useTheme from '@/common/hooks/useTheme';

const HeadingLoader = () => {
  const { colors } = useTheme();
  return (
    <SkeletonLoading background={colors.surface} highlight={colors.background}>
      <View>
        <View
          style={{
            width: '100%',
            height: 40,
            backgroundColor: colors.surface,
            borderRadius: 10,
          }}
        />
        <View
          style={{
            width: '100%',
            height: 40,
            backgroundColor: colors.surface,
            borderRadius: 10,
            marginTop: 16,
          }}
        />
      </View>
    </SkeletonLoading>
  );
};

export default HeadingLoader;
