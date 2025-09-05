import { useEffect, useState } from "react";
import "./App.css";
import { CardList } from "./components/CardList";
import { Btn } from "./components/Btn";
import { Plus } from "lucide-react";
import type { Item } from "./types/types";

function App() {

  const [items, setItems] = useState<Item[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedItems = localStorage.getItem("items");
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("items", JSON.stringify(items));
    }
  }, [items, isLoaded]);

  const addItem = () => {
    if (!inputValue.trim()) return;
    const newItem: Item = {
      id: Date.now(),
      name: inputValue.trim(),
    };
    setItems((prevItems) => [...prevItems, newItem]);
    setInputValue("");
  };

  const deleteItem = (id: number) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  return (
    <div className="w-[70vw] m-auto">
      <h1 className="text-3xl font-bold mb-6">Список вещей:</h1>
      <div className="flex items-center justify-between gap-x-4 mb-6">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addItem()}
          maxLength={100}
          className="w-full max-w-[70vw] p-4 border-2 border-gray-200 rounded-xl text-xl focus:outline-none focus:border-blue-500 transition-colors"
        />
        <Btn icon={<Plus size={45} />} onClick={addItem} />
      </div>

      <CardList items={items} onDelete={deleteItem} />
    </div>
  );
}

export default App;
