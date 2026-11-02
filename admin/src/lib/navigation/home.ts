/** Select the primary task without granting access absent from the session. */
export function primaryWorkspaceRoute(permissions: readonly string[], roles: readonly string[] = []): string | null {
    const roleDestinations: readonly [string, string, string][] = [
        ['director', 'analytics.dashboard.view', '/reports'],
        ['branch_manager', 'analytics.dashboard.view', '/reports'],
        ['accountant', 'analytics.dashboard.view', '/reports'],
        ['seller', 'sales.order.create', '/pos'],
        ['doctor', 'clinic.visit.view_any', '/work/visits'],
        ['master', 'workshop.work_order.view_any', '/work/work-orders'],
        ['warehouse', 'warehouse.stock.view', '/stock'],
        ['driver', 'delivery.trip.view_any', '/delivery'],
    ]
    const preferred = roleDestinations.find(([role, permission]) => roles.includes(role) && permissions.includes(permission))
    if (preferred) return preferred[2]
    const destinations: readonly [string, string][] = [
        ['analytics.dashboard.view', '/reports'],
        ['sales.order.create', '/pos'],
        ['clinic.visit.view_any', '/work/visits'],
        ['workshop.work_order.view_any', '/work/work-orders'],
        ['delivery.trip.view_any', '/delivery'],
    ]
    return destinations.find(([permission]) => permissions.includes(permission))?.[1] ?? null
}
