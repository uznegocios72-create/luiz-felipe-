import React from 'react';
import type { Tab } from '../App';
import { HomeIcon, DumbbellIcon, BrainIcon, GiftIcon, ChartIcon } from './icons/NavIcons';
import { useProgress } from '../hooks/useProgress';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const NavItem: React.FC<{
  label: Tab;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-1/5 transition-colors duration-200 ${isActive ? 'text-brand-primary' : 'text-gray-400'}`}
    aria-label={`Navegar para ${label}`}
  >
    {icon}
    <span className="text-xs mt-1">{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const { setLastTab } = useProgress();

  const handleTabClick = (tab: Tab) => {
    setActiveTab(tab);
    setLastTab(tab);
  };

  const navItems: { label: Tab; icon: React.ReactNode }[] = [
    { label: 'Início', icon: <HomeIcon /> },
    { label: 'Treinos', icon: <DumbbellIcon /> },
    { label: 'Mente', icon: <BrainIcon /> },
    { label: 'Bônus', icon: <GiftIcon /> },
    { label: 'Progresso', icon: <ChartIcon /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto h-20 bg-background border-t border-gray-200 flex justify-around items-center z-50">
      {navItems.map((item) => (
        <NavItem
          key={item.label}
          label={item.label}
          icon={item.icon}
          isActive={activeTab === item.label}
          onClick={() => handleTabClick(item.label)}
        />
      ))}
    </nav>
  );
};

export default BottomNav;