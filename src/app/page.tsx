'use client';

export default function Home() {
  const handleImageClick = () => {
    const trigger = document.getElementById('promotion-trigger') as HTMLButtonElement;
    if (trigger) trigger.click();
  };

  return (
    <main className="bg-white">
      {/* Hero Banner Section */}
      <section 
        className="relative w-full h-96 md:h-[500px] bg-cover bg-center flex items-center justify-center cursor-pointer hover:opacity-95 transition"
        onClick={handleImageClick}
        style={{
          backgroundImage: 'url(/promotion-banner.png)',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      >
        {/* Overlay for dark effect */}
        <div className="absolute inset-0 bg-black/10"></div>
        
        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 w-full">
          <div className="text-white">
            <p className="text-sm md:text-base mb-2 opacity-90">👆 Click để xem chi tiết chương trình khuyến mãi</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Tại sao chọn Gia Định Ford?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-xl font-bold mb-2">Chất Lượng Vàng</h3>
              <p className="text-gray-600">
                Tất cả sản phẩm là xe chính hãng Ford, có bảo hành chính thức.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">Giá Cạnh Tranh</h3>
              <p className="text-gray-600">
                Cung cấp giá tốt nhất thị trường với chương trình khuyến mãi hấp dẫn.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="text-5xl mb-4">🛠️</div>
              <h3 className="text-xl font-bold mb-2">Dịch Vụ 24/7</h3>
              <p className="text-gray-600">
                Hỗ trợ sau bán hàng tuyệt vời với đội chuyên gia Ford.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 pb-4 border-b-2 border-red-600 inline-block">Sản phẩm mới</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {[
            { name: "Ford Mustang Mach-E", img: "🚙" },
            { name: "Ford TerritoryNew", img: "🚗" },
            { name: "Ford Ranger Stormtrak", img: "🏎️" },
            { name: "Ford Everest Platinum", img: "🚙" },
          ].map((car, i) => (
            <div key={i} className="bg-white rounded-lg overflow-hidden hover:shadow-xl transition">
              <div className="bg-gradient-to-br from-gray-300 to-gray-400 h-64 flex items-center justify-center">
                <p className="text-white text-7xl">{car.img}</p>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-bold text-red-600 mb-2">{car.name}</h3>
                <a href="/products" className="text-red-600 hover:underline font-semibold inline-block">
                  Xem chi tiết →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Dịch Vụ của Chúng Tôi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <a href="#" className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-2xl font-bold text-red-600 mb-3">🚗 Lái Thử Xe</h3>
              <p className="text-gray-600">Đặt lịch lái thử miễn phí tại showroom Gia Định Ford</p>
            </a>
            <a href="#" className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-2xl font-bold text-red-600 mb-3">💬 Tư Vấn Chuyên Gia</h3>
              <p className="text-gray-600">Nhận tư vấn từ chuyên gia sản phẩm Ford chuyên nghiệp</p>
            </a>
            <a href="#" className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-2xl font-bold text-red-600 mb-3">🔧 Bảo Dưỡng & Sửa Chữa</h3>
              <p className="text-gray-600">Dịch vụ bảo dưỡng chính hãng từ đội kỹ thuật chuyên nghiệp</p>
            </a>
            <a href="#" className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-2xl font-bold text-red-600 mb-3">🎁 Chương Trình Khuyến Mãi</h3>
              <p className="text-gray-600">Nhiều chương trình ưu đãi và quà tặng hấp dẫn</p>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Sẵn Sàng Khám Phá Chiếc Ford Tiếp Theo?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Liên hệ với chúng tôi ngay hôm nay để được tư vấn miễn phí
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/booking"
              className="bg-white text-red-600 px-8 py-3 rounded font-bold hover:bg-gray-100 transition"
            >
              Đặt Lịch
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded font-bold hover:bg-white hover:text-red-600 transition"
            >
              Liên Hệ
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
