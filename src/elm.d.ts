declare module "*.elm" {
  export const Elm: Record<string, { init(options?: unknown): unknown }>
}
