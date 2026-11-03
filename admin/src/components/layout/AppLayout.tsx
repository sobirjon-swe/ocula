import { useEffect, useRef, useState } from 'react'
import { Boxes, ChevronRight, Glasses, LayoutDashboard, LogOut, Menu, Search, Settings2, ShoppingBag, WalletCards, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useLogout } from '@/features/auth/api'
import { useSession } from '@/lib/session'
import type { Locale } from '@/lib/api/types'
import { resources } from '@/features/workspace/resources'
import { useLocalePreference } from '@/lib/i18n/preference'
import { ErrorNotice } from '@/features/workspace/shared'
import { useWords } from '@/features/workspace/copy'

type Group = 'overview' | 'daily' | 'warehouse' | 'finance' | 'catalog' | 'admin'
type NavItem = { to: string; label: string; permission: string; group: Group }
function resourceGroup(path: string): Group {
    if (['products', 'brands', 'categories', 'services'].includes(path)) return 'catalog'
    if (['branches', 'users', 'devices', 'audit-log', 'expense-categories'].includes(path)) return 'admin'
    if (['cash/movements', 'expenses', 'debts', 'suppliers', 'supplier-transactions', 'bonus-entries', 'bonus-rules', 'branch-plans'].includes(path)) return 'finance'
    if (['orders', 'payments', 'returns', 'prescriptions', 'customers', 'shifts', 'visits', 'appointment-requests', 'work-orders'].includes(path)) return 'daily'
    return 'warehouse'
}
export function AppLayout() {
    const w = useWords(), user = useSession(s => s.user), permissions = useSession(s => s.permissions), locale = useSession(s => s.locale), preference = useLocalePreference(), logout = useLogout(), location = useLocation()
    const [menu, setMenu] = useState(false), [search, setSearch] = useState('')
    const rail = useRef<HTMLElement>(null)
    useEffect(() => {
        if (!menu) return
        const previous = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        const previousFocus = document.activeElement as HTMLElement | null
        const frame = requestAnimationFrame(() => rail.current?.querySelector<HTMLButtonElement>('button')?.focus())
        const escape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setMenu(false)
            if (event.key !== 'Tab') return
            const targets = [...(rail.current?.querySelectorAll<HTMLElement>('a,button,input,summary,select') ?? [])].filter(element => element.offsetParent !== null)
            const first = targets[0], last = targets.at(-1)
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
        }
        window.addEventListener('keydown', escape)
        return () => { cancelAnimationFrame(frame); document.body.style.overflow = previous; window.removeEventListener('keydown', escape); previousFocus?.focus() }
    }, [menu])
    const groups: { id: Group; label: string; icon: LucideIcon }[] = [
        { id: 'overview', label: w('Boshqaruv', 'Управление', 'Overview'), icon: LayoutDashboard },
        { id: 'daily', label: w('Kundalik ishlar', 'Ежедневная работа', 'Daily operations'), icon: ShoppingBag },
        { id: 'warehouse', label: w('Ombor va yetkazish', 'Склад и доставка', 'Stock & delivery'), icon: Boxes },
        { id: 'finance', label: w('Moliya', 'Финансы', 'Finance'), icon: WalletCards },
        { id: 'catalog', label: w('Katalog', 'Каталог', 'Catalog'), icon: Glasses },
        { id: 'admin', label: w('Tizim', 'Система', 'Administration'), icon: Settings2 },
    ]
    const nav: NavItem[] = [
        { to: '/reports', label: w('Bosh ekran va hisobotlar', 'Обзор и отчёты', 'Overview & reports'), permission: 'analytics.dashboard.view', group: 'overview' },
        { to: '/pos', label: w('Savdo', 'Продажа', 'Point of sale'), permission: 'sales.order.create', group: 'daily' },
        ...resources.map(r => ({ to: '/work/' + r.path.replaceAll('/', '~'), label: w(...r.title), permission: permissions.includes(r.permission) ? r.permission : permissions.includes(r.alternatePermission ?? '') ? (r.alternatePermission ?? r.permission) : (r.createPermission ?? r.permission), group: resourceGroup(r.path) })),
        { to: '/stock', label: w('Ombor qoldig‘i', 'Остатки склада', 'Stock balances'), permission: 'warehouse.stock.view', group: 'warehouse' },
        { to: '/delivery', label: w('Yetkazish', 'Доставка', 'Delivery'), permission: 'delivery.trip.view_any', group: 'warehouse' },
        { to: '/settings', label: w('Sozlamalar', 'Настройки', 'Settings'), permission: 'core.settings.view', group: 'admin' },
    ].filter(r => permissions.includes(r.permission)) as NavItem[]
    const current = nav.find(item => item.to === location.pathname)
    const initials = (user?.name ?? 'O').split(' ').slice(0, 2).map(part => part[0]).join('')
    const date = new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : locale === 'en' ? 'en-GB' : 'uz-UZ', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Tashkent' }).format(new Date())
    const matching = nav.filter(item => item.label.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
    return <div className="app-shell">
        <a className="skip-link" href="#workspace">{w('Asosiy qismga o‘tish', 'Перейти к содержанию', 'Skip to content')}</a>
        {menu && <button className="nav-backdrop" tabIndex={-1} onClick={() => setMenu(false)} aria-label={w('Menyudan tashqarini yopish', 'Скрыть фон меню', 'Dismiss navigation overlay')} />}
        <aside ref={rail} role={menu ? 'dialog' : undefined} aria-modal={menu || undefined} className={'app-rail' + (menu ? ' is-open' : '')} aria-label={w('Ish maydoni menyusi', 'Меню рабочего пространства', 'Workspace menu')}>
            <div className="rail-brand"><span className="brand-lens"><Glasses size={25} strokeWidth={1.7}/></span><strong>OPTIKA<span className="brand-period">.</span></strong><button className="icon-button rail-close" onClick={() => setMenu(false)} aria-label={w('Menyuni yopish', 'Закрыть меню', 'Close menu')}><X size={19}/></button></div>
            <label className="rail-search"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder={w('Bo‘limni topish…', 'Найти раздел…', 'Find a section…')} aria-label={w('Bo‘limni topish', 'Найти раздел', 'Find a section')}/></label>
            <nav className="rail-navigation" aria-label={w('Asosiy menyu', 'Основная навигация', 'Main navigation')}>
                {groups.map(group => {
                    const items = matching.filter(item => item.group === group.id)
                    if (!items.length) return null
                    const Icon = group.icon
                    return <details className="nav-group" key={group.id} open={search.trim().length > 0 || group.id === current?.group}><summary><Icon size={16}/><span>{group.label}</span><ChevronRight className="nav-group-chevron" size={14}/></summary>{items.map(item => <NavLink key={item.to} to={item.to} onClick={() => setMenu(false)} className={({isActive}) => 'rail-link' + (isActive ? ' is-active' : '')}><span>{item.label}</span><ChevronRight size={14}/></NavLink>)}</details>
                })}
                {!matching.length && <p className="nav-empty">{w('Bo‘lim topilmadi', 'Раздел не найден', 'No matching section')}</p>}
            </nav>
            <div className="rail-account"><span className="account-avatar">{initials}</span><div><strong>{user?.name}</strong><span>{user?.branch?.name ?? user?.phone}</span></div></div>
        </aside>
        <div className="app-stage">
            <header className="app-header">
                <button className="icon-button menu-toggle" onClick={() => setMenu(true)} aria-expanded={menu} aria-label={w('Menyuni ochish', 'Открыть меню', 'Open menu')}><Menu size={21}/></button>
                <div className="header-context"><span>OPTIKA</span><ChevronRight size={13}/><strong>{current?.label ?? w('Ish maydoni', 'Рабочее пространство', 'Workspace')}</strong></div>
                <time className="header-date">{date}</time>
                <select className="locale-select" aria-label={w('Til', 'Язык', 'Language')} value={locale} onChange={e => preference.change(e.target.value as Locale)}><option value="uz-latn">O‘zbekcha</option><option value="uz-cyrl">Ўзбекча</option><option value="ru">Русский</option><option value="en">English</option></select>
                <span className="header-avatar" title={user?.name}>{initials}</span>
                <button className="icon-button" onClick={() => logout.mutate()} aria-label={w('Chiqish', 'Выйти', 'Sign out')}><LogOut size={18}/></button>
            </header>
            <main id="workspace" className="app-content" tabIndex={-1}><ErrorNotice error={preference.error}/><Outlet/></main>
        </div>
    </div>
}
