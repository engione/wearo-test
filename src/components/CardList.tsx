import type { FC } from "react";
import { ItemCard } from "./ItemCard";
import type { Item } from "../types/types";


interface CarlListProps {
  items: Item[];
  onDelete: (id: number) => void

}

export const CardList: FC<CarlListProps> = ({items, onDelete}) => {
  return (
    <div className="w-full flex flex-col gap-y-4">
      {items.map(item => <ItemCard key={item.id} id={item.id} name={item.name} onDelete={onDelete}/>)}
    </div>
  );
};
