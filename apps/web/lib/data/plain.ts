/**
 * Amplify model records carry lazy-loader functions for their relationships (customer, charges,
 * notesLog…). A server action can't send functions to the browser, so the whole call fails and the
 * page sees nothing. Strip them (JSON keeps only the data) before returning records to a client.
 */
export function plain<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}
