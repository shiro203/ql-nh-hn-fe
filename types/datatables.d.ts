import 'datatables.net'

declare module 'datatables.net' {
  interface Config {
    responsive?: boolean | object
  }
}
