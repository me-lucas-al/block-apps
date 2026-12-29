export class FakeStorage implements Storage {
  private readonly textByKey = new Map<string, string>()

  get length(): number {
    return this.textByKey.size
  }

  clear(): void {
    this.textByKey.clear()
  }

  getItem(key: string): string | null {
    return this.textByKey.get(key) ?? null
  }

  key(index: number): string | null {
    return Array.from(this.textByKey.keys())[index] ?? null
  }

  removeItem(key: string): void {
    this.textByKey.delete(key)
  }

  setItem(key: string, text: string): void {
    this.textByKey.set(key, text)
  }
}
