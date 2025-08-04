import { renderIcons } from "../utlis/renderIcons";

interface Props {
  title: string;
  description: string;
}
const CustomCard = ({ description, title }: Props) => {
  const Icon = renderIcons(title || description);
  return (
    <div className="p-[10px] flex gap-[10px] bg-white rounded shadow">
      <div className="bg-admin-bg aspect-square h-[50px] flex justify-center items-center rounded">
        <Icon className="text-white " size={25} />
      </div>
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm opacity-70"> {description}</p>
      </div>
    </div>
  );
};

export default CustomCard;
