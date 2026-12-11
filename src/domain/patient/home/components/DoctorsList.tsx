import { DoctorResource } from '@/common/types/doctor';
import { FlashList } from '@shopify/flash-list';
import { View, Text } from 'react-native';
import DoctorCard from './DoctorCard';
import { useTranslation } from 'react-i18next';
import DoctorsLoader from './loaders/DoctorsLoader';

type Props = {
  isPending: boolean;
  doctors: DoctorResource[];
};

const DoctorsList = ({ doctors, isPending }: Props) => {
  const { t } = useTranslation();

  if (isPending) {
    return <DoctorsLoader />;
  }

  return (
    <FlashList
      data={doctors}
      showsVerticalScrollIndicator={false}
      numColumns={2}
      renderItem={({ item, index }) => (
        <View className={`${index % 2 === 0 ? 'pr-1' : 'pl-1'}`}>
          <DoctorCard doctor={item} />
        </View>
      )}
      ListFooterComponent={() => <View className="h-12" />}
      ListEmptyComponent={() => (
        <View className="flex-row justify-center items-center py-12">
          <Text className="text-text-primary">{t('home.emptyDoctors')}</Text>
        </View>
      )}
    />
  );
};

export default DoctorsList;
