/**
 * Takes a string as input, then truncates it for display in the UI
 */
export const truncateString = (string: string, maxLength: number): string => {
    if (string.length <= maxLength) return string
    return string.slice(0, maxLength) + "..."
}