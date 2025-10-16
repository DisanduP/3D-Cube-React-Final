import React, { useEffect, useRef } from 'react';
import mountCube from './cube';
// import Cube from './components/Cube'; // React version (optional)

export default function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) mountCube(containerRef.current);
  }, []);

  return (
    <div>
      <div ref={containerRef}></div>
    </div>
  );
}
