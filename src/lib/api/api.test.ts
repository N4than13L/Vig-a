import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  getEvents,
  getFunnels,
  getPlans,
  getSessions,
  getUserById,
  getUsers,
  getWorkspace,
} from '@/lib/api'
import { ApiError, setSimulatedFailure, setSimulatedLatency } from '@/lib/api/client'

beforeEach(() => {
  setSimulatedLatency(0)
  setSimulatedFailure(false)
})

afterEach(() => {
  setSimulatedFailure(false)
})

describe('demo api', () => {
  it('returns the workspace', async () => {
    const workspace = await getWorkspace()
    expect(workspace.id).toBe('ws_demo')
    expect(workspace.timeZone).toBe('Europe/Madrid')
  })

  it('paginates events newest first', async () => {
    const result = await getEvents()

    expect(result.page).toBe(1)
    expect(result.pageSize).toBe(25)
    expect(result.items.length).toBeLessThanOrEqual(25)
    expect(result.total).toBeGreaterThan(result.items.length)

    const timestamps = result.items.map((event) => event.timestamp)
    expect([...timestamps].sort().reverse()).toEqual(timestamps)
  })

  it('filters events by type before paginating', async () => {
    const result = await getEvents({ types: ['sign_up'], pageSize: 100 })

    expect(result.total).toBeGreaterThan(0)
    expect(result.items.every((event) => event.name === 'sign_up')).toBe(true)
    expect(result.totalPages).toBe(Math.max(1, Math.ceil(result.total / result.pageSize)))
  })

  it('returns an empty page beyond the last one', async () => {
    const first = await getEvents({ pageSize: 10 })
    const beyond = await getEvents({ page: first.totalPages + 1, pageSize: 10 })

    expect(beyond.items).toHaveLength(0)
    expect(beyond.total).toBe(first.total)
    expect(beyond.totalPages).toBe(first.totalPages)
  })

  it('filters events by inclusive calendar day', async () => {
    const first = await getEvents({ pageSize: 1 })
    const day = first.items[0]?.timestamp.slice(0, 10)
    expect(day).toBeDefined()
    if (!day) return

    const result = await getEvents({ from: day, to: day, pageSize: 100 })
    expect(result.items.length).toBeGreaterThan(0)
    expect(result.items.every((event) => event.timestamp.startsWith(day))).toBe(true)
  })

  it('searches events by path', async () => {
    const result = await getEvents({ search: '/app/', pageSize: 100 })

    expect(result.total).toBeGreaterThan(0)
    expect(result.items.every((event) => event.context.path.includes('/app/'))).toBe(true)
  })

  it('rejects invalid pagination with an ApiError', async () => {
    await expect(getEvents({ page: 0 })).rejects.toMatchObject({
      name: 'ApiError',
      code: 'invalid_request',
    })
    await expect(getEvents({ pageSize: 500 })).rejects.toBeInstanceOf(ApiError)
  })

  it('can simulate a backend failure', async () => {
    setSimulatedFailure(true)

    await expect(getWorkspace()).rejects.toMatchObject({ code: 'simulated' })
  })

  it('searches users by name', async () => {
    const page = await getUsers({ pageSize: 1 })
    const target = page.items[0]
    expect(target).toBeDefined()
    if (!target) return

    const result = await getUsers({ search: target.name, pageSize: 100 })
    expect(result.items.some((user) => user.id === target.id)).toBe(true)
  })

  it('throws not_found for an unknown user', async () => {
    await expect(getUserById('usr_missing')).rejects.toMatchObject({ code: 'not_found' })
  })

  it('paginates sessions and returns funnels and plans', async () => {
    const sessions = await getSessions({ pageSize: 5 })
    const funnels = await getFunnels()
    const plans = await getPlans()

    expect(sessions.items).toHaveLength(5)
    expect(sessions.total).toBeGreaterThan(5)
    expect(funnels.length).toBeGreaterThan(0)
    expect(plans.some((plan) => plan.id === 'growth')).toBe(true)
  })
})
