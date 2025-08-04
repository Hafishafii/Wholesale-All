import HeaderLayout from "../components/layouts/HeaderLayout";
import { UserProfilePage } from "../features/userProfile";

const UserProfile = () => {
  return (
    <HeaderLayout>
      <UserProfilePage />
    </HeaderLayout>
  );
};

export default UserProfile;
