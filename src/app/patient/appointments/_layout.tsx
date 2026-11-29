import { Stack } from 'expo-router';

export const unstable_settings = {
  anchor: 'index',
};

const PatientAppointmentLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="[id]/index" options={{ headerShown: false }} />
    </Stack>
  );
};

export default PatientAppointmentLayout;
