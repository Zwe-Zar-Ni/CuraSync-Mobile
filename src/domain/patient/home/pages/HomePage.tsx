import { View, Text } from 'react-native';
import Heading from '../components/Heading';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Specializations from '../components/Specializations';
import { FlashList } from '@shopify/flash-list';
import DoctorCard from '../components/DoctorCard';
import { useGetSpecializationDetails } from '../queries';
import { useState } from 'react';
import UpcomingAppointments from '../components/UpcomingAppointments';
import { useTranslation } from 'react-i18next';

const PatientHomePage = () => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const [selectedSpecialization, setSelectedSpecialization] = useState(1);
  const { data: specialization } = useGetSpecializationDetails(
    selectedSpecialization,
  );

  return (
    <View
      className="flex-1 bg-background px-3"
      style={{ paddingTop: insets.top + 8 }}
    >
      <FlashList
        data={specialization?.doctors}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        ListHeaderComponent={() => (
          <>
            <Heading />
            <UpcomingAppointments />
            <Specializations
              selected={selectedSpecialization}
              onSelect={setSelectedSpecialization}
            />
          </>
        )}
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
    </View>
  );
};

export default PatientHomePage;
