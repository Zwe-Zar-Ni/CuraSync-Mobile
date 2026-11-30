import { Image } from 'react-native';
import UserProfile from '@/assets/images/user-profile.png';

type Props = {
  className?: string;
  url?: string;
};

const PatientProfileImage = ({ className, url }: Props) => {
  return url && url !== '' ? (
    <Image
      src={url}
      className={className ?? 'w-52 h-52 rounded-full'}
      resizeMode="cover"
      width={52}
      height={52}
    />
  ) : (
    <Image
      source={UserProfile}
      className={className ?? 'w-52 h-52 rounded-full'}
      resizeMode="cover"
      width={52}
      height={52}
    />
  );
};

export default PatientProfileImage;
