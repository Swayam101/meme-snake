'use client';

import { normalMode, modiMode, zenMode } from '../lib/config/gameModes';
import { audioManager } from '../lib/utils/audioManager';

interface MenuProps {
  onModeChange: (mode: any) => void;
}

export default function Menu({ onModeChange }: MenuProps) {
  const handleModeChange = (modeName: string) => {
    let baseMode;
    switch (modeName) {
      case 'normal':
        baseMode = normalMode;
        break;
      case 'modi':
        baseMode = modiMode;
        break;
      case 'zen':
        baseMode = zenMode;
        break;
      default:
        baseMode = normalMode;
    }
    
    let audio = null;
    if (audioManager) {
      audio = audioManager.getAudio(modeName);
    }
    const modeWithAudio = { ...baseMode, bgMusic: audio };
    
    onModeChange(modeWithAudio);
    document.body.style.backgroundImage = baseMode.back;
  };

  return (
    <div className="absolute left-[5%] top-[10%] text-2xl flex flex-col justify-around font-['Proza_Libre']">
      <div className="flex flex-col gap-4">
        <div 
          data-name="normal"
          className="menu-item normal-mode flex items-center cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => handleModeChange('normal')}
        >
          <div className="w-[5vw]">
            <img src="/images/snakeHead.jpg" className="h-[7vh]" alt="Normal Snake" />
          </div>
          <div>Normal Mode</div>
        </div>
        
        <div 
          data-name="modi"
          className="menu-item modiji-mode flex items-center cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => handleModeChange('modi')}
        >
          <div className="w-[5vw]">
            <img src="/images/modiji.png" className="h-[5vw]" alt="Modi Ji" />
          </div>
          <div>Modi Ji Mode</div>
        </div>
        
        <div 
          data-name="zen"
          className="menu-item zen-mode flex items-center cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => handleModeChange('zen')}
        >
          <div className="w-[5vw]">
            <img src="/images/zenHead.png" className="h-[5vw]" alt="Zen Mode" />
          </div>
          <div>Zen Mode</div>
        </div>
      </div>
    </div>
  );
}