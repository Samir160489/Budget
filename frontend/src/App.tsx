const tiles = [
  { title: "Доходы", value: "—", note: "Поступления за выбранный месяц" },
  { title: "Расходы", value: "—", note: "Расходы за выбранный месяц" },
  { title: "Остаток", value: "—", note: "Доходы минус расходы" },
  { title: "Накопления", value: "200 000 ₽", note: "Целевая сумма накоплений" }
];

export default function App() {
  return <main className="shell">
    <header className="topbar"><div><p className="eyebrow">ЛИЧНЫЕ ФИНАНСЫ</p><h1>Семейный бюджет</h1><p className="muted">Планирование и учёт семейных финансов</p></div><span className="locale">Русский · RUB</span></header>
    <section className="notice" aria-live="polite"><strong>Начальная версия проекта</strong><p>Интерфейс — демонстрационный каркас. Данные пока не сохраняются и не являются реальными финансовыми показателями.</p></section>
    <section className="grid" aria-label="Сводка бюджета">{tiles.map(tile => <article className="tile" key={tile.title}><p className="muted">{tile.title}</p><strong>{tile.value}</strong><small>{tile.note}</small></article>)}</section>
    <section className="panel"><div><h2>Рабочая область</h2><p className="muted">Следующие модули: операции, счета, категории, бюджет по месяцам и цели накоплений.</p></div><span className="status">Разработка</span></section>
    <footer>Семейный бюджет · версия 0.1.0 · интерфейс ru-RU</footer>
  </main>;
}
