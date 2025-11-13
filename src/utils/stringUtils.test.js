import { jest } from '@jest/globals'
import { truncateString } from './stringUtils'

describe('stringUtils', () => {
    test('doesnt truncate strings under the provided maxLength', () => {
        const string = 'abcd'
        const maxLength = 6
        const truncatedString = truncateString(string, maxLength)
        expect(truncatedString).toBe(string)
        expect(truncatedString.length).toBeLessThan(maxLength)
    })

    test('truncates strings over the provided maxLength', () => {
        const string = 'abcdefghi'
        const maxLength = 6
        const truncatedString = truncateString(string, maxLength)
        expect(truncatedString.length).toBeLessThan(maxLength + 3 + 1)
    })

    test('truncated strings end with ...', () => {
        const string = 'abcdefghi'
        const maxLength = 6
        const truncatedString = truncateString(string, maxLength)
        expect(
            truncatedString.slice(truncatedString.length - 3, truncatedString.length)
        ).toBe('...')
    })

    test('truncated strings contain the original string', () => {
        const string = 'abcdefghi'
        const maxLength = 6
        const truncatedString = truncateString(string, maxLength)
        const expectedString = string.slice(0, string.length - 3)
        expect(
            truncatedString.slice(0, truncatedString.length - 3)
        ).toBe(expectedString)
    })
})
