export function resolveTab(
  tabId: string | null,
  defaultTab: string,
  validTabs: readonly string[] = []
) {
  if (!tabId) return defaultTab;
  if (validTabs.length && !validTabs.includes(tabId)) return defaultTab;
  return tabId;
}
