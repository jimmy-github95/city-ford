export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-red-600">GIA ĐỊNH FORD</h3>
            <p className="text-gray-300 text-sm">
              Đại lý Ủy quyền chính thức của Ford Việt Nam. Cung cấp ô tô Ford chất lượng cao.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Liên kết nhanh</h3>
            <ul className="text-gray-300 space-y-2 text-sm">
              <li><a href="/products" className="hover:text-white">Lựa chọn mẫu xe & báo giá</a></li>
              <li><a href="/booking" className="hover:text-white">Đăng ký lái thử xe</a></li>
              <li><a href="/contact" className="hover:text-white">Dịch vụ & bảo dưỡng</a></li>
              <li><a href="/blog" className="hover:text-white">Tin tức & Sự kiện</a></li>
            </ul>
          </div>

          {/* Chính sách */}
          <div>
            <h3 className="text-lg font-bold mb-4">Chính sách</h3>
            <ul className="text-gray-300 space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Các điều khoản và điều kiện</a></li>
              <li><a href="#" className="hover:text-white">Chính sách Riêng tư</a></li>
              <li><a href="#" className="hover:text-white">Tuyển dụng</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Liên hệ</h3>
            <p className="text-gray-300 text-sm">
              📍 123 Đường ABC, Quận 1<br/>
              TP. HCM<br/>
              📞 0918159900<br/>
              📧 info@cityford.com.vn
            </p>
          </div>
        </div>

        <hr className="border-gray-700 mb-4" />
        <p className="text-center text-gray-400 text-sm">
          © 2026 Gia Định Ford Vietnam Limited | Ford Cars, SUVs and Commercial Vehicles
        </p>
      </div>
    </footer>
  );
}
