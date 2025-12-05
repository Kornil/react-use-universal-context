export function useUniversalContext<T>(context: React.Context<T>): T {
    return context as T;
}