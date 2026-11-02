import { test } from 'node:test'
import assert from 'node:assert/strict'
import { primaryWorkspaceRoute } from '../src/lib/navigation/home.ts'

test('director with checkout permission starts on overview', () => {
    assert.equal(primaryWorkspaceRoute(['sales.order.create', 'analytics.dashboard.view']), '/reports')
})
test('operational roles start with their own working surface', () => {
    assert.equal(primaryWorkspaceRoute(['sales.order.create']), '/pos')
    assert.equal(primaryWorkspaceRoute(['clinic.visit.view_any']), '/work/visits')
    assert.equal(primaryWorkspaceRoute(['workshop.work_order.view_any']), '/work/work-orders')
    assert.equal(primaryWorkspaceRoute(['delivery.trip.view_any']), '/delivery')
})
test('unknown permissions never grant a working surface', () => {
    assert.equal(primaryWorkspaceRoute([]), null)
})
test('shared analytics permission does not displace a staff role working surface', () => {
    const common=['analytics.dashboard.view']
    assert.equal(primaryWorkspaceRoute([...common,'sales.order.create'],['seller']), '/pos')
    assert.equal(primaryWorkspaceRoute([...common,'clinic.visit.view_any'],['doctor']), '/work/visits')
    assert.equal(primaryWorkspaceRoute([...common,'workshop.work_order.view_any'],['master']), '/work/work-orders')
    assert.equal(primaryWorkspaceRoute([...common,'delivery.trip.view_any'],['driver']), '/delivery')
    assert.equal(primaryWorkspaceRoute([...common,'warehouse.stock.view'],['warehouse']), '/stock')
    assert.equal(primaryWorkspaceRoute([...common,'sales.order.create'],['director']), '/reports')
})
