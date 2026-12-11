import { View, Text, Image, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useGetSpecializations } from '../queries';
import { FlashList } from '@shopify/flash-list';
import Pulse from '@/assets/images/pulse.png';
import SpecializationsLoader from './loaders/SpecializationsLoader';

type Props = {
  selected: number;
  onSelect: (id: number) => void;
};

const Specializations = ({ selected, onSelect }: Props) => {
  const { t } = useTranslation();
  const { data, isPending } = useGetSpecializations();

  return (
    <View className="mb-4 mt-8">
      <View className="flex-row justify-between items-center gap-4 mb-2">
        <Text className="text-text-primary text-xl font-semibold">
          {t('home.doctors')}
        </Text>
      </View>
      {isPending ? (
        <SpecializationsLoader />
      ) : (
        <FlashList
          data={data}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => onSelect(item.id)}
              className={`px-2 py-1 mr-2 gap-2 flex-row items-center rounded-full border border-border ${selected === item.id ? 'bg-primary/50' : 'bg-surface/50'}`}
            >
              {item.icon_url && item.icon_url !== '' ? (
                <Image
                  src={item.icon_url}
                  width={24}
                  height={24}
                  resizeMode="cover"
                  className="w-6 h-6 rounded-full"
                />
              ) : (
                <Image
                  source={Pulse}
                  width={24}
                  height={24}
                  resizeMode="cover"
                  className="w-8 h-8 rounded-full"
                />
              )}
              <Text className="text-text-primary font-medium">{item.name}</Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
};

export default Specializations;
