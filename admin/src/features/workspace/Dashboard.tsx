import { Link } from 'react-router-dom'
import { ArrowUpRight, CircleCheck, Clock3, ReceiptText, Wallet } from 'lucide-react'
import { useLabel, useWords } from './copy'
import { money } from './money'
import { DataTable, rows, textValue, type Row } from './shared'

export function Dashboard({ data }: { data: Record<string, unknown> }) {
    const label = useLabel(), w = useWords()
    const attention = rows(data.attention), branches = rows(data.branch_ranking)
    const elapsed = Number(data.month_elapsed_percent)
    const metrics = ['cash_net_today', 'net_profit_today', 'total_debt', 'overdue_orders']
    const metricIcons = [Wallet, ArrowUpRight, ReceiptText, Clock3]
    function target(href: unknown) {
        const path = String(href ?? '/reports')
        if (['/orders', '/debts', '/transfers', '/shifts', '/lost-sales', '/products'].includes(path)) return '/work' + path
        return path.startsWith('/api/') ? '/reports' : path
    }
    function progress(item: Row) {
        const supplied = item.percent == null ? NaN : Number(item.percent)
        return Number.isFinite(supplied) ? supplied : null
    }
    return (
        <div className="space-y-6">
            <dl className="dashboard-metrics grid grid-cols-2 gap-4 xl:grid-cols-4">
                {metrics.map((key, index) => { const Icon = metricIcons[index]; return (
                    <div key={key} className="metric-plane ui-glass">
                        <dt><span className={'metric-icon metric-icon-' + index}><Icon size={19}/></span><span>{label(key)}</span></dt>
                        <dd className={`break-words text-2xl font-semibold tabular-nums ${index > 1 ? 'text-amber-800' : 'text-brand-900'}`}>
                            {key === 'overdue_orders' ? textValue(data[key]) : money(data[key])}
                        </dd>
                    </div>
                )})}
            </dl>
            <div className="widget-grid">
                <section className="widget widget-wide glass-panel p-5">
                    <div className="mb-3 flex items-center justify-between gap-3">
                        <h2 className="text-lg font-semibold">{label('attention')}</h2>
                        <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold tabular-nums text-brand-900">{attention.length}</span>
                    </div>
                    <ul className="divide-y divide-neutral-200">
                        {attention.map((item: Row, i) => (
                            <li key={i} className="flex flex-wrap items-center justify-between gap-3 py-4">
                                <div className="min-w-0 space-y-1">
                                    <div className="font-medium">{label(String(item.type))}</div>
                                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-neutral-600">
                                        {item.branch_id !== undefined && <span>{label('branch_id')} #{textValue(item.branch_id)}</span>}
                                        {item.count !== undefined && <span className="tabular-nums">{textValue(item.count)}</span>}
                                        {item.amount !== undefined && <span className="font-semibold tabular-nums text-red-700">{money(item.amount)}</span>}
                                    </div>
                                </div>
                                <Link className="action-secondary" to={target(item.href)}>{w('Ko‘rib chiqish', 'Проверить', 'Review')}</Link>
                            </li>
                        ))}
                    </ul>
                    {attention.length === 0 && <div className="attention-clear"><span><CircleCheck size={27}/></span><p>{w('E’tibor talab qiladigan holat yo‘q.', 'Нет ситуаций, требующих внимания.', 'Nothing currently needs attention.')}</p></div>}
                </section>
                <section className="widget widget-side glass-panel space-y-5 p-5">
                    <h2 className="text-lg font-semibold">{w('Moliyaviy majburiyatlar', 'Финансовые обязательства', 'Financial obligations')}</h2>
                    <dl className="space-y-5">
                        <div className="space-y-2"><dt className="text-sm text-neutral-600">{label('outstanding_liability')}</dt><dd className="break-words text-2xl font-semibold tabular-nums">{money(data.outstanding_liability)}</dd></div>
                        <div className="space-y-2"><dt className="text-sm text-neutral-600">{label('month_elapsed_percent')}</dt><dd className="font-semibold tabular-nums">{textValue(data.month_elapsed_percent)}%</dd></div>
                    </dl>
                    {Number.isFinite(elapsed) && <progress className="h-2 w-full accent-brand-600" max={100} value={Math.max(0, Math.min(100, elapsed))} aria-label={label('month_elapsed_percent')} />}
                </section>
            </div>
            <section className="glass-panel space-y-4 p-5">
                <h2 className="text-lg font-semibold">{label('branch_ranking')}</h2>
                {branches.length > 0 ? <>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {branches.map((item, i) => {
                            const percent = progress(item)
                            return <div key={`${item.branch_id}-${i}`} className="min-w-0 border-b border-neutral-200 py-4">
                                <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h3 className="font-medium">{textValue(item.branch_name ?? item.name ?? `${label('branch_id')} #${textValue(item.branch_id)}`)}</h3>{item.type != null && <span className="text-sm text-neutral-600">{label(String(item.type))}</span>}</div>
                                <dl className="space-y-2 text-sm"><div className="flex flex-wrap justify-between gap-2"><dt className="text-neutral-600">{label('achieved_amount')}</dt><dd className="font-semibold tabular-nums">{item.type === 'orders' ? textValue(item.achieved_amount) : money(item.achieved_amount)}</dd></div><div className="flex flex-wrap justify-between gap-2"><dt className="text-neutral-600">{label('target_amount')}</dt><dd className="tabular-nums">{item.type === 'orders' ? textValue(item.target_amount) : money(item.target_amount)}</dd></div></dl>
                                {percent !== null && <div className="mt-4 space-y-1"><div className="text-right text-sm font-medium tabular-nums">{percent.toLocaleString(undefined, { maximumFractionDigits: 1 })}%</div><progress className="h-2 w-full accent-brand-600" max={100} value={Math.max(0, Math.min(100, percent))} aria-label={`${label('branch_id')} ${textValue(item.branch_id)}: ${label('percent')}`} /></div>}
                            </div>
                        })}
                    </div>
                    <details className="pt-2"><summary className="cursor-pointer py-2 text-sm font-medium text-brand-700">{w('Batafsil ma’lumot', 'Подробные данные', 'Detailed figures')}</summary><DataTable data={branches} columns={['branch_id', 'cash_today', 'type', 'target_amount', 'achieved_amount', 'percent', 'month_elapsed_pct']} /></details>
                </> : <p className="py-4 text-sm text-neutral-600">{w('Tanlangan davr uchun filial ma’lumotlari yo‘q.', 'Нет данных по филиалам за выбранный период.', 'No branch data for the selected period.')}</p>}
            </section>
        </div>
    )
}
