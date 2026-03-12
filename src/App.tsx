import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import './App.css';
import { Mesh } from 'three';
import { OrbitControls } from '@react-three/drei';

function Box() {
  const ref = useRef<Mesh>(null);

  useFrame(() => {
    if (ref.current) {
    ref.current.rotation.x += 0.01;
    ref.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={ref}>
      <boxGeometry />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  );
}
  
function App() {

  return (
      <>
        <Canvas camera={{ position: [0,0,5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[2,2,5]} />
          <OrbitControls />
          <Box />
        </Canvas>
      </>
  )
}

export default App
