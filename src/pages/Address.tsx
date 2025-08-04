// import Topbar from "../components/ui/Topbar"

import StackHeaderLayout from "../components/layouts/StackHeaderLayout";
import ChangeAddressPage from "../features/address/components/ChangeAddress";

const Address = () => {
  return (
    <StackHeaderLayout className="Change Address">
      <ChangeAddressPage />
    </StackHeaderLayout>
  );
};

export default Address;
