import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { resolveTab } from '../utils/resolveTab';

export function useTabWithUrl(defaultTab: string, validTabs: string[] = []) {
  const [params, setParams] = useSearchParams();

  const urlTab = params.get('tab');

  const [activeTab, setActiveTab] = useState(() =>
    resolveTab(urlTab, defaultTab, validTabs)
  );

  useEffect(() => {
    setActiveTab(resolveTab(urlTab, defaultTab, validTabs));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlTab]);

  const changeTab = (tabId: string) => {
    setActiveTab(tabId);
    setParams({ tab: tabId });
  };

  return { activeTab, changeTab };
}
