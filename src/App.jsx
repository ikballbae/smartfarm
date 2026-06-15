import React from 'react';
import { Zap, AlertTriangle, Factory, Leaf, Sun, ChevronRight, Menu, X, Droplets, BatteryCharging, CheckCircle2 } from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-xl font-bold tracking-tight text-slate-900">
              SmartFarm <span className="text-green-600">ENERGY</span>
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#masalah" className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors">Masalah</a>
            <a href="#solusi" className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors">Solusi</a>
            <a href="#testimoni" className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors">Testimoni</a>
            <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
              Hubungi Kami
            </button>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-slate-900 focus:outline-none">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 shadow-sm absolute w-full">
          <a href="#masalah" className="block py-2 text-slate-600 font-medium hover:text-green-600">Masalah</a>
          <a href="#solusi" className="block py-2 text-slate-600 font-medium hover:text-green-600">Solusi</a>
          <a href="#testimoni" className="block py-2 text-slate-600 font-medium hover:text-green-600">Testimoni</a>
          <div className="pt-4">
            <button className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors">
              Hubungi Kami
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-xs font-semibold mb-6 border border-green-200/50">
              <Sun size={14} className="text-green-600" />
              <span>Energi Masa Depan Agrikultur</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.15] tracking-tight mb-6">
              Revolusi Pertanian Pintar dengan <span className="text-green-600">Energi Bersih</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
              Tingkatkan hasil panen, hemat biaya operasional, dan wujudkan masa depan yang lebih baik dengan sistem PLTS terintegrasi dari SmartFarm.
            </p>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
              <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center group shadow-sm">
                Konsultasi Gratis
                <ChevronRight className="ml-2 group-hover:translate-x-0.5 transition-transform" size={18} />
              </button>
              <button className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center shadow-sm">
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>
          
          <div className="relative lg:ml-auto w-full max-w-lg mx-auto lg:max-w-none">
            <div className="relative rounded-xl overflow-hidden bg-slate-100 aspect-[4/3] sm:aspect-[16/10] border border-slate-200 shadow-sm">
              <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1470&auto=format&fit=crop" alt="Solar panels on farm" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md p-3 rounded-lg border border-slate-200/50 shadow-sm flex items-center space-x-3">
                <div className="bg-green-100 p-2 rounded-md text-green-700">
                  <BatteryCharging size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Penghematan Daya</p>
                  <p className="text-sm font-bold text-slate-900">Hingga 80%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  const problems = [
    {
      icon: <Zap className="w-6 h-6 text-slate-700" />,
      title: "Biaya Listrik Membengkak",
      desc: "Sistem pompa air dan aerator 24 jam membuat tagihan listrik bulanan tidak terkendali.",
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-slate-700" />,
      title: "Suplai Listrik Tidak Stabil",
      desc: "Pemadaman listrik tiba-tiba dapat mengancam ekosistem hidroponik dan kolam ikan Anda.",
    },
    {
      icon: <Factory className="w-6 h-6 text-slate-700" />,
      title: "Dampak Lingkungan",
      desc: "Ketergantungan pada energi fosil yang tidak ramah lingkungan.",
    }
  ];

  return (
    <section id="masalah" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-4">Tantangan Petani & Pengusaha Agrikultur</h2>
          <p className="text-slate-600">Kendala operasional yang sering dihadapi dalam sistem pertanian modern dan akuakultur.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm transition-shadow hover:shadow-md">
              <div className={`w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center mb-5 border border-slate-200`}>
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solution() {
  const features = [
    {
      title: "Mandiri Energi",
      desc: "Panel surya efisiensi tinggi untuk menyuplai seluruh kebutuhan sistem pompa dan filter."
    },
    {
      title: "Otomatisasi Pintar",
      desc: "Dilengkapi smart controller untuk memantau daya dan mengatur aliran air."
    },
    {
      title: "Investasi Jangka Panjang",
      desc: "Awet, minim perawatan, dan ROI (Return on Investment) yang cepat."
    }
  ];

  return (
    <section id="solusi" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
             <div className="rounded-xl bg-slate-100 border border-slate-200 overflow-hidden aspect-square sm:aspect-[4/3] lg:aspect-square relative shadow-sm">
                <img src="https://images.unsplash.com/photo-1592833159057-6fc222d480be?q=80&w=1470&auto=format&fit=crop" alt="Smart Farming Solution" className="w-full h-full object-cover" />
             </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 tracking-tight">
              Solusi Cerdas untuk Pertanian Anda
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Tinggalkan cara konvensional. Kami menggabungkan teknologi tenaga surya terkini dengan sistem agrikultur modern untuk efisiensi operasional yang maksimal.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-base font-semibold text-slate-900">{feature.title}</h3>
                    <p className="text-slate-600 text-sm mt-1">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10">
               <button className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm">
                 Lihat Spesifikasi Teknis
               </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  const testimonials = [
    {
      quote: "Sejak pakai PLTS SmartFarm untuk kebun hidroponik saya, tagihan listrik turun hingga 80%. Sistemnya stabil meski cuaca mendung.",
      author: "Budi",
      role: "Petani Hidroponik",
    },
    {
      quote: "Pompa kolam ikan saya sekarang full tenaga surya. Instalasi cepat dan tim sangat profesional.",
      author: "Santoso",
      role: "Pengusaha Akuaponik",
    }
  ];

  return (
    <section id="testimoni" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Apa Kata Mereka?</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex space-x-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-700 text-sm mb-6 leading-relaxed">
                "{item.quote}"
              </p>
              <div>
                <h4 className="text-slate-900 font-semibold text-sm">{item.author}</h4>
                <p className="text-slate-500 text-xs">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Offer() {
  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-center border border-slate-800 shadow-md">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight">Mulai Transisi ke Energi Hijau Hari Ini</h2>
          <p className="text-slate-400 mb-8 max-w-2xl mx-auto text-sm md:text-base">
            Dapatkan diskon instalasi sebesar <span className="text-white font-semibold">15%</span> untuk pemasangan bulan ini. Jadikan operasional agrikultur Anda lebih efisien.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-3">
             <button className="bg-white hover:bg-slate-50 text-slate-900 px-6 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm">
               Klaim Diskon 15%
             </button>
             <button className="bg-transparent border border-slate-700 hover:bg-slate-800 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-colors">
               Hubungi Tim Sales
             </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white py-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div className="mb-4">
          <span className="text-lg font-bold tracking-tight text-slate-900">
            SmartFarm <span className="text-green-600">ENERGY</span>
          </span>
        </div>
        <p className="text-slate-500 mb-6 text-center text-sm">
          Smart Farming • Clean Energy • Better Future
        </p>
        
        <p className="text-slate-400 text-xs">
          &copy; 2026 SmartFarm. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-green-100 selection:text-green-900">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Testimonial />
        <Offer />
      </main>
      <Footer />
    </div>
  );
}

export default App;
