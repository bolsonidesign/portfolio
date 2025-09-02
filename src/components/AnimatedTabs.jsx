import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PenTool, SquareUserRound, Send } from 'lucide-react';

const TABS = [
  {
    id: 'work',
    label: 'Work',
    icon: PenTool,
  },
  {
    id: 'about',
    label: 'About me',
    icon: SquareUserRound,
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: Send,
  },
];

export function AnimatedTabs({ onTabChange, activeTab = 'work' }) {
  const [selected, setSelected] = useState(activeTab);

  useEffect(() => {
    setSelected(activeTab);
  }, [activeTab]);

  const handleTabClick = (tabId) => {
    setSelected(tabId);
    onTabChange?.(tabId);
  };

  return (
    <div className='flex'>
      <div className='relative flex space-x-2 rounded-xl border border-zinc-700/50 bg-zinc-800 p-2 shadow-lg'>
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isSelected = selected === tab.id;
          
          return (
            <button
              key={tab.id}
              type='button'
              onClick={() => handleTabClick(tab.id)}
              className='relative inline-flex h-9 items-center justify-center gap-2 px-3 text-zinc-400 transition-colors duration-100 hover:text-zinc-200'
            >
              {isSelected && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-lg bg-zinc-700"
                  transition={{
                    type: 'spring',
                    bounce: 0.1,
                    duration: 0.4,
                  }}
                />
              )}
              <Icon 
                className={`h-4 w-4 relative z-10 ${isSelected ? 'text-zinc-100' : ''}`} 
              />
              <span className={`text-sm font-medium relative z-10 ${isSelected ? 'text-zinc-100' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}