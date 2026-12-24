import { Composition } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { World } from "./scene/World";

const CinematicWorld = () => {
  return (
    <ThreeCanvas
      width={1080}
      height={1920}
      camera={{
        fov: 55,
        position: [0, 8, 22],
      }}
      shadows
      gl={{ antialias: true, alpha: false }}
    >
      <color attach="background" args={["#b9d1df"]} />

      <ambientLight intensity={0.65} />

      <hemisphereLight
        args={["#dceeff", "#536b45", 0.5]}
      />

      <directionalLight
        position={[-15, 25, 10]}
        intensity={2.2}
        castShadow
      />

      <World />
    </ThreeCanvas>
  );
};

export const Root = () => {
  return (
    <Composition
      id="Main"
      component={CinematicWorld}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
