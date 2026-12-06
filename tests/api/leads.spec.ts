import { expect, test } from '@playwright/test'
import { createLeadInput } from '../helpers/lead-form'

test('validates the leads API for empty, invalid, and valid submissions', async ({ request }) => {
  const emptyResponse = await request.post('/api/leads', { data: {} })
  expect(emptyResponse.status()).toBe(400)

  const invalidEmailResponse = await request.post('/api/leads', {
    data: createLeadInput({ email: 'notanemail' }),
  })
  expect(invalidEmailResponse.status()).toBe(400)

  const validResponse = await request.post('/api/leads', {
    data: createLeadInput({ email: `playwright-${Date.now()}@example.com` }),
  })
  expect(validResponse.status()).toBe(201)
})
