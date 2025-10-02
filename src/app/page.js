import Link from "next/link";

export default function HomePage() {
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
      <section className="bg-blue-600 text-white py-24 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">Unitry へようこそ</h1>
        <p className="max-w-2xl mx-auto text-lg leading-relaxed">
          千葉県我孫子市を拠点に、人と人との交流を大切にした活動を行う任意団体です。
        </p>
        <Link
          href="/contact"
          className="inline-block mt-8 bg-white text-blue-600 font-semibold px-6 py-3 rounded hover:bg-gray-100 transition"
        >
          Contact
        </Link>
      </section>

      {/* 活動指針 */}
      <section className="max-w-4xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold text-center mb-8 text-blue-600">活動指針</h2>
        <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
          <p>私たちは「人と人とのつながり」を中心に、地域社会に貢献する活動を行います。</p>
          <p>文化や芸術の活動を通して、世代や地域を超えた交流の場を提供します。</p>
          <p>地域の未来を考え、誰もが気軽に参加できるイベントを企画します。</p>
        </div>
      </section>

{/* 主な活動 */}
<section className="py-16 px-6">
  <h2 className="text-3xl font-semibold text-center mb-12 text-blue-600">主な活動</h2>
  <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">

    {/* 映画制作 */}
    <div className="flex flex-col items-center text-center p-6 bg-gradient-to-b from-white to-blue-50 rounded-xl hover:shadow-xl transition">
      <div className="text-5xl mb-4 text-blue-600">🎬</div>
      <h3 className="text-xl font-bold mb-2 text-gray-900">映画制作・上映</h3>
      <p className="text-gray-700">
        地域住民と共に映画制作や上映会を行い、文化交流の場を提供しています。
      </p>
    </div>

    {/* マルシェ企画 */}
    <div className="flex flex-col items-center text-center p-6 bg-gradient-to-b from-white to-blue-50 rounded-xl hover:shadow-xl transition">
      <div className="text-5xl mb-4 text-blue-600">🛒</div>
      <h3 className="text-xl font-bold mb-2 text-gray-900">マルシェ企画</h3>
      <p className="text-gray-700">
        地元生産者や学生が参加するマルシェを開催し、人と人の出会いをつなげます。
      </p>
    </div>

    {/* 交流イベント */}
    <div className="flex flex-col items-center text-center p-6 bg-gradient-to-b from-white to-blue-50 rounded-xl hover:shadow-xl transition">
      <div className="text-5xl mb-4 text-blue-600">🤝</div>
      <h3 className="text-xl font-bold mb-2 text-gray-900">交流イベント</h3>
      <p className="text-gray-700">
        ワークショップや交流会を通じ、新しいコミュニティの形を創造しています。
      </p>
    </div>

  </div>
</section>

      {/* 今後の展望 */}
      <section className="max-w-3xl mx-auto py-16 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-4 text-blue-600">今後の展望</h2>
        <p className="text-gray-700 leading-relaxed">
          地域の人々が気軽に集まり、共に新しい価値を創り出す場をさらに広げていきます。
        </p>
      </section>

      {/* フッター */}
      <footer className="bg-black text-white text-center py-6 mt-12">
        <p>&copy; 2025 Unitry | 千葉県我孫子市</p>
      </footer>
    </main>
  );
}