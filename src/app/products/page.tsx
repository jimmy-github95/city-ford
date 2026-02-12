export default function Products() {
  const products = [
    { name: "Mustang Mach-E", category: "Xe SUV", price: "2,499,000,000", year: "2024" },
    { name: "Everest Thế Hệ Mới", category: "Xe SUV", price: "1,099,000,000", year: "2024" },
    { name: "Territory Mới", category: "Xe SUV", price: "762,000,000", year: "2024" },
    { name: "Transit", category: "Xe Thương Mại", price: "907,000,000", year: "2024" },
    { name: "Ranger Raptor Thế Hệ Mới", category: "Xe Thương Mại", price: "1,299,000,000", year: "2024" },
    { name: "Ranger Thế Hệ Mới", category: "Xe Thương Mại", price: "707,000,000", year: "2024" },
  ];

  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold">Các Dòng Xe Ford</h1>
          <p className="text-xl mt-4">Khám phá toàn bộ dòng sản phẩm Ford chính hãng tại Việt Nam</p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <div
              key={i}
              className="border rounded-lg overflow-hidden hover:shadow-lg transition bg-white"
            >
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 h-48 flex items-center justify-center">
                <p className="text-white text-4xl">🚗</p>
              </div>
              <div className="p-6">
                <p className="text-red-600 font-semibold text-xs mb-2 uppercase">{product.category}</p>
                <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">
                  Năm {product.year} - Nhập khẩu chính hãng
                </p>
                <p className="text-red-600 font-bold text-lg mb-4">
                  Từ {product.price} VNĐ
                </p>
                <button className="w-full bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition font-semibold">
                  Yêu cầu báo giá
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Quan tâm đến một mẫu xe nào đó?</h2>
          <p className="text-gray-600 mb-6">
            Hãy liên hệ với chúng tôi để được tư vấn chi tiết và nhận báo giá tốt nhất
          </p>
          <a
            href="/booking"
            className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition font-semibold inline-block"
          >
            Đặt lịch lái thử
          </a>
        </div>
      </section>
    </main>
  );
}
