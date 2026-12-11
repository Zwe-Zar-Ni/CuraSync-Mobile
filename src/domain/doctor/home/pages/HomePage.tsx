import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Heading from '../components/Heading';
import { FlashList } from '@shopify/flash-list';
import UpcomingAppointments from '../components/UpcomingAppointments';
import HomeLoader from '../components/loaders/HomeLoader';

const renderItems = [
  {
    label: 'heading',
    component: <Heading />,
  },
  {
    label: 'upcoming-appointments',
    component: <UpcomingAppointments />,
  },
] as const;

const DoctorHomePage = () => {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 bg-background px-3"
      style={{ paddingTop: insets.top + 8 }}
    >
      <HomeLoader />
      <FlashList
        data={renderItems}
        keyExtractor={(item) => item.label}
        renderItem={({ item }) => item.component}
      />
    </View>
  );
};

export default DoctorHomePage;
