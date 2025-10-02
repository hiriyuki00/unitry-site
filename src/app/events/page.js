import Link from "next/link";

export default function EventsPage() {
  const events = [
    {
      date: "2024/10",
      title: "映画『それでも、夢を。』上映会",
      description: "人との繋がりの大切さを伝える映画を制作し、文化交流の場を広げました。",
    },
    {
      date: "2025/03",
      title: "小学校での上映会",
      description: "大学生がこんな活動をしてるんだよ、というところを小学校で上映会を行うことで伝えました。",
    },
    {
      date: "2025/07",
      title: "地域交流ワークショップ",
      description: "参加者同士の交流を促すワークショップを開催し、新しいコミュニティの形を創造しました。",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900">
      
      {/* ヘッダー */}
      <header className="sticky top-0 z-50 bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Unitry</h1>
        <nav className="space-x-4">
          <Link href="/" className="bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-gray-100 transition">
            Home
          </Link>
          <Link href="/contact" className="bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-gray-100 transition">
            Contact
          </Link>
        </nav>
      </header>

      {/* ヒーロー */}
      <section className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">活動報告</h1>
        <p className="max-w-2xl mx-auto text-lg leading-relaxed">
          これまでの映画上映会、マルシェ、交流イベントの報告を掲載しています。
        </p>
      </section>

      {/* イベントカードセクション */}
      <section className="max-w-4xl mx-auto py-16 px-6 grid gap-8 md:grid-cols-3">
        {events.map((event, index) => (
          <div
            key={index}
            className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-lg transition flex flex-col"
          >
            <span className="text-sm text-blue-600 font-semibold mb-2">{event.date}</span>
            <h3 className="text-xl font-bold mb-2 text-gray-900">{event.title}</h3>
            <p className="text-gray-700 flex-grow">{event.description}</p>
          </div>
        ))}
      </section>

      {/* フッター */}
      <footer className="bg-black text-white text-center py-6 mt-12">
        <p>&copy; 2025 Unitry | 千葉県我孫子市</p>
      </footer>
    </main>
  );
}