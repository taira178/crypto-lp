// app/page.tsx
import { exchanges as raw } from "../exchanges";



function sortByRewardDesc<T extends { rewardJpy:number }>(arr:T[]) {
  return [...arr].sort((a,b)=> b.rewardJpy - a.rewardJpy);
}

export default function Home() {
  const exchanges = sortByRewardDesc(raw);
  return (
    <main className="mx-auto max-w-screen-md p-4 space-y-4">
      <section className="text-center space-y-2">
        <h1 className="text-2xl font-bold">暗号資産 取引所ランキング</h1>
        <p className="text-sm text-gray-500">本ページはプロモーションを含みます</p>
      </section>

      <section className="space-y-3">
        {exchanges.map((ex, idx) => (
          <article key={ex.name} className="border rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">{idx + 1}位：{ex.name}</h2>
              <span className="text-sm bg-gray-100 px-2 py-1 rounded">
                報酬：{ex.rewardJpy.toLocaleString()}円
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-1">条件：{ex.condition}</p>
            {ex.notes && (
              <p className="text-xs text-gray-500 mt-1">補足：{ex.notes}</p>
            )}
            <a
              href={`${ex.url}?utm_source=tiktok&utm_medium=bio&utm_campaign=lp_rank`}
              className="mt-3 inline-block w-full text-center bg-black text-white rounded-lg py-3 text-base"
            >
              無料で口座開設
            </a>
          </article>
        ))}
      </section>

      <footer className="pt-6 text-xs text-gray-500">
        投資は価格変動リスクを伴います。条件・報酬はASPの最新表記を必ずご確認ください。
      </footer>
    </main>
  );
}
