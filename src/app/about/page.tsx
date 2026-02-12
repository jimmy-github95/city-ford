export default function About() {
  return (
    <main className="bg-white dark:bg-black">
      {/* Hero */}
      <section className="bg-blue-600 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold">Về Gia Định Ford</h1>
          <p className="text-xl mt-4">Cung cấp ô tô Ford chất lượng cao từ năm 2015</p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">Chúng tôi là ai?</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Gia Định Ford là đại lý ô tô uy tín hàng đầu, chuyên cung cấp các mẫu xe Ford chính hãng với chất lượng tốt nhất.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Với hơn 10 năm kinh nghiệm trong ngành, chúng tôi đã phục vụ hàng ngàn khách hàng thỏa mãn.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Sứ mệnh của chúng tôi là cung cấp những chiếc xe tốt nhất với giá cạnh tranh nhất và dịch vụ sau bán hàng xuất sắc.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">Tầm nhìn</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <span className="text-3xl">🎯</span>
                <div>
                  <h3 className="font-bold">Chất lượng số 1</h3>
                  <p className="text-gray-600 dark:text-gray-300">Cung cấp only the best vehicles</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-3xl">💪</span>
                <div>
                  <h3 className="font-bold">Dịch vụ tốt nhất</h3>
                  <p className="text-gray-600 dark:text-gray-300">Hỗ trợ 24/7 cho khách hàng</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-3xl">🌟</span>
                <div>
                  <h3 className="font-bold">Giá cạnh tranh</h3>
                  <p className="text-gray-600 dark:text-gray-300">Các mức giá tốt nhất</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-gray-100 dark:bg-gray-900 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Đội ngũ của chúng tôi</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white dark:bg-black p-6 rounded-lg text-center">
                <div className="text-6xl mb-4">👤</div>
                <h3 className="text-xl font-bold mb-2">Nhân viên {i}</h3>
                <p className="text-gray-600 dark:text-gray-400">Chuyên viên tư vấn bán hàng</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
