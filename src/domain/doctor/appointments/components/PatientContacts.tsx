import useTheme from '@/common/hooks/useTheme';
import { Contact } from '@/common/types/patient';
import { Mail, MapPin, Phone } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View, Text } from 'react-native';

const PatientContacts = ({ contacts }: { contacts: Contact[] }) => {
  const { text } = useTheme();
  const { t } = useTranslation();

  return (
    <View className="mb-4">
      <Text className="text-text-primary text-lg font-medium">
        {t('contacts.title')}
      </Text>
      {contacts.length ? (
        <View className="gap-2">
          {contacts.map((contact) => (
            <View
              className="bg-surface rounded-xl border border-border p-4"
              key={contact.id}
            >
              <View className="flex-row items-center gap-3">
                <Text className="flex-1 text-md font-medium text-text-primary">
                  {contact.name}
                </Text>
              </View>
              <View className="gap-2 mt-2">
                <View className="flex-row items-center gap-2">
                  <Phone color={text.secondary} size={16} />
                  <Text className="text-sm text-text-secondary flex-1">
                    {contact.phone_number}
                  </Text>
                </View>
                {contact.email ? (
                  <View className="flex-row items-center gap-2">
                    <Mail color={text.secondary} size={16} />
                    <Text className="text-sm text-text-secondary flex-1">
                      {contact.email}
                    </Text>
                  </View>
                ) : null}
                {contact.address ? (
                  <View className="flex-row items-center gap-2">
                    <MapPin color={text.secondary} size={16} />
                    <Text
                      numberOfLines={2}
                      className="text-sm text-text-secondary flex-1"
                    >
                      {contact.address}
                    </Text>
                  </View>
                ) : null}
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View className="flex-row justify-center items-center p-4 rounded-lg bg-surface/50 mt-1">
          <Text className="text-text-secondary text-xs font-medium">
            {t('appointments.noContacts')}
          </Text>
        </View>
      )}
    </View>
  );
};

export default PatientContacts;
