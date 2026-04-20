import React from 'react'

export default function App() {
  return (
    <div>

  <nav className="bg-blue-950 w-full border-b border-white/10 sticky top-0 z-50">
  <div className="container mx-auto px-6 py-4">
    <div className="flex justify-between items-center">
      
      {/* Logo */}
      <div className="text-white font-bold text-xl tracking-tight">
        MY<span className="text-blue-500">TYPE</span>
      </div>
      
      {/* Menu */}
      <ul className="hidden md:flex gap-8 text-gray-300 text-sm font-medium">
        <li className="hover:text-white cursor-pointer transition-colors">Home</li>
        <li className="hover:text-white cursor-pointer transition-colors">Services</li>
        <li className="hover:text-white cursor-pointer transition-colors">Interests</li>
        <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
      </ul>

      {/* Button */}
      <button className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-all">
        Contact Me
      </button>

    </div>
  </div>
</nav>
    <section className="bg-gradient-to-b from-blue-950 to-black text-white min-h-[85vh] flex items-center">
  <div className="container mx-auto px-4 py-20 text-center">
    
    <div className="inline-block bg-blue-500/20 text-blue-400 text-sm px-5 py-2 rounded-full mb-8 border border-blue-500/30 font-semibold tracking-widest uppercase">
      Welcome to My World
    </div>

    <h1 className="text-5xl md:text-8xl font-black leading-tight mb-8 tracking-tighter">
      CREATIVITY, TECH <br />
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
        & PASSIONS
      </span>
    </h1>

    <p className="text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
      I am a curious soul exploring the intersection of technology and art. 
      This is a place where I share my favorite hobbies, thoughts, and the projects I'm passionate about.
    </p>

    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
      <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-12 py-4 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-1 w-full sm:w-auto">
        Explore My Interests
      </button>
      
      <button className="bg-white/5 hover:bg-white/10 text-white font-semibold px-12 py-4 rounded-full border border-gray-500 backdrop-blur-sm transition-all w-full sm:w-auto">
        Get In Touch
      </button>
    </div>

   

  </div>
</section>
   
      
       <main className="bg-black text-white py-20 px-4 md:px-10">
  <div className="container mx-auto">
    
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
      <div className="max-w-xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          My <span className="text-blue-500">Interests</span>
        </h2>
        <p className="text-gray-400">
          Explore the things I love, from technology and coding to creative arts and lifestyle.
        </p>
      </div>

      <div className="relative w-full md:w-80">
        <input 
          type="text" 
          placeholder="Search interests..." 
          className="w-full bg-blue-950/30 border border-blue-500/20 rounded-xl px-5 py-3 outline-none focus:border-blue-500 transition-all"
        />
        <button className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </div>

   <div className="grid grid-cols-4 gap-9">
     <div className="bg-blue-950/10 border border-white/5 rounded-xl overflow-hidden hover:border-blue-500/50 hover:bg-blue-950/30 transition-all duration-300">
  <div className="h-44">
    <img 
      src="https://picsum.photos/400/300?random=1" 
      alt="Interest" 
      className="w-full h-full object-cover"
    />
  </div>
  
  <div className="p-5">
    <div className="text-blue-500 text-[10px] font-bold uppercase tracking-[2px] mb-2">Hobby</div>
    <h3 className="text-lg font-bold mb-2">Fotball </h3>
    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
      A brief look into my interest and why it matters to me.
    </p>
    <button className="mt-4 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors">
      VIEW DETAILS
    </button>
  </div>
     </div>
     <div className="bg-blue-950/10 border border-white/5 rounded-xl overflow-hidden hover:border-blue-500/50 hover:bg-blue-950/30 transition-all duration-300">
  <div className="h-44">
    <img 
      src="https://picsum.photos/400/300?random=1" 
      alt="Interest" 
      className="w-full h-full object-cover"
    />
  </div>
  
  <div className="p-5">
    <div className="text-blue-500 text-[10px] font-bold uppercase tracking-[2px] mb-2">Hobby</div>
    <h3 className="text-lg font-bold mb-2">Tennis </h3>
    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
      A brief look into my interest and why it matters to me.
    </p>
    <button className="mt-4 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors">
      VIEW DETAILS
    </button>
  </div>
     </div>
     <div className="bg-blue-950/10 border border-white/5 rounded-xl overflow-hidden hover:border-blue-500/50 hover:bg-blue-950/30 transition-all duration-300">
  <div className="h-44">
    <img 
      src="https://picsum.photos/400/300?random=1" 
      alt="Interest" 
      className="w-full h-full object-cover"
    />
  </div>
  
  <div className="p-5">
    <div className="text-blue-500 text-[10px] font-bold uppercase tracking-[2px] mb-2">Hobby</div>
    <h3 className="text-lg font-bold mb-2">Reading books </h3>
    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
      A brief look into my interest and why it matters to me.
    </p>
    <button className="mt-4 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors">
      VIEW DETAILS
    </button>
  </div>
     </div>
     <div className="bg-blue-950/10 border border-white/5 rounded-xl overflow-hidden hover:border-blue-500/50 hover:bg-blue-950/30 transition-all duration-300">
  <div className="h-44">
    <img 
      src="https://picsum.photos/400/300?random=1" 
      alt="Interest" 
      className="w-full h-full object-cover"
    />
  </div>
  
  <div className="p-5">
    <div className="text-blue-500 text-[10px] font-bold uppercase tracking-[2px] mb-2">Hobby</div>
    <h3 className="text-lg font-bold mb-2">FC Mobile</h3>
    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
      A brief look into my interest and why it matters to me.
    </p>
    <button className="mt-4 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors">
      VIEW DETAILS
    </button>
  </div>
     </div>
     <div className="bg-blue-950/10 border border-white/5 rounded-xl overflow-hidden hover:border-blue-500/50 hover:bg-blue-950/30 transition-all duration-300">
  <div className="h-44">
    <img 
      src="https://picsum.photos/400/300?random=1" 
      alt="Interest" 
      className="w-full h-full object-cover"
    />
  </div>
  
  <div className="p-5">
    <div className="text-blue-500 text-[10px] font-bold uppercase tracking-[2px] mb-2">Hobby</div>
    <h3 className="text-lg font-bold mb-2">CS 1.6</h3>
    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
      A brief look into my interest and why it matters to me.
    </p>
    <button className="mt-4 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors">
      VIEW DETAILS
    </button>
  </div>
     </div>
     <div className="bg-blue-950/10 border border-white/5 rounded-xl overflow-hidden hover:border-blue-500/50 hover:bg-blue-950/30 transition-all duration-300">
  <div className="h-44">
    <img 
      src="https://picsum.photos/400/300?random=1" 
      alt="Interest" 
      className="w-full h-full object-cover"
    />
  </div>
  
  <div className="p-5">
    <div className="text-blue-500 text-[10px] font-bold uppercase tracking-[2px] mb-2">Hobby</div>
    <h3 className="text-lg font-bold mb-2">programming</h3>
    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
      A brief look into my interest and why it matters to me.
    </p>
    <button className="mt-4 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors">
      VIEW DETAILS
    </button>
  </div>
     </div>
     <div className="bg-blue-950/10 border border-white/5 rounded-xl overflow-hidden hover:border-blue-500/50 hover:bg-blue-950/30 transition-all duration-300">
  <div className="h-44">
    <img 
      src="https://picsum.photos/400/300?random=1" 
      alt="Interest" 
      className="w-full h-full object-cover"
    />
  </div>
  
  <div className="p-5">
    <div className="text-blue-500 text-[10px] font-bold uppercase tracking-[2px] mb-2">Hobby</div>
    <h3 className="text-lg font-bold mb-2">Driving</h3>
    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
      A brief look into my interest and why it matters to me.
    </p>
    <button className="mt-4 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors">
      VIEW DETAILS
    </button>
  </div>
     </div>
     <div className="bg-blue-950/10 border border-white/5 rounded-xl overflow-hidden hover:border-blue-500/50 hover:bg-blue-950/30 transition-all duration-300">
  <div className="h-44">
    <img 
      src="https://picsum.photos/400/300?random=1" 
      alt="Interest" 
      className="w-full h-full object-cover"
    />
  </div>
  
  <div className="p-5">
    <div className="text-blue-500 text-[10px] font-bold uppercase tracking-[2px] mb-2">Hobby</div>
    <h3 className="text-lg font-bold mb-2">Web-dizayner</h3>
    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
      A brief look into my interest and why it matters to me.
    </p>
    <button className="mt-4 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors">
      VIEW DETAILS
    </button>
  </div>
     </div>
   </div>
  
     
       <section className="bg-black text-white py-24 px-6 border-t border-white/5">
  <div className="container mx-auto max-w-4xl">
    
    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
     

      <div className="flex-1 text-center md:text-left">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Let's <span className="text-blue-500">Connect</span>
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Loyihangiz bo'yicha savollaringiz bormi yoki shunchaki salom bermoqchimisiz? 
          Men har doim yangi imkoniyatlar uchun ochiqman.
        </p>
      </div>

      
      <div className="flex-1 w-full flex flex-col gap-4">
        <a 
          href="mailto:example@mail.com" 
          className="flex items-center justify-between p-5 bg-blue-950/10 border border-white/10 rounded-2xl hover:border-blue-500/50 hover:bg-blue-950/20 transition-all group"
        >
          <div className="flex items-center gap-4">
            <span className="text-2xl text-blue-500">📧</span>
            <span className="font-medium">Email Me</span>
          </div>
          <span className="text-gray-600 group-hover:text-blue-500 transition-colors">→</span>
        </a>

        <a 
          href="https://t.me/abdunabiev_o1o" 
          className="flex items-center justify-between p-5 bg-blue-950/10 border border-white/10 rounded-2xl hover:border-blue-500/50 hover:bg-blue-950/20 transition-all group"
        >
          <div className="flex items-center gap-4">
            <span className="text-2xl text-blue-500">✈️</span>
            <span className="font-medium">Telegram</span>
          </div>
          <span className="text-gray-600 group-hover:text-blue-500 transition-colors">→</span>
        </a>

        <a 
          href="https://instagram.com/username" 
          className="flex items-center justify-between p-5 bg-blue-950/10 border border-white/10 rounded-2xl hover:border-blue-500/50 hover:bg-blue-950/20 transition-all group"
        >
          <div className="flex items-center gap-4">
            <span className="text-2xl text-blue-500">📸</span>
            <span className="font-medium">Instagram</span>
          </div>
          <span className="text-gray-600 group-hover:text-blue-500 transition-colors">→</span>
        </a>
      </div>

    </div>

   
   

  </div>
</section>
  </div>
</main>
 

    <footer className="bg-black text-white py-12 px-6 border-t border-white/5">
  <div className="container mx-auto">
    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
      
      {/* Logotip yoki Ism */}
      <div>
        <h2 className="text-2xl font-bold tracking-tighter">
          PORT<span className="text-blue-500">FOLIO</span>
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          Creating digital experiences with passion.
        </p>
      </div>

      {/* Navigatsiya linklari (oddiy yozuv ko'rinishida) */}
      <div className="flex gap-6 text-sm font-medium text-gray-400">
        <a href="#" className="hover:text-blue-500 transition-colors">Home</a>
        <a href="#" className="hover:text-blue-500 transition-colors">About</a>
        <a href="#" className="hover:text-blue-500 transition-colors">Projects</a>
        <a href="#" className="hover:text-blue-500 transition-colors">Contact</a>
      </div>

      {/* Ijtimoiy tarmoqlar uchun oddiy ikonka o'rnidagi doiralar */}
      <div className="flex gap-4">
        {[1, 2, 3].map((_, i) => (
          <div key={i} className="w-10 h-10 rounded-full bg-blue-950/20 border border-white/10 flex items-center justify-center hover:border-blue-500/50 hover:text-blue-500 transition-all cursor-pointer">
            {i === 0 && "In"}
            {i === 1 && "Tg"}
            {i === 2 && "Gh"}
          </div>
        ))}
      </div>

    </div>

    {/* Pastki chiziq va mualliflik huquqi */}
    <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 uppercase tracking-widest">
      <p> This is critical for me...</p>
      <p>Made with <span className="text-blue-500 mx-1">❤</span> in Uzbekistan</p>
    </div>
  </div>
</footer>

    </div>
  )
}
