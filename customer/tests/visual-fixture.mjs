/* global localStorage */
// Browser-only fixtures: never imported by the application or shipped in dist.
export async function installCustomerFixture(page, locale = 'uz-latn', empty = false) {
  await page.addInitScript(({ locale }) => {
    localStorage.setItem('optika.customer.session', JSON.stringify({ state: { token: 'isolated-visual-fixture', locale }, version: 1 }))
  }, { locale })
  const customer = { id: 1, name: 'Visual fixture', phone: '+998 90 000 00 00', locale, telegram_id: null, debt_balance: '125000', abandoned_orders_count: 0, first_visit_at: null }
  const order = { id: 1, number: 'FIXTURE-001', status: 'ready', payment_status: 'partial', total: '450000', paid: '325000', debt: '125000', due_date: '2026-11-10', delivery_type: 'pickup', delivered_at: null, created_at: '2026-10-30' }
  const prescription = { id: 1, branch: 'Fixture branch', doctor: 'Fixture doctor', od: { sph: '-1.25', cyl: '-0.50', axis: 90, add: null }, os: { sph: '-1.00', cyl: '-0.25', axis: 85, add: null }, pd: '62', pd_near: null, prism: null, notes: 'Isolated visual fixture', valid_until: '2027-10-30', is_expired: false, created_at: '2026-10-30' }
  await page.route('**/api/v1/**', async route => {
    const path = new URL(route.request().url()).pathname.replace('/api/v1', '')
    let data
    if (path === '/customer/profile') data = customer
    else if (path === '/customer/orders') data = empty ? [] : [order]
    else if (path === '/customer/orders/1') data = order
    else if (path === '/customer/prescriptions') data = empty ? [] : [prescription]
    else if (path === '/customer/debt') data = { debt_balance: empty ? '0' : '125000', overdue_orders_count: 0 }
    else if (path === '/public/branches') data = [{ id: 1, name: 'Fixture branch' }]
    else if (path === '/customer/visits') data = []
    else if (path.endsWith('/rating')) data = null
    else if (path.includes('/delivery/')) data = { confirmation_status: 'confirmed' }
    else return route.fulfill({ status: 404, json: { message: 'Unmocked fixture endpoint' } })
    await route.fulfill({ json: { data, ...(Array.isArray(data) ? { meta: { current_page: 1, last_page: 1, total: data.length, per_page: 20 } } : {}) } })
  })
}
