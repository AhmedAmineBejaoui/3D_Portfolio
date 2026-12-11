import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei/core/OrbitControls.js";
import { BufferGeometry, Vector3 } from "three";

const nodes = [
  { position: [0, 0, 0], size: .64, color: "#a6f2d6" },
  { position: [-1.52, .67, .23], size: .27, color: "#85a6ff" },
  { position: [.27, 1.15, -.54], size: .31, color: "#a6f2d6" },
  { position: [1.56, .33, .2], size: .28, color: "#7bbdff" },
  { position: [.76, -.82, .85], size: .23, color: "#a6f2d6" },
  { position: [-.88, -.95, -.67], size: .28, color: "#85a6ff" },
  { position: [-.68, .22, 1.25], size: .19, color: "#b6a7ff" },
  { position: [.98, -.05, -1], size: .19, color: "#b6a7ff" },
];
const edges = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [1, 2], [1, 5], [1, 6], [2, 7], [3, 4], [3, 7], [4, 6], [5, 7]];
const edgeGeometry = new BufferGeometry().setFromPoints(
  edges.flatMap((edge) => edge.map((index) => new Vector3(...nodes[index].position))),
);

export default function DevoraGraph({ angle }) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ position: [2.8, 1.7, 5.8], fov: 36 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={.65} />
      <directionalLight position={[3, 5, 4]} color="#c1ffeb" intensity={3.2} />
      <pointLight position={[-3, -1, -2]} color="#7692ff" intensity={25} />
      <group rotation={[0, angle, 0]}>
        <lineSegments geometry={edgeGeometry}>
          <lineBasicMaterial color="#91c9d4" transparent opacity={.57} />
        </lineSegments>
        {nodes.map(({ position, size, color }) => (
          <mesh position={position} key={position.join(",")}>
            <icosahedronGeometry args={[size, position === nodes[0].position ? 1 : 0]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={.18} roughness={.38} metalness={.32} flatShading />
          </mesh>
        ))}
      </group>
      <OrbitControls enablePan={false} enableZoom={false} enableDamping={false} />
    </Canvas>
  );
}
