import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        
        <div className="relative container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                ProfileKu
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Platform profesional untuk mengelola data pribadi Anda dengan mudah, aman, dan terpercaya.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/login"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Masuk ke Dashboard
              </Link>
              <Link
                href="/register"
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl border-2 border-blue-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
              >
                Buat Akun Baru
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Mengapa Memilih <span className="text-blue-600">ProfileKu</span>?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🔒",
                title: "Keamanan Terjamin",
                desc: "Data Anda dienkripsi dan disimpan dengan standar keamanan tertinggi di Supabase Cloud."
              },
              {
                icon: "📱",
                title: "Akses Mudah",
                desc: "Kelola profil Anda kapan saja, di mana saja melalui antarmuka yang responsif."
              },
              {
                icon: "⚡",
                title: "Proses Cepat",
                desc: "Isi data sekali, perbarui dengan beberapa klik. Hemat waktu Anda."
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Cara Kerja
          </h2>
          
          <div className="flex flex-col md:flex-row items-center justify-between">
            {[
              { step: "1", title: "Daftar Akun", desc: "Buat akun dengan email Anda" },
              { step: "2", title: "Lengkapi Profil", desc: "Isi data diri dan upload foto" },
              { step: "3", title: "Kelola", desc: "Update data kapan saja" },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center mb-10 md:mb-0 relative">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-2xl flex items-center justify-center text-3xl font-bold mb-6 shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-center max-w-xs">{item.desc}</p>
                
                {index < 2 && (
                  <div className="hidden md:block absolute top-10 left-full w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}