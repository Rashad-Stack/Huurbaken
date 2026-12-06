import type { Page } from '@playwright/test'
import type { LeadInput } from '../../lib/validations'

const propertyTypeLabels: Record<LeadInput['propertyType'], string> = {
  APARTMENT: 'Verhuurd appartement',
  HOUSE: 'Verhuurde eengezinswoning',
  BUILDING: 'Meergezins woongebouw',
  COMMERCIAL: 'Gemengd gebruikspand',
  OTHER: 'Anders',
}

export function createLeadInput(overrides: Partial<LeadInput> = {}): LeadInput {
  return {
    firstName: 'Test',
    lastName: 'Playwright',
    email: 'test@example.com',
    phone: '0612345678',
    propertyAddress: 'Keizersgracht 1, Amsterdam',
    propertyType: 'APARTMENT',
    locale: 'nl',
    ...overrides,
  }
}

export async function fillLeadForm(page: Page, lead: LeadInput): Promise<void> {
  await page.getByLabel('Voornaam').fill(lead.firstName)
  await page.getByLabel('Achternaam').fill(lead.lastName)
  await page.getByLabel('E-mailadres').fill(lead.email)
  await page.getByLabel('Telefoonnummer').fill(lead.phone)
  await page.getByLabel('Adres van het pand').fill(lead.propertyAddress)
  await page.getByLabel('Type pand').click()
  await page.getByRole('option', { name: propertyTypeLabels[lead.propertyType] }).click()
}
