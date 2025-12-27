'use client'
import { useState } from "react";
import { Container } from "react-bootstrap";
import { Card } from "../component/Card";
import { CardItem } from "../types/card";

export default function App() {
  const [list, setList] = useState<CardItem[]>([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !date) return;

    const newItem: CardItem = {
      id: Date.now(),
      name: name,
      date: date,
      image: "https://i.pinimg.com/736x/6e/e9/10/6ee910a13c2632fbcde52090a722509b.jpg",
      status: 'active'
    };

    setList([newItem, ...list]);
    setName("");
    setDate("");
  };

  const handleDelete = (id: number) => {
    setList(list.filter(item => item.id !== id));
  };

  const handleDone = (id: number) => {
    setList(list.map(item => item.id === id ? { ...item, status: 'completed' } : item));
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F8FAFC] py-12 px-4">
      <Container className="max-w-[550px] w-full m-0">
        
        {/* 1. Form Section (The "Add" Area) */}
        <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm mb-8">
          <h2 className="text-xl font-bold text-slate-800 mb-6 text-right">إضافة موعد جديد</h2>
          <form onSubmit={handleAddAppointment} className="space-y-4">
            <div className="text-right">
              <label className="text-sm font-bold text-slate-500 mr-2 mb-1 block">الاسم</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="اسم الشخص..."
                className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 outline-none focus:ring-2 focus:ring-slate-900 transition-all text-right"
              />
            </div>
            <div className="text-right">
              <label className="text-sm font-bold text-slate-500 mr-2 mb-1 block">التوقيت</label>
              <input 
                type="time" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 outline-none focus:ring-2 focus:ring-slate-900 transition-all text-right"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all active:scale-95 mt-4"
            >
              إضافة للمواعيد
            </button>
          </form>
        </div>

        {/* 2. Header & List Section */}
        <div className="mb-6 flex justify-between items-end flex-row-reverse">
          <div className="text-right">
            <h1 className="text-3xl font-bold text-slate-900">مواعيد اليوم</h1>
            <p className="text-slate-500 font-medium">لديك {list.length} مواعيد</p>
          </div>
          {list.length > 0 && (
            <button onClick={() => setList([])} className="text-rose-600 text-sm font-bold hover:underline">
              مسح الكل
            </button>
          )}
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden">
          <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
            {list.length ? (
              list.map((item) => (
                <Card key={item.id} {...item} onDelete={handleDelete} onDone={handleDone} />
              ))
            ) : (
              <div className="py-20 text-center">
                <p className="text-slate-300 font-bold">لا توجد مواعيد مضافة</p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}