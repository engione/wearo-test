import { Trash2 } from "lucide-react";
import { Btn } from "./Btn";
import type { FC } from "react";

interface ItemCardProps {
  id: number;
  name: string;
  onDelete: (id: number) => void;
}

export const ItemCard: FC<ItemCardProps> = ({ id, name, onDelete }) => {
  const handleDelete = () => {
    onDelete(id);
  };
  return (
    <div className="w-full flex justify-between items-center p-5  bg-gray-100 rounded-xl shadow-md">
      <p className="text-2xl font-medium">{name}</p>
      <Btn
        onClick={handleDelete}
        icon={<Trash2 size={18} />}
        text="Удалить"
        type="danger"
      />
    </div>
  );
};
