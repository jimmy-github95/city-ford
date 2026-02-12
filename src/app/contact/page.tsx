'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    alert('Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <main className="bg-white dark:bg-black">
      {/* Hero */}
      <section className="bg-blue-600 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold">Liên hệ với chúng tôi</h1>
          <p className="text-xl mt-4">Chúng tôi sẵn sàng trả lời mọi câu hỏi của bạn</p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Thông tin liên hệ</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-2">📍 Địa chỉ</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  123 Đường ABC, Quận 1, TP. HCM
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">📞 Điện thoại</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  (84) 123 456 789
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">📧 Email</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  info@cityford.com
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">⏰ Giờ làm việc</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Thứ 2 - Thứ 7: 8:00 - 18:00<br/>
                  Chủ nhật: 9:00 - 17:00
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Gửi tin nhắn</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-semibold mb-2">Tên của bạn</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border rounded px-4 py-2 dark:bg-gray-900 dark:border-gray-700"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border rounded px-4 py-2 dark:bg-gray-900 dark:border-gray-700"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Điện thoại</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border rounded px-4 py-2 dark:bg-gray-900 dark:border-gray-700"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Tin nhắn</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full border rounded px-4 py-2 dark:bg-gray-900 dark:border-gray-700"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-bold"
              >
                Gửi
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
