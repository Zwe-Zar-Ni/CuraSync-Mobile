import { Stack } from 'expo-router';

export const unstable_settings = {
  anchor: 'index',
};

const PatientHomeLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="doctors/[id]" options={{ headerShown: false }} />
      <Stack.Screen
        name="doctors/[id]/schedules"
        options={{ headerShown: false }}
      />
    </Stack>
  );
};

export default PatientHomeLayout;
