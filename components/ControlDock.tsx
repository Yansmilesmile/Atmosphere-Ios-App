import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRESETS, ANIMATION_CONFIG } from '../constants';
import { AppState, LightMode } from '../types';
import { Power, Sun, Zap, Activity, Repeat, Palette, Sparkles, X } from 'lucide-react';
import { generateMood } from '../services/geminiService';

interface ControlDockProps {
	state: AppState;
	updateState: (partial: Partial<AppState>) => void;
}

export const ControlDock: React.FC<ControlDockProps> = ({ state, updateState }) => {
	const [isMagicOpen, setMagicOpen] = useState(false);
	const [magicPrompt, setMagicPrompt] = useState('');
	const [loading, setLoading] = useState(false);

	const togglePower = () => {
		updateState({ isOn: !state.isOn });
	};

	const handleMagicSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!magicPrompt.trim()) return;

		setLoading(true);
		try {
			const result = await generateMood(magicPrompt);
			updateState({
				color: result.hex,
				mode: result.mode as LightMode,
				isOn: true,
			});
			setMagicOpen(false);
			setMagicPrompt('');
		} catch (err) {
			alert('Failed to generate magic mood. Check API Key.');
		} finally {
			setLoading(false);
		}
	};

	return (
		<>
			{/* Main Dock */}
			<AnimatePresence>
				{state.showControls && (
					<motion.div
						initial={{ y: 200, opacity: 0, scale: 0.95 }}
						animate={{ y: 0, opacity: 1, scale: 1 }}
						exit={{ y: 200, opacity: 0, scale: 0.95 }}
						transition={{ type: 'spring', stiffness: 400, damping: 28 }}
						className="fixed bottom-8 left-4 right-4 z-50 flex flex-col gap-4 max-w-[400px] mx-auto"
					>
						{/* The iOS 26 Liquid Glass Panel */}
						<div className="relative overflow-hidden bg-neutral-900/30 backdrop-blur-[60px] border border-white/15 rounded-[44px] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/5">
							{/* "Liquid" Top Highlight */}
							<div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />

							{/* Top Row: Power, Brightness, Magic */}
							<div className="flex items-center gap-4 mb-6">
								<motion.button
									whileTap={{ scale: 0.9 }}
									onClick={togglePower}
									className={`relative w-[68px] h-[68px] rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
										state.isOn ? 'bg-white text-black shadow-white/25' : 'bg-white/5 text-white/40 border border-white/5'
									}`}
								>
									<Power size={28} strokeWidth={2.5} />
								</motion.button>

								{/* Brightness Slider - Etched Glass Style */}
								<div className="flex-1 bg-black/20 rounded-[28px] p-1.5 border border-white/5 relative overflow-hidden h-[68px] flex items-center px-5 shadow-inner">
									<Sun size={22} className="text-white/50 mr-3 z-10" strokeWidth={2.5} />
									<input
										type="range"
										min="0.1"
										max="1"
										step="0.01"
										value={state.brightness}
										onChange={(e) => updateState({ brightness: parseFloat(e.target.value) })}
										className="w-full h-full opacity-0 absolute inset-0 z-30 cursor-pointer"
									/>
									{/* Track Background */}
									<div className="absolute left-[54px] right-5 h-1.5 bg-white/10 rounded-full overflow-hidden pointer-events-none z-0">
										{/* Fill */}
										<div
											className="h-full bg-white rounded-full transition-all duration-100 ease-out shadow-[0_0_10px_rgba(255,255,255,0.5)]"
											style={{ width: `${state.brightness * 100}%` }}
										/>
									</div>
								</div>

								{/* <motion.button
                    whileTap={{ scale: 0.9, rotate: 15 }}
                    onClick={() => setMagicOpen(true)}
                    className="w-[68px] h-[68px] rounded-[28px] bg-gradient-to-br from-[#6366f1] via-[#a855f7] to-[#ec4899] flex items-center justify-center text-white shadow-lg shadow-purple-500/30 border border-white/20"
                 >
                    <Sparkles size={26} strokeWidth={2.5} fill="rgba(255,255,255,0.3)" />
                 </motion.button> */}
							</div>

							{/* Middle Row: Modes - Segmented Control Style */}
							<div className="grid grid-cols-4 gap-1 mb-8 bg-black/20 p-1.5 rounded-[32px] border border-white/5 shadow-inner">
								{[
									{ id: LightMode.SOLID, icon: Palette, label: 'Solid' },
									{ id: LightMode.BREATHE, icon: Activity, label: 'Breathe' },
									{ id: LightMode.STROBE, icon: Zap, label: 'Strobe' },
									{ id: LightMode.SPECTRUM, icon: Repeat, label: 'Cycle' },
								].map((mode) => {
									const isActive = state.mode === mode.id;
									return (
										<motion.button
											key={mode.id}
											whileTap={{ scale: 0.95 }}
											onClick={() => updateState({ mode: mode.id })}
											className={`flex flex-col items-center justify-center py-4 rounded-[26px] transition-all relative ${
												isActive ? 'text-black font-semibold' : 'text-white/50 hover:bg-white/5'
											}`}
										>
											{isActive && (
												<motion.div
													layoutId="activeMode"
													className="absolute inset-0 bg-white shadow-md rounded-[26px]"
													transition={{ type: 'spring', stiffness: 500, damping: 30 }}
												/>
											)}
											<span className="relative z-10">
												<mode.icon size={22} strokeWidth={2.5} />
											</span>
										</motion.button>
									);
								})}
							</div>

							{/* Bottom Row: Color Presets */}
							<div className="flex justify-between px-2 pb-1">
								{PRESETS.map((preset) => (
									<motion.button
										key={preset.id}
										whileTap={{ scale: 0.8 }}
										onClick={() => updateState({ color: preset.hex, isOn: true })}
										className={`relative w-11 h-11 rounded-full cursor-pointer transition-all duration-300 shadow-md ${
											state.color === preset.hex
												? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-transparent'
												: 'opacity-80 hover:opacity-100 hover:scale-105'
										}`}
										style={{ background: preset.gradient || preset.hex }}
									/>
								))}
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Magic Mood Modal - Liquid Glass Style */}
			<AnimatePresence>
				{isMagicOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-md p-4"
					>
						{/* Click outside to close */}
						<div className="absolute inset-0" onClick={() => setMagicOpen(false)} />

						<motion.div
							variants={ANIMATION_CONFIG.modal}
							initial="initial"
							animate="animate"
							exit="exit"
							className="relative w-full max-w-sm bg-neutral-900/60 backdrop-blur-[60px] border border-white/20 rounded-[44px] shadow-2xl overflow-hidden ring-1 ring-white/10"
						>
							{/* Decorative gradients inside modal */}
							<div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-b from-purple-500/20 to-transparent pointer-events-none blur-3xl" />

							<div className="relative p-8">
								<div className="flex justify-between items-center mb-6">
									<div className="flex items-center gap-3">
										<div className="p-2.5 rounded-2xl bg-gradient-to-tr from-purple-500 to-pink-500 shadow-lg shadow-purple-500/20">
											<Sparkles size={18} className="text-white" fill="white" />
										</div>
										<h3 className="text-xl font-bold text-white tracking-tight">Magic Mood</h3>
									</div>
									<button
										onClick={() => setMagicOpen(false)}
										className="w-9 h-9 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-white/60 hover:bg-white/20 hover:text-white transition-colors"
									>
										<X size={18} strokeWidth={2.5} />
									</button>
								</div>

								<p className="text-white/70 text-sm mb-6 font-medium leading-relaxed">
									What's the vibe? Describe a scene (e.g., "Cyberpunk Tokyo rain") and AI will craft the light.
								</p>

								<form onSubmit={handleMagicSubmit}>
									<div className="relative mb-6">
										<input
											type="text"
											placeholder="Describe your vibe..."
											className="w-full bg-black/20 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder-white/30 focus:border-purple-500/50 focus:bg-black/30 outline-none transition-all shadow-inner"
											value={magicPrompt}
											onChange={(e) => setMagicPrompt(e.target.value)}
											autoFocus
										/>
									</div>

									<motion.button
										whileTap={{ scale: 0.96 }}
										type="submit"
										disabled={loading || !magicPrompt}
										className={`w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 shadow-lg transition-all
                                ${
																	loading
																		? 'bg-white/10 cursor-wait'
																		: 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-purple-500/20 hover:shadow-purple-500/40'
																}`}
									>
										{loading ? (
											<span className="flex items-center gap-2 opacity-80">
												<span className="w-2 h-2 bg-white rounded-full animate-bounce" />
												<span className="w-2 h-2 bg-white rounded-full animate-bounce delay-75" />
												<span className="w-2 h-2 bg-white rounded-full animate-bounce delay-150" />
											</span>
										) : (
											<>
												<span>Generate</span>
											</>
										)}
									</motion.button>
								</form>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};
