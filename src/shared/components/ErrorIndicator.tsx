import { View, Text } from 'react-native';
import Button from './Button';

type Props = {
  title: string;
  subtitle?: string;
  actionTitle?: string;
  action?: () => void;
};

const ErrorIndicator = ({ title, subtitle, actionTitle, action }: Props) => {
  return (
    <View className="flex-1 flex-col justify-center items-center px-4 gap-3 bg-background">
      <Text className="text-lg font-medium text-text-primary">{title}</Text>
      {subtitle && <Text className="text-text-secondary">{subtitle}</Text>}
      {actionTitle && action && (
        <Button
          text={actionTitle}
          onPress={action}
          variant="outline"
          className="w-full"
        />
      )}
    </View>
  );
};

export default ErrorIndicator;
