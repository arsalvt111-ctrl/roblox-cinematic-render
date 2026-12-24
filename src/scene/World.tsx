export const World: React.FC = () => {
  const trees = [
    [-12, -5], [-9, -12], [-15, -18],
    [12, -7], [15, -15], [9, -22],
    [-18, -28], [18, -30], [-8, -35],
    [10, -40], [-20, -42], [20, -45],
  ];

  return (
    <>
      <color attach="background" args={["#b9d1df"]} />
      <fog attach="fog" args={["#b9d1df", 25, 85]} />

      {/* Main landscape */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, -20]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#536b45" roughness={1} />
      </mesh>

      {/* Rolling hills */}
      <mesh position={[-22, 1, -42]} scale={[22, 10, 15]}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshStandardMaterial color="#657e59" roughness={1} />
      </mesh>
      <mesh position={[24, 2, -48]} scale={[25, 12, 18]}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshStandardMaterial color="#718c65" roughness={1} />
      </mesh>
      <mesh position={[0, 0, -65]} scale={[35, 15, 16]}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshStandardMaterial color="#849a7b" roughness={1} />
      </mesh>

      {/* Winding dirt road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -20]}>
        <planeGeometry args={[5, 100]} />
        <meshStandardMaterial color="#88765b" roughness={1} />
      </mesh>

      {/* Trees */}
      {trees.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 1.3, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.35, 2.6, 12]} />
            <meshStandardMaterial color="#59412e" roughness={1} />
          </mesh>
          <mesh position={[0, 3, 0]} castShadow>
            <coneGeometry args={[1.5, 3.2, 10]} />
            <meshStandardMaterial color="#294d35" roughness={0.9} />
          </mesh>
          <mesh position={[0, 4.1, 0]} castShadow>
            <coneGeometry args={[1.05, 2.5, 10]} />
            <meshStandardMaterial color="#376344" roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Small village house */}
      <group position={[6, 0, -13]}>
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[5, 3, 4]} />
          <meshStandardMaterial color="#c5a17b" roughness={0.9} />
        </mesh>

        <mesh position={[0, 3.5, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[3.6, 2.2, 4]} />
          <meshStandardMaterial color="#63463b" roughness={0.9} />
        </mesh>

        <mesh position={[0, 0.85, 2.02]}>
          <boxGeometry args={[0.9, 1.7, 0.12]} />
          <meshStandardMaterial color="#493326" roughness={0.8} />
        </mesh>

        {[-1.5, 1.5].map((x) => (
          <mesh key={x} position={[x, 1.9, 2.06]}>
            <boxGeometry args={[0.9, 0.8, 0.12]} />
            <meshStandardMaterial color="#8ec2d1" metalness={0.15} roughness={0.25} />
          </mesh>
        ))}
      </group>

      {/* Foreground rocks */}
      {[
        [-5, 0.4, -3],
        [8, 0.35, -5],
        [-10, 0.3, -15],
        [14, 0.4, -25],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} scale={[1.4, 0.8, 1]}>
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#777b70" roughness={1} />
        </mesh>
      ))}
    </>
  );
};
