import React, { useState, useEffect } from 'react';
import { LightDisplay } from './components/LightDisplay';
import { ControlDock } from './components/ControlDock';
import { TutorialOverlay } from './components/TutorialOverlay';
import { AppState, LightMode } from './types';
import { PRESETS } from './constants';
import { Info } from 'lucide-react';
import { AnimatePresence as FramerPresence } from 'framer-motion';

const App: React.FC = () => {
	const [state, setState] = useState<AppState>({
		isOn: true,
		color: PRESETS[1].hex, // Default Cyber Blue
		brightness: 1.0,
		mode: LightMode.SOLID,
		speed: 1.0,
		showControls: true,
	});

	const [lastTap, setLastTap] = useState(0);
	const [showTutorial, setShowTutorial] = useState(false);

	useEffect(() => {
		// Check if tutorial has been seen
		const hasSeenTutorial = localStorage.getItem('lumina_tutorial_seen_v1');
		if (!hasSeenTutorial) {
			setShowTutorial(true);
		}
	}, []);

	const handleTutorialComplete = () => {
		localStorage.setItem('lumina_tutorial_seen_v1', 'true');
		setShowTutorial(false);
	};

	const updateState = (partial: Partial<AppState>) => {
		setState((prev) => ({ ...prev, ...partial }));
	};

	// Toggle controls on double tap anywhere on screen
	const handleScreenTap = () => {
		const now = Date.now();
		if (now - lastTap < 300) {
			updateState({ showControls: !state.showControls });
		}
		setLastTap(now);
	};

	return (
		<div className="relative w-full h-full overflow-hidden select-none" onClick={handleScreenTap}>
			{/* Consultant Note for Developer */}
			{/* <div className="fixed top-4 left-0 right-0 z-10 flex justify-center pointer-events-none opacity-40">
        <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] flex items-center gap-1 border border-white/10">
            <Info size={10} />
            <span>React Native + Skia + Reanimated Prototype</span>
        </div>
      </div> */}

			<LightDisplay state={state} />

			{/* Stop propagation on controls so clicking them doesn't trigger the screen tap logic */}
			<div onClick={(e) => e.stopPropagation()}>
				<ControlDock state={state} updateState={updateState} />
			</div>

			{/* Tutorial Overlay */}
			<FramerPresence>{showTutorial && <TutorialOverlay onComplete={handleTutorialComplete} />}</FramerPresence>
		</div>
	);
};

export default App;
