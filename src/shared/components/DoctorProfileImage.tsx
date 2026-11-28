import { Image } from 'react-native';
import DoctorProfile from '@/assets/images/doctor-profile.png';

type Props = {
  className?: string;
  url?: string;
};

const DoctorProfileImage = ({ className, url }: Props) => {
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
      source={DoctorProfile}
      className={className ?? 'w-52 h-52 rounded-full'}
      resizeMode="cover"
      width={52}
      height={52}
    />
  );
};

export default DoctorProfileImage;
