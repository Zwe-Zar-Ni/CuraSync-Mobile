import { Stack } from 'expo-router';

const PatientAppointmentLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
};

export default PatientAppointmentLayout;
