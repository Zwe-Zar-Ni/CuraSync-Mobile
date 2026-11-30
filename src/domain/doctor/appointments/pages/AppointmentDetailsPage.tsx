import useTheme from '@/common/hooks/useTheme';
import { router, useLocalSearchParams } from 'expo-router';
import {
  CalendarDays,
  ChevronLeft,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react-native';
import { View, Pressable, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useGetAppointmentDetails,
  useGetAppointmentsByPatient,
} from '../queries';
import DoctorAppointmentCard from '@/shared/components/DoctorAppointmentCard';
import { Allergy, Condition, Contact } from '@/common/types/patient';
import dayjs from 'dayjs';
import { useState } from 'react';

const PatientConditions = ({ conditions }: { conditions: Condition[] }) => {
  const { text } = useTheme();
  return (
    <View className="mb-4">
      <Text className="text-text-primary text-lg font-medium">Conditions</Text>
      {conditions.length ? (
        <View className="gap-2">
          {conditions.map((condition) => (
            <Pressable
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
            </Pressable>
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

const PatientAllergies = ({ allergies }: { allergies: Allergy[] }) => {
  return (
    <View className="mb-4">
      <Text className="text-text-primary text-lg font-medium">Allergies</Text>
      {allergies.length ? (
        <View className="gap-2">
          {allergies.map((allergy) => (
            <Pressable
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
            </Pressable>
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

const PatientContacts = ({ contacts }: { contacts: Contact[] }) => {
  const { text } = useTheme();
  return (
    <View className="mb-4">
      <Text className="text-text-primary text-lg font-medium">Contacts</Text>
      {contacts.length ? (
        <View className="gap-2">
          {contacts.map((contact) => (
            <Pressable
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
            </Pressable>
          ))}
        </View>
      ) : (
        <View className="flex-row justify-center items-center p-4 rounded-lg bg-surface/50 mt-1">
          <Text className="text-text-secondary text-xs font-medium">
            No Contact.
          </Text>
        </View>
      )}
    </View>
  );
};

const AppointmentDetailsPage = () => {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { text } = useTheme();

  const { data } = useGetAppointmentDetails(Number(id));
  const { data: history } = useGetAppointmentsByPatient(data?.patient_id ?? 0);

  const [tab, setTab] = useState<'details' | 'history'>('details');

  if (!data) {
    return <Text>No Appointment Found.</Text>;
  }

  return (
    <View
      className="flex-1 bg-background px-3"
      style={{ paddingTop: insets.top + 8 }}
    >
      <View>
        {router.canGoBack() ? (
          <Pressable onPress={() => router.back()} className="mb-4">
            <ChevronLeft color={text.secondary} size={24} />
          </Pressable>
        ) : null}
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <DoctorAppointmentCard appointment={data} />
        <View className="flex-row justify-center items-center mt-2">
          <Pressable
            className={`border border-border border-r-0 py-2 px-6 rounded-tl-lg rounded-bl-lg ${tab === 'details' ? 'bg-primary' : 'bg-surface'}`}
            onPress={() => setTab('details')}
          >
            <Text
              className={`text-base font-normal ${tab === 'details' ? 'text-white' : 'text-text-secondary'}`}
            >
              Details
            </Text>
          </Pressable>
          <Pressable
            className={`border border-border border-l-0 py-2 px-6 rounded-tr-lg rounded-br-lg ${tab === 'history' ? 'bg-primary' : 'bg-surface'}`}
            onPress={() => setTab('history')}
          >
            <Text
              className={`text-base font-normal ${tab === 'history' ? 'text-white' : 'text-text-secondary'}`}
            >
              History
            </Text>
          </Pressable>
        </View>
        {tab === 'details' ? (
          <View className="mt-4">
            <PatientConditions
              conditions={data.patient ? data.patient.conditions : []}
            />
            <PatientAllergies
              allergies={data.patient ? data.patient.allergies : []}
            />
            <PatientContacts
              contacts={data.patient ? data.patient.contacts : []}
            />
          </View>
        ) : (
          <View className="mt-4">
            <Text className="text-text-primary text-lg font-medium">
              Appointment History with{' '}
              {data.patient?.name ?? history?.patient.name}
            </Text>
            {history && history.appointments && history.appointments.length
              ? history.appointments
                  .filter((app) => app.id !== Number(id))
                  .map((appointment) => (
                    <DoctorAppointmentCard
                      appointment={appointment}
                      patient={history?.patient}
                      key={appointment.id}
                    />
                  ))
              : null}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default AppointmentDetailsPage;
