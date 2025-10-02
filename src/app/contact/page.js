import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      
      {/* ヘッダー */}
      <header className="sticky top-0 z-50 bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Unitry</h1>
        <nav className="space-x-4">
          <Link href="/" className="bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-gray-100 transition">
            Home
          </Link>
          <Link href="/events" className="bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-gray-100 transition">
            活動報告
          </Link>
        </nav>
      </header>

      {/* ヒーロー */}
      <section className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">お問い合わせ</h1>
        <p className="max-w-2xl mx-auto text-lg leading-relaxed">
          お気軽にご連絡ください。<br />
          団体へのご質問やご相談など、どんな内容でも歓迎です。
        </p>
      </section>

      {/* フォームセクション */}
      <section className="max-w-2xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold mb-8 text-center text-blue-600">Contact Us</h2>

        <form className="bg-gray-100 p-8 rounded-lg shadow-md space-y-6">
          <div>
            <label className="block font-semibold mb-2" htmlFor="name">お名前</label>
            <input
              type="text"
              id="name"
              placeholder="例: 山田太郎"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2" htmlFor="email">メールアドレス</label>
            <input
              type="email"
              id="email"
              placeholder="example@mail.com"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2" htmlFor="message">メッセージ</label>
            <textarea
              id="message"
              rows="5"
              placeholder="ご質問・ご相談内容を入力してください"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold px-6 py-3 rounded hover:bg-blue-700 transition w-full"
          >
            送信
          </button>
        </form>
      </section>

      {/* フッター */}
      <footer className="bg-black text-white text-center py-6 mt-12">
        <p>&copy; 2025 Unitry | 千葉県我孫子市</p>
      </footer>
    </main>
  );
}