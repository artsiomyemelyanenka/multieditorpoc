export type Command = {
    id: string,
    user: string,
    cmd: string,
    params: Record<string, string>
}