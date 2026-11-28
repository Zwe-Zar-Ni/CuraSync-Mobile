import useTheme from '@/common/hooks/useTheme';
import Button from '@/shared/components/Button';
import PasswordField from '@/shared/components/PasswordField';
import TextField from '@/shared/components/TextField';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLogin } from '../queries';
import { LoginSchema, LoginValidator } from '../validations/login';
import { setRefreshToken, setToken } from '@/common/utils/auth';
import useAuth from '@/common/hooks/useAuth';

const LoginPage = () => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { text } = useTheme();

  const { refetch } = useAuth();
  const { mutate, isPending } = useLogin();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginSchema>({
    resolver: zodResolver(LoginValidator),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: LoginSchema) => {
    mutate(data, {
      onSuccess: async (response) => {
        await setToken(response.access_token);
        await setRefreshToken(response.refresh_token);
        await refetch();
        router.push('/doctor/home');
      },
      onError: (error) => {
        console.log(error);
        setError('email', { message: error.data.message });
      },
    });
  };

  return (
    <View
      className="flex-1 bg-background px-3"
      style={{ paddingTop: insets.top + 16 }}
    >
      <View className="mb-4">
        {router.canGoBack() ? (
          <Pressable onPress={() => router.back()} className="mb-4">
            <ChevronLeft color={text.secondary} size={24} />
          </Pressable>
        ) : null}
        <Text className="text-3xl  leading-12  font-medium text-text-primary">
          {t('auth.welcomeBack')}
        </Text>
        <Text className="font-medium text-text-secondary">
          {t('auth.welcomeBackToCuraSync')}
        </Text>
      </View>
      <View className="gap-4">
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              label={t('labels.email')}
              placeholder="Enter your email"
              error={errors.email ? errors.email.message : undefined}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <PasswordField
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              label={t('labels.password')}
              placeholder="Enter your password"
              error={errors.password ? errors.password.message : undefined}
              autoCapitalize="none"
            />
          )}
        />

        <Button
          onPress={handleSubmit(onSubmit)}
          text={t('actions.login')}
          className="mt-4"
          disabled={isSubmitting || isPending}
        />
      </View>
      <View className="flex-row justify-center gap-1 mt-6">
        <Text className="text-text-primary">{t('auth.dontHaveAnAccount')}</Text>
        <Pressable onPress={() => router.push('/auth/register')}>
          <Text className="text-primary underline">
            {t('auth.createAccount')}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default LoginPage;
