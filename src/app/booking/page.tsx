'use client';

import { useState } from 'react';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    carModel: '',
    date: '',
    time: '',
  });

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    alert('Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm để xác nhận lịch hẹn của bạn.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      carModel: '',
      date: '',
      time: '',
    });
  };

  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold">Đăng ký Lái Thử Xe</h1>
          <p className="text-xl mt-4">Trải nghiệm chiếc xe Ford mơ ước của bạn ngay hôm nay</p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="max-w-2xl mx-auto px-4 py-20">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-semibold mb-2 text-gray-800">Tên của bạn *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded px-4 py-2 focus:outline-none focus:border-red-600"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-800">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded px-4 py-2 focus:outline-none focus:border-red-600"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-800">Điện thoại *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border rounded px-4 py-2 focus:outline-none focus:border-red-600"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-800">Chọn mẫu xe *</label>
            <select
              name="carModel"
              value={formData.carModel}
              onChange={handleChange}
              className="w-full border rounded px-4 py-2 focus:outline-none focus:border-red-600"
              required
            >
              <option value="">-- Chọn mẫu xe --</option>
              <option value="mach-e">Mustang Mach-E</option>
              <option value="everest">Everest Thế Hệ Mới</option>
              <option value="territory">Territory Mới</option>
              <option value="transit">Transit</option>
              <option value="ranger-raptor">Ranger Raptor Thế Hệ Mới</option>
              <option value="ranger">Ranger Thế Hệ Mới</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-800">Ngày muốn lái thử *</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full border rounded px-4 py-2 focus:outline-none focus:border-red-600"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-800">Giờ muốn lái thử *</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="w-full border rounded px-4 py-2 focus:outline-none focus:border-red-600"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded hover:bg-red-700 transition font-bold text-lg"
          >
            Đăng ký Lái Thử
          </button>
        </form>

        {/* Info */}
        <div className="mt-12 p-6 bg-red-50 rounded-lg border-l-4 border-red-600">
          <h3 className="font-bold text-lg mb-4 text-red-600">Lợi ích lái thử xe</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✓ Trải nghiệm lái xe hoàn toàn miễn phí</li>
            <li>✓ Chúng tôi sẽ gọi để xác nhận lịch hẹn</li>
            <li>✓ Được tư vấn Chi tiết từ các chuyên gia Ford</li>
            <li>✓ Hỗ trợ tài chính linh hoạt cho khách hàng</li>
            <li>✓ Bảo hành chính hãng Ford</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
