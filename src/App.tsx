import { Blocks, Timer } from 'lucide-react';
import { useState } from 'react';
import { OneFocusApp } from './apps/one-focus';
import { FloatingNavBar, type FloatingNavItem } from './components';
import { ComponentsPlayground } from './pages';
import { ThemeProvider } from './tokens';

type AppTab = 'one-focus' | 'components';

const NAV_ITEMS: readonly FloatingNavItem<AppTab>[] = [
  {
    id: 'one-focus',
    label: 'One Focus',
    icon: <Timer className="h-[18px] w-[18px]" />,
  },
  {
    id: 'components',
    label: 'Components',
    icon: <Blocks className="h-[18px] w-[18px]" />,
  },
] as const;

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('one-focus');

  return (
    <ThemeProvider>
      <div className="relative min-h-screen">
        {activeTab === 'one-focus' ? <OneFocusApp /> : <ComponentsPlayground />}

        <FloatingNavBar
          items={NAV_ITEMS}
          activeId={activeTab}
          onSelect={(nextTab) => {
            setActiveTab(nextTab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>
    </ThemeProvider>
  );
}

export default App;
