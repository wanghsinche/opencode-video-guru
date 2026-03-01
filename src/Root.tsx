import { Composition } from 'remotion';
import React from 'react';
import { Main } from './Main';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="Main"
				component={Main}
				durationInFrames={890} // Total: 150+180+200+180+180
				fps={30}
				width={1920}
				height={1080}
			/>
		</>
	);
};
