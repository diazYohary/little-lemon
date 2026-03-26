import React, { useReducer, useState } from 'react';
import { Bike, Menu as MenuIcon, X, Calendar, Clock, Users } from 'lucide-react';

// --- Lógica de Negocio (Reducers e Inicializadores) ---

// Función para inicializar los tiempos (Step 2)
const initializeTimes = () => {
  return [
    "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"
  ];
};

// Reducer para manejar el cambio de horarios (Step 2)
const updateTimes = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES':
      // Por ahora, según las instrucciones, retorna lo mismo independientemente de la fecha
      // Aquí se podría filtrar o llamar a una API externa en el futuro
      return initializeTimes();
    default:
      return state;
  }
};

// --- Componentes Internos ---

const BookingForm = ({ availableTimes, dispatch, onFormSubmit }) => {
  const [formData, setFormData] = useState({
    date: '',
    time: '17:00',
    guests: 1,
    occasion: 'Birthday'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Si cambia la fecha, disparamos el dispatch (Step 2)
    if (name === 'date') {
      dispatch({ type: 'UPDATE_TIMES', payload: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFormSubmit(formData);
    alert(`Reserva confirmada para el ${formData.date} a las ${formData.time}`);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 bg-white p-8 rounded-2xl shadow-sm border border-[#EDEFEE]">
      <div className="flex flex-col gap-2">
        <label htmlFor="res-date" className="font-bold text-[#495E57]">Choose date</label>
        <input 
          type="date" 
          id="res-date" 
          name="date"
          required
          className="p-3 border rounded-lg focus:ring-2 focus:ring-[#F4CE14] outline-none"
          onChange={handleChange} 
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="res-time" className="font-bold text-[#495E57]">Choose time</label>
        <select 
          id="res-time" 
          name="time"
          className="p-3 border rounded-lg focus:ring-2 focus:ring-[#F4CE14] outline-none"
          onChange={handleChange}
        >
          {availableTimes.map(time => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="guests" className="font-bold text-[#495E57]">Number of guests</label>
        <input 
          type="number" 
          placeholder="1" 
          min="1" 
          max="10" 
          id="guests" 
          name="guests"
          required
          className="p-3 border rounded-lg"
          onChange={handleChange}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="occasion" className="font-bold text-[#495E57]">Occasion</label>
        <select id="occasion" name="occasion" className="p-3 border rounded-lg" onChange={handleChange}>
          <option>Birthday</option>
          <option>Anniversary</option>
        </select>
      </div>

      <button 
        type="submit" 
        className="bg-[#F4CE14] text-[#333333] font-bold py-3 rounded-xl hover:bg-[#e2bd12] transition-colors mt-4"
      >
        Make Your Reservation
      </button>
    </form>
  );
};

// --- Componente Principal (Main) ---

const LittleLemonSPA = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Step 1 & 2: Lifting State Up + useReducer
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

  const specials = [
    { title: "Greek salad", price: "$12.99", description: "The famous greek salad of crispy lettuce, peppers and feta.", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400" },
    { title: "Bruchetta", price: "$5.99", description: "Grilled bread smeared with garlic and seasoned with salt.", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400" },
    { title: "Lemon Dessert", price: "$5.00", description: "Straight from grandma's recipe book, as authentic as it gets.", image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400" }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-[#333333]">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-10 bg-[#F4CE14] rounded-full flex items-center justify-center font-bold text-[#495E57]">L</div>
          <span className="text-[#495E57] font-bold text-xl tracking-tighter uppercase">Little Lemon</span>
        </div>
        <ul className="hidden md:flex gap-8 font-semibold text-[#495E57]">
          {['Home', 'About', 'Menu', 'Reservations', 'Order Online', 'Login'].map(item => (
            <li key={item} className="cursor-pointer hover:text-[#F4CE14]">{item}</li>
          ))}
        </ul>
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </nav>

      {/* Hero / Header */}
      <header className="bg-[#495E57] text-white">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-start justify-between">
          <div className="md:w-1/2">
            <h1 className="text-[#F4CE14] text-5xl font-serif font-medium mb-1">Little Lemon</h1>
            <h2 className="text-3xl font-light mb-6">Chicago</h2>
            <p className="text-lg mb-8 max-w-xs leading-relaxed">
              We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.
            </p>
            <a href="#booking" className="bg-[#F4CE14] text-[#333333] px-8 py-3 rounded-2xl font-bold inline-block hover:bg-[#e2bd12]">
              Reserve a Table
            </a>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600" 
            alt="Chef" 
            className="hidden md:block w-72 h-80 object-cover rounded-3xl shadow-xl transform translate-y-12"
          />
        </div>
      </header>

      {/* Booking Section (New Functionality) */}
      <section id="booking" className="bg-[#EDEFEE] py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">Reserve a Table</h2>
            <p className="text-[#495E57]">Select your preferences to see available slots.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <BookingForm 
              availableTimes={availableTimes} 
              dispatch={dispatch} 
              onFormSubmit={(data) => console.log("Booking data:", data)} 
            />
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Clock className="text-[#EE9972]" /> Available Slots
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {availableTimes.map(time => (
                  <div key={time} className="bg-white p-4 rounded-xl border border-gray-200 text-center font-bold text-[#495E57]">
                    {time}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specials Section */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <h2 className="text-4xl font-serif font-bold">This weeks specials!</h2>
          <button className="bg-[#F4CE14] text-[#333333] px-10 py-3 rounded-2xl font-bold mt-4 md:mt-0">Online Menu</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specials.map((item, index) => (
            <article key={index} className="bg-[#EDEFEE] rounded-t-3xl overflow-hidden shadow-sm">
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-xl">{item.title}</h3>
                  <span className="text-[#EE9972] font-bold">{item.price}</span>
                </div>
                <p className="text-[#495E57] mb-6">{item.description}</p>
                <button className="flex items-center gap-3 font-bold">Order a delivery <Bike size={18} /></button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
};

export default LittleLemonSPA;