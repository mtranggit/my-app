import { sum } from './sum'

describe('sum', () => {
  it('adds two positive numbers', () => {
    expect(sum(2, 3)).toBe(5)
  })

  it('adds negative numbers', () => {
    expect(sum(-2, -3)).toBe(-5)
  })

  it('handles a mix of positive and negative numbers', () => {
    expect(sum(7, -4)).toBe(3)
  })

  it('handles zero', () => {
    expect(sum(0, 9)).toBe(9)
    expect(sum(9, 0)).toBe(9)
  })
})
