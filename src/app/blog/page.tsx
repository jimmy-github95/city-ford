export default function Blog() {
  const posts = [
    {
      id: 1,
      title: "5 lý do chọn Ford Focus trong năm 2024",
      date: "15-01-2026",
      excerpt: "Ford Focus là lựa chọn hàng đầu cho những người tìm kiếm xe ô tô hiện đại...",
    },
    {
      id: 2,
      title: "Bảo dưỡng xe Ford - Hướng dẫn đầy đủ",
      date: "10-01-2026",
      excerpt: "Cách bảo dưỡng xe Ford của bạn để kéo dài tuổi thọ...",
    },
    {
      id: 3,
      title: "Xu hướng ô tô điện năm 2026",
      date: "05-01-2026",
      excerpt: "Tìm hiểu về các mẫu ô tô điện mới nhất từ Ford...",
    },
  ];

  return (
    <main className="bg-white dark:bg-black">
      {/* Hero */}
      <section className="bg-blue-600 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold">Blog</h1>
          <p className="text-xl mt-4">Những bài viết hữu ích về ô tô Ford</p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="space-y-8">
          {posts.map((post) => (
            <div
              key={post.id}
              className="border-l-4 border-blue-600 pl-6 hover:shadow-lg transition pb-6"
            >
              <p className="text-gray-500 text-sm mb-2">📅 {post.date}</p>
              <h2 className="text-2xl font-bold mb-3 hover:text-blue-600 cursor-pointer">
                {post.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {post.excerpt}
              </p>
              <a href="#" className="text-blue-600 hover:underline font-semibold">
                Đọc tiếp →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gray-100 dark:bg-gray-900 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Đăng ký nhận bài viết mới</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Được thông báo về các bài viết mới nhất
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email của bạn"
              className="flex-1 px-4 py-2 rounded border dark:bg-gray-800"
            />
            <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
              Đăng ký
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
