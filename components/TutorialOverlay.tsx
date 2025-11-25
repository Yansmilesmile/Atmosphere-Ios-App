import React from 'react';
import { motion } from 'framer-motion';
import { MousePointerClick, X, Hand } from 'lucide-react';

interface TutorialOverlayProps {
	onComplete: () => void;
}

export const TutorialOverlay: React.FC<TutorialOverlayProps> = ({ onComplete }) => {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-6"
			onClick={onComplete}
		>
			<motion.div
				initial={{ opacity: 0, scale: 0.9, y: 20 }}
				animate={{ opacity: 1, scale: 1, y: 0 }}
				transition={{ type: 'spring', stiffness: 400, damping: 30 }}
				className="max-w-xs w-full bg-neutral-900/60 backdrop-blur-[60px] border border-white/20 rounded-[44px] p-8 shadow-[0_30px_60px_rgba(0,0,0,0.5)] ring-1 ring-white/10 text-center relative overflow-hidden"
				onClick={(e) => e.stopPropagation()}
			>
				{/* Ambient Glow */}
				<div className="absolute -top-20 -left-20 w-40 h-40 bg-blue-500/30 rounded-full blur-[50px] pointer-events-none" />
				<div className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-500/30 rounded-full blur-[50px] pointer-events-none" />

				<div className="relative z-10 flex flex-col items-center">
					<div className="w-20 h-20 bg-gradient-to-br from-white/10 to-transparent border border-white/10 rounded-[24px] flex items-center justify-center mb-6 shadow-lg">
						<Hand className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] animate-pulse" size={50} strokeWidth={2} />
					</div>

					<h2 className="text-2xl font-bold text-white mb-3 tracking-tight">沉浸模式</h2>
					<p className="text-white/70 mb-8 leading-relaxed text-sm font-medium">在屏幕上任意位置双击可隐藏界面，尽情享受光线。</p>

					<motion.button
						whileTap={{ scale: 0.95 }}
						onClick={onComplete}
						className="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/10 text-white font-semibold rounded-[24px] backdrop-blur-md transition-all duration-200 group"
					>
						确认已了解
					</motion.button>
				</div>
			</motion.div>
		</motion.div>
	);
};
