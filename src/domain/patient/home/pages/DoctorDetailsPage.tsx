import { router, useLocalSearchParams } from 'expo-router';
import { View, Text, Image, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGetDoctorDetails } from '../queries';
import Pulse from '@/assets/images/pulse.png';
import { Building2, CalendarDays, ChevronLeft } from 'lucide-react-native';
import useTheme from '@/common/hooks/useTheme';
import Button from '@/shared/components/Button';
import DoctorProfileImage from '@/shared/components/DoctorProfileImage';
import { useTranslation } from 'react-i18next';
import ErrorIndicator from '@/shared/components/ErrorIndicator';
import DoctorDetailsLoader from '../components/loaders/DoctorDetailsLoader';

const DoctorDetailsPage = () => {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { text } = useTheme();
  const { t } = useTranslation();

  const { data: doctor, isPending } = useGetDoctorDetails(Number(id));

  if (isPending) {
    return (
      <View className="flex-1 bg-background px-3 pt-16">
        <DoctorDetailsLoader />
      </View>
    );
  }

  if (!doctor) {
    return <ErrorIndicator title="Doctor Not Found." />;
  }

  return (
    <View
      className="flex-1 bg-background px-3"
      style={{ paddingTop: insets.top + 8 }}
    >
      <View className="absolute bottom-0 pb-4 pt-2 ml-3 flex-row justify-center items-center w-full bg-background z-50">
        <Button
          onPress={() =>
            router.push(`/patient/home/doctors/${doctor.id}/schedules`)
          }
          text={t('booking.makeAnAppointment')}
          className="w-full"
        />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => router.back()} className="p-2 pl-0">
          <ChevronLeft color={text.secondary} size={24} />
        </Pressable>
        <DoctorProfileImage url={doctor.profile_image} />
        <View className="mt-4">
          <View className="flex-row justify-between items-center gap-4">
            <Text className="text-text-primary font-bold text-xl">
              {doctor.name}
            </Text>
            <View className="bg-surface rounded-full border border-border py-1 px-2">
              <Text className="text-text-secondary font-medium text-sm">
                ★ {doctor.average_rating} / {doctor.rating_count}
              </Text>
            </View>
          </View>
          <Text className="text-text-secondary font-medium text-lg">
            {t('booking.fee', { amount: doctor.standard_consultation_fee })}
          </Text>
          <Text className="text-text-primary font-normal text-sm">
            {t('booking.totalPatients', {
              count: doctor.total_patient_count,
            })}
          </Text>
          <Text className="text-text-secondary font-normal text-sm">
            {doctor.bio}
          </Text>
        </View>
        <View className="mt-4">
          <Text className="text-lg font-semibold text-text-primary">
            {t('profile.specializations')}
          </Text>
          <View className="flex-row flex-wrap gap-4">
            {doctor.specilizations.map((spec) => (
              <View
                key={spec.name}
                className={`px-2 py-1 gap-2 flex-row items-center rounded-full border border-border bg-surface/50`}
              >
                {spec.icon_url && spec.icon_url !== '' ? (
                  <Image
                    src={spec.icon_url}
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
                <Text className="text-text-primary font-medium">
                  {spec.name}
                </Text>
              </View>
            ))}
          </View>
        </View>
        <View className="mt-4 mb-24">
          <Text className="text-lg font-semibold text-text-primary">
            {t('profile.qualifications')}
          </Text>
          {doctor.qualifications.map((qual) => (
            <View
              key={qual.name}
              className="bg-surface rounded-xl border border-border p-4 mt-2"
            >
              <View>
                <Text className="text-md font-medium text-text-primary">
                  {qual.name}
                </Text>
                <View className="flex-row items-center gap-2 mt-1">
                  <Building2 color={text.secondary} size={16} />
                  <Text
                    numberOfLines={1}
                    className="flex-1 text-sm text-text-secondary"
                  >
                    {qual.institution}
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3 mt-3">
                <View className="flex-row items-center gap-1 border border-border rounded-full px-2 py-0.5">
                  <CalendarDays color={text.secondary} size={14} />
                  <Text className="text-xs text-text-secondary">
                    {qual.year}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default DoctorDetailsPage;
