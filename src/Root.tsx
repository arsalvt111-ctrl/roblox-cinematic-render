import React from 'react';
import {
  Composition,
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from 'remotion';

const Main = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#101827',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        fontSize: 55,
        fontWeight: 'bold',
        opacity,
      }}
    >
      CINEMATIC WORLD
    </AbsoluteFill>
  );
};

export const Root = () => (
  <Composition
    id="Main"
    component={Main}
    durationInFrames={300}
    fps={30}
    width={1080}
    height={1920}
  />
);
