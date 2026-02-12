export default function PromoBanner() {
  return (
    <div className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white py-4 shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-4 md:gap-8">
          {/* Left - Main message */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold animate-pulse">
              🚗 Phát - GIA ĐỊNH FORD 🚗
            </h2>
          </div>

          {/* Right - Contact info */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            {/* Phone */}
            <a
              href="tel:0793423468"
              className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg font-bold text-base md:text-lg transition transform hover:scale-105"
            >
              📞 0793423468
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/GiaDinhFord"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg font-bold text-base md:text-lg transition transform hover:scale-105"
            >
              👍 FACEBOOK
            </a>

            {/* Zalo */}
            <a
              href="https://zalo.me/0793423468"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg font-bold text-base md:text-lg transition transform hover:scale-105"
            >
              💬 ZALO
            </a>
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="text-center mt-3 text-sm md:text-base font-semibold opacity-90">
          ⭐ Chăm sóc khách hàng - Giá tốt nhất - Chất lượng đạo đức ⭐
        </div>
      </div>
    </div>
  );
}
