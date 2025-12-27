import { CardItem } from "../types/card";
import Image from "next/image";
import { Check, Trash2 } from "lucide-react";

interface Props extends CardItem {
  onDelete: (id: number) => void;
  onDone: (id: number) => void;
}

export const Card = ({ id, image, name, date, status, onDelete, onDone }: Props) => {
  const isDone = status === 'completed';

  return (
    <div className={`flex items-center justify-between p-5 border-b border-slate-50 last:border-0 ${isDone ? 'bg-slate-50/50' : ''}`}>
      <div className="flex items-center gap-4">
        {/* Actions - Left side */}
        <div className="flex gap-2">
          {!isDone && (
            <button onClick={() => onDone(id)} className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all">
              <Check size={18} />
            </button>
          )}
          <button onClick={() => onDelete(id)} className="p-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all">
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 text-right">
        <div className="flex flex-col">
          <span className={`text-lg font-bold ${isDone ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
            {name}
          </span>
          <span className={`text-sm font-medium ${isDone ? 'text-slate-300' : 'text-slate-400'}`}>
             الساعة {date}
          </span>
        </div>
        <div className={`relative w-12 h-12 rounded-full overflow-hidden border-2 ${isDone ? 'border-slate-100 grayscale' : 'border-white shadow-md'}`}>
          <Image src={image} alt={name} fill className="object-cover" />
        </div>
      </div>
    </div>
  );
};