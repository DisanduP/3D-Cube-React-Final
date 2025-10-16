3D Cube React component

Files added:
- `src/components/Cube.jsx` — React component containing markup for the 3D cube and controls.
- `src/styles/cube.css` — CSS converted from the original `style.css`.

Usage:
1. Copy the `src` folder contents into your React project (or place under `src/`).
2. Import and render the component:

```jsx
import Cube from "./components/Cube";

function App() {
  return <Cube />;
}

export default App;
```

Notes:
- This uses plain CSS; no JavaScript is required for rotating the cube — radio inputs + labels control the cube via CSS selectors.
- If you want a Vite + React scaffold or TypeScript conversion, tell me and I will create it.
