'use client';

import { useState } from 'react';

export default function PromotionModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Trigger Button - Hidden, used by hero image */}
      <button
        id="promotion-trigger"
        onClick={() => setIsOpen(true)}
        className="hidden"
      />

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-red-600 to-red-700 text-white p-6 flex justify-between items-center">
              <h2 className="text-3xl font-bold">NĂM MỚI BỨT PHÁ, CÙNG FORD TIẾN XA</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-2xl hover:bg-red-500 rounded-full w-10 h-10 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-8">
              <p className="text-gray-700 text-lg mb-6">
                Bạn đã sẵn sàng "nhấn ga" khởi đầu hành trình mới đầy hứng khởi?
              </p>
              <p className="text-gray-600 mb-8">
                Hãy để Ford tiếp thêm bản lĩnh để bạn tự tin làm chủ mọi cung đường và thực hiện những dự định lớn lao trong năm mới với chương trình ưu đãi đặc biệt ngay trong tháng đầu năm:
              </p>

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✅</span>
                    <div>
                      <h3 className="font-bold text-lg mb-2">100% Lệ phí trước bạ</h3>
                      <p className="text-gray-600 text-sm">
                        Hỗ trợ 100% Lệ phí trước bạ và tặng 1 năm bảo hiểm vật chất đành cho "Vua Bán tải" Ford Ranger StormTrak
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✅</span>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Hỗ trợ 100% Lệ phí trước bạ</h3>
                      <p className="text-gray-600 text-sm">
                        Các bạn chính phục mọi địa hình! Hỗ trợ 100% Lệ Phí trước bạ dành Ranger phiên bản Raptor, Wildtrak và XLS
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✅</span>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Hỗ trợ 100% cho Transit</h3>
                      <p className="text-gray-600 text-sm">
                        Hỗ trợ 100% Lệ Phí trước bạ cho Transit Premium 16 chỗ và Transit Trend
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✅</span>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Bảo hành & Camera cho Everest</h3>
                      <p className="text-gray-600 text-sm">
                        Tặng 2 năm bảo hiểm vật chất và 1 Camera hành trình cho Everest Titanium 4x4 và 4x2
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-red-50 p-6 rounded-lg mb-8 border-l-4 border-red-500">
                <h3 className="font-bold text-lg text-red-600 mb-3">📅 Thời gian áp dụng</h3>
                <p className="text-gray-600">
                  Chương trình áp dụng từ 01/01 đến 31/01/2026, và chỉ áp dụng cho các xe VIN 2025.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => setIsOpen(false)}
                  className="bg-gray-300 text-gray-800 px-8 py-3 rounded-lg font-bold hover:bg-gray-400 transition"
                >
                  Đóng
                </button>
                <a
                  href="/booking"
                  className="bg-red-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition"
                >
                  Đặt Lịch Ngay
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
