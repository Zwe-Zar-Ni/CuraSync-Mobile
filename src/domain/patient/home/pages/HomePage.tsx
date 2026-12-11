import { View } from 'react-native';
import Heading from '../components/Heading';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Specializations from '../components/Specializations';
import { FlashList } from '@shopify/flash-list';
import { useGetSpecializationDetails } from '../queries';
import { useState } from 'react';
import UpcomingAppointments from '../components/UpcomingAppointments';
import DoctorsList from '../components/DoctorsList';

const PatientHomePage = () => {
  const insets = useSafeAreaInsets();

  const [selectedSpecialization, setSelectedSpecialization] = useState(1);
  const { data: specialization, isPending } = useGetSpecializationDetails(
    selectedSpecialization,
  );

  const renderItems = [
    {
      label: 'heading',
      component: <Heading />,
    },
    {
      label: 'upcoming-appointments',
      component: <UpcomingAppointments />,
    },
    {
      label: 'specializations',
      component: (
        <Specializations
          selected={selectedSpecialization}
          onSelect={setSelectedSpecialization}
        />
      ),
    },
    {
      label: 'doctors-list',
      component: (
        <DoctorsList
          doctors={specialization?.doctors ?? []}
          isPending={isPending}
        />
      ),
    },
  ] as const;

  return (
    <View
      className="flex-1 bg-background px-3"
      style={{ paddingTop: insets.top + 8 }}
    >
      <FlashList
        data={renderItems}
        keyExtractor={(item) => item.label}
        renderItem={({ item }) => item.component}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default PatientHomePage;
