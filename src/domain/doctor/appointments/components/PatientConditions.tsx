import useTheme from '@/common/hooks/useTheme';
import { Condition } from '@/common/types/patient';
import dayjs from 'dayjs';
import { CalendarDays } from 'lucide-react-native';
import { View, Text } from 'react-native';

const PatientConditions = ({ conditions }: { conditions: Condition[] }) => {
  const { text } = useTheme();
  return (
    <View className="mb-4">
      <Text className="text-text-primary text-lg font-medium">Conditions</Text>
      {conditions.length ? (
        <View className="gap-2">
          {conditions.map((condition) => (
            <View
              className="bg-surface rounded-xl border border-border p-3"
              key={condition.id}
            >
              <View className="flex-row items-center gap-3">
                <Text className="flex-1 text-md font-medium text-text-primary">
                  {condition.name}
                </Text>
                <View
                  className={`border rounded-full px-2 py-0.5 border-border`}
                >
                  <Text className={`text-xs font-medium text-text-secondary`}>
                    {condition.status}
                  </Text>
                </View>
              </View>
              {condition.diagnosis_date ? (
                <View className="flex-row items-center gap-2 mt-1">
                  <CalendarDays color={text.secondary} size={14} />
                  <Text className="text-sm text-text-secondary">
                    {dayjs(condition.diagnosis_date).format('MMM DD, YYYY')}
                  </Text>
                </View>
              ) : null}
              {condition.note ? (
                <Text
                  numberOfLines={2}
                  className="text-sm text-text-secondary mt-1"
                >
                  {condition.note}
                </Text>
              ) : null}
            </View>
          ))}
        </View>
      ) : (
        <View className="flex-row justify-center items-center p-4 rounded-lg bg-surface/50 mt-1">
          <Text className="text-text-secondary text-xs font-medium">
            No Condition.
          </Text>
        </View>
      )}
    </View>
  );
};

export default PatientConditions;
