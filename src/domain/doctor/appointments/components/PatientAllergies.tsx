import { Allergy } from '@/common/types/patient';
import { View, Text } from 'react-native';

const PatientAllergies = ({ allergies }: { allergies: Allergy[] }) => {
  return (
    <View className="mb-4">
      <Text className="text-text-primary text-lg font-medium">Allergies</Text>
      {allergies.length ? (
        <View className="gap-2">
          {allergies.map((allergy) => (
            <View
              className="bg-surface rounded-xl border border-border p-3"
              key={allergy.id}
            >
              <View className="flex-row items-center gap-3">
                <Text className="flex-1 text-md font-medium text-text-primary">
                  {allergy.name}
                </Text>
                <View
                  className={`border rounded-full px-2 py-0.5 border-border`}
                >
                  <Text className={`text-xs font-medium text-text-secondary`}>
                    {allergy.severity}
                  </Text>
                </View>
              </View>
              {allergy.note ? (
                <Text
                  numberOfLines={2}
                  className="text-sm text-text-secondary mt-2"
                >
                  {allergy.note}
                </Text>
              ) : null}
            </View>
          ))}
        </View>
      ) : (
        <View className="flex-row justify-center items-center p-4 rounded-lg bg-surface/50 mt-1">
          <Text className="text-text-secondary text-xs font-medium">
            No Allergy.
          </Text>
        </View>
      )}
    </View>
  );
};

export default PatientAllergies;
