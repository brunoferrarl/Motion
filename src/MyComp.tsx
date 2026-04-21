import {
	AbsoluteFill,
	interpolate,
	random,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {
	linearTiming,
	springTiming,
	TransitionSeries,
} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {wipe} from '@remotion/transitions/wipe';

type MyCompProps = {
	title: string;
	subtitle: string;
};

export const MyComp: React.FC<MyCompProps> = ({title, subtitle}) => {
	return (
		<TransitionSeries>
			<TransitionSeries.Sequence durationInFrames={100}>
				<TitleScene title={title} subtitle={subtitle} />
			</TransitionSeries.Sequence>
			<TransitionSeries.Transition
				timing={springTiming({config: {damping: 200}, durationInFrames: 20})}
				presentation={fade()}
			/>
			<TransitionSeries.Sequence durationInFrames={100}>
				<OrbitScene />
			</TransitionSeries.Sequence>
			<TransitionSeries.Transition
				timing={linearTiming({durationInFrames: 20})}
				presentation={wipe()}
			/>
			<TransitionSeries.Sequence durationInFrames={80}>
				<OutroScene />
			</TransitionSeries.Sequence>
		</TransitionSeries>
	);
};

const TitleScene: React.FC<{title: string; subtitle: string}> = ({
	title,
	subtitle,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const titleProgress = spring({
		fps,
		frame,
		config: {damping: 200},
	});

	const subtitleProgress = spring({
		fps,
		frame: frame - 15,
		config: {damping: 200},
	});

	const titleY = interpolate(titleProgress, [0, 1], [60, 0]);
	const titleOpacity = interpolate(titleProgress, [0, 1], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const subtitleOpacity = interpolate(subtitleProgress, [0, 1], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				background:
					'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #312e81 100%)',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: 'system-ui, -apple-system, sans-serif',
				color: 'white',
			}}
		>
			<div
				style={{
					transform: `translateY(${titleY}px)`,
					opacity: titleOpacity,
					fontSize: 140,
					fontWeight: 800,
					letterSpacing: -4,
					textAlign: 'center',
				}}
			>
				{title}
			</div>
			<div
				style={{
					opacity: subtitleOpacity,
					fontSize: 48,
					fontWeight: 400,
					marginTop: 24,
					color: '#94a3b8',
				}}
			>
				{subtitle}
			</div>
		</AbsoluteFill>
	);
};

const OrbitScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();

	const centerX = width / 2;
	const centerY = height / 2;

	const dots = new Array(8).fill(0).map((_, i) => i);

	return (
		<AbsoluteFill
			style={{
				background:
					'linear-gradient(135deg, #312e81 0%, #1e1b4b 50%, #0f172a 100%)',
			}}
		>
			<AbsoluteFill
				style={{
					alignItems: 'center',
					justifyContent: 'center',
				}}
			>
				<div
					style={{
						fontFamily: 'system-ui, -apple-system, sans-serif',
						fontSize: 72,
						fontWeight: 700,
						color: 'white',
					}}
				>
					in motion
				</div>
			</AbsoluteFill>
			{dots.map((i) => {
				const seedA = random(`orbit-a-${i}`);
				const seedB = random(`orbit-b-${i}`);
				const radius = 260 + seedA * 180;
				const speed = 0.02 + seedB * 0.02;
				const offset = seedA * Math.PI * 2;
				const angle = frame * speed + offset;
				const x = centerX + Math.cos(angle) * radius;
				const y = centerY + Math.sin(angle) * radius;
				const size = 20 + seedB * 40;
				const hue = Math.floor(seedA * 360);

				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x - size / 2,
							top: y - size / 2,
							width: size,
							height: size,
							borderRadius: '50%',
							background: `hsl(${hue}, 90%, 65%)`,
							boxShadow: `0 0 ${size}px hsl(${hue}, 90%, 65%)`,
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};

const OutroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const scale = spring({
		fps,
		frame,
		config: {damping: 12, stiffness: 120},
	});

	const textOpacity = interpolate(frame, [10, 30], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				background:
					'linear-gradient(135deg, #0f172a 0%, #0b1120 50%, #020617 100%)',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: 'system-ui, -apple-system, sans-serif',
				color: 'white',
			}}
		>
			<div
				style={{
					width: 240,
					height: 240,
					borderRadius: 48,
					background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
					transform: `scale(${scale})`,
					boxShadow: '0 30px 80px rgba(139, 92, 246, 0.4)',
				}}
			/>
			<div
				style={{
					opacity: textOpacity,
					marginTop: 48,
					fontSize: 56,
					fontWeight: 600,
					letterSpacing: -2,
				}}
			>
				Made with Remotion
			</div>
		</AbsoluteFill>
	);
};
