import { Points, PointMaterial } from "@react-three/drei";
import { useMemo } from "react";

export default function Particles() {

  const particles = useMemo(() => {
    const positions = new Float32Array(500 * 3);

    for (let i = 0; i < 500; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }

    return positions;
  }, []);

  return (
    <Points positions={particles}>
      <PointMaterial size={0.02} color="white" />
    </Points>
  );
}