let activeScrollLockId: string | null = null;

export function requestScrollLock(id: string): boolean {
  if (activeScrollLockId !== null && activeScrollLockId !== id) {
    return false;
  }
  activeScrollLockId = id;
  return true;
}

export function releaseScrollLock(id: string): void {
  if (activeScrollLockId === id) {
    activeScrollLockId = null;
  }
}

export function isScrollLockAvailable(id: string): boolean {
  return activeScrollLockId === null || activeScrollLockId === id;
}

export function getActiveScrollLockId(): string | null {
  return activeScrollLockId;
}

export function forceReleaseAllScrollLocks(): void {
  activeScrollLockId = null;
}
