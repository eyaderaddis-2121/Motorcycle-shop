import { BIKES, DEALERS, EXPERIENCES, SERVICE_TYPES, TIME_SLOTS } from '../data'

// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns a map of field -> message; empty = valid.

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s.-]{7,20}$/
const POSTCODE = /^[A-Z0-9][A-Z0-9 -]{2,9}$/i
const PLATE = /^[A-Z0-9 -]{2,10}$/i

export const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

function person(input: Record<string, unknown>, errors: FieldErrors, phoneRequired = false) {
  const name = str(input.name)
  const email = str(input.email)
  const phone = str(input.phone)
  if (name.length < 2) errors.name = 'Enter your full name.'
  else if (name.length > 120) errors.name = 'Keep your name under 120 characters.'
  if (!EMAIL.test(email)) errors.email = 'Enter a valid email address.'
  if (phoneRequired && !phone) errors.phone = 'Enter a phone number so the dealer can confirm.'
  else if (phone && !PHONE.test(phone)) errors.phone = 'Enter a valid phone number.'
}

/** A date from tomorrow onwards that is not a Sunday (dealers are closed). */
function bookingDate(value: string, errors: FieldErrors, today: Date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    errors.date = 'Choose a date.'
    return
  }
  const d = new Date(value + 'T12:00:00')
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)
  const last = new Date(today.getFullYear(), today.getMonth() + 6, today.getDate())
  if (Number.isNaN(d.getTime()) || d < start) errors.date = 'Choose a date from tomorrow onwards.'
  else if (d > last) errors.date = 'Bookings open six months ahead.'
  else if (d.getDay() === 0) errors.date = 'Dealers are closed on Sundays.'
}

export const LICENCES = [
  { value: 'A', label: 'Full A licence' },
  { value: 'A2', label: 'A2 licence' },
  { value: 'none', label: 'No licence yet' },
] as const

export function validateTestRide(input: Record<string, unknown>, today = new Date()): FieldErrors {
  const errors: FieldErrors = {}
  const bike = BIKES.find((b) => b.slug === str(input.bike))
  if (!bike) errors.bike = 'Choose a bike to ride.'
  if (!DEALERS.some((d) => d.id === str(input.dealer))) errors.dealer = 'Choose a dealer.'
  bookingDate(str(input.date), errors, today)
  if (!TIME_SLOTS.includes(str(input.time) as (typeof TIME_SLOTS)[number])) errors.time = 'Choose a time.'
  const licence = str(input.licence)
  if (!LICENCES.some((l) => l.value === licence)) errors.licence = 'Choose your licence.'
  else if (licence === 'none') errors.licence = 'You need a licence to ride on the road. Try the Riding Academy instead.'
  else if (licence === 'A2' && bike && !bike.a2) errors.licence = `The ${bike.name} needs a full A licence. The Brava 660 and Corsa 800 are A2 ready.`
  person(input, errors, true)
  if (input.consent !== true) errors.consent = 'Confirm you will bring your licence and boots.'
  return errors
}

export function validateService(input: Record<string, unknown>, today = new Date()): FieldErrors {
  const errors: FieldErrors = {}
  if (!str(input.model)) errors.model = 'Choose your bike.'
  const plate = str(input.plate)
  if (!PLATE.test(plate)) errors.plate = 'Enter the number plate, 2 to 10 letters or digits.'
  const rawMileage = typeof input.mileage === 'number' ? String(input.mileage) : str(input.mileage)
  const mileage = Number(rawMileage)
  if (rawMileage === '' || !Number.isFinite(mileage) || mileage < 0 || mileage > 500000) errors.mileage = 'Enter the mileage in miles.'
  const services = Array.isArray(input.services) ? input.services.map(String) : []
  if (!services.length) errors.services = 'Choose at least one service.'
  else if (services.some((s) => !SERVICE_TYPES.some((t) => t.id === s))) errors.services = 'Choose services from the list.'
  if (!DEALERS.some((d) => d.id === str(input.dealer))) errors.dealer = 'Choose a dealer.'
  bookingDate(str(input.date), errors, today)
  if (!TIME_SLOTS.includes(str(input.time) as (typeof TIME_SLOTS)[number])) errors.time = 'Choose a drop-off time.'
  person(input, errors, true)
  if (str(input.notes).length > 1000) errors.notes = 'Keep notes under 1,000 characters.'
  return errors
}

export function validateExperience(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const exp = EXPERIENCES.find((e) => e.slug === str(input.experience))
  if (!exp) errors.experience = 'Choose an event.'
  else if (exp.seats <= 0) errors.experience = 'That event is full. Join the waiting list from the event card.'
  const riders = Number(input.riders)
  if (!Number.isInteger(riders) || riders < 1 || riders > 4) errors.riders = 'Choose 1 to 4 riders.'
  else if (exp && riders > exp.seats) errors.riders = `Only ${exp.seats} ${exp.seats === 1 ? 'seat is' : 'seats are'} left.`
  person(input, errors)
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Enter a valid email address.' }
}

export const COUNTRIES = ['United States', 'Canada', 'Mexico'] as const

export function validateAddress(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  person(input, errors, true)
  if (str(input.address).length < 4) errors.address = 'Enter the street address.'
  if (str(input.city).length < 2) errors.city = 'Enter the city.'
  if (!POSTCODE.test(str(input.postcode))) errors.postcode = 'Enter a valid ZIP or postal code.'
  if (!COUNTRIES.includes(str(input.country) as (typeof COUNTRIES)[number])) errors.country = 'We deliver to the US, Canada and Mexico.'
  return errors
}

/** Luhn check for the demo card form. Only the last four digits leave the page. */
export function luhn(digits: string) {
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i])
    if (i % 2) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
  }
  return digits.length >= 13 && sum % 10 === 0
}

export function validateCard(input: { number: string; expiry: string; cvc: string; holder: string }, today = new Date()): FieldErrors {
  const errors: FieldErrors = {}
  const digits = input.number.replace(/\D/g, '')
  if (!luhn(digits) || digits.length > 19) errors.number = 'Enter a valid card number. In this demo, use 4242 4242 4242 4242.'
  const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(input.expiry.trim())
  if (!m) errors.expiry = 'Use MM / YY.'
  else {
    const month = Number(m[1])
    const year = 2000 + Number(m[2])
    const end = new Date(year, month, 1)
    if (month < 1 || month > 12) errors.expiry = 'Use a month from 01 to 12.'
    else if (end <= new Date(today.getFullYear(), today.getMonth(), 1)) errors.expiry = 'This card has expired.'
  }
  if (!/^\d{3,4}$/.test(input.cvc.trim())) errors.cvc = 'Enter the 3 or 4 digit code.'
  if (input.holder.trim().length < 2) errors.holder = 'Enter the name on the card.'
  return errors
}

export const PAYMENT_METHODS = [
  { value: 'card', label: 'Card' },
  { value: 'finance', label: 'Finance' },
  { value: 'dealer', label: 'Pay at dealer' },
] as const
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]['value']
