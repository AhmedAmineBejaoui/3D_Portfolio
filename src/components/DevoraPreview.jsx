import { Component, lazy, Suspense, useEffect, useState } from "react";

const DevoraGraph = lazy(() => import("./canvas/DevoraGraph"));

const faces = ["front", "back", "left", "right", "top", "bottom"];

function GraphFallback({ angle }) {
  return (
    <div className="graph-fallback" aria-hidden="true">
      <div className="graph-cube" style={{ transform: `rotateX(-24deg) rotateY(${angle + Math.PI / 5}rad)` }}>
        {faces.map((face) => <span key={face} className={`graph-face graph-face-${face}`} />)}
      </div>
    </div>
  );
}

class GraphBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFailure();
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function DevoraPreview({ german }) {
  const [enabled, setEnabled] = useState(false);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");
    if (context) {
      context.getExtension("WEBGL_lose_context")?.loseContext();
      setEnabled(true);
    }
  }, []);

  return (
    <div className="graph-preview">
      <p className="graph-label">{german ? "GraphRAG · schematische Ansicht" : "GraphRAG · illustrative view"}</p>
      <div className="graph-stage" aria-hidden="true">
        {enabled ? (
          <GraphBoundary onFailure={() => setEnabled(false)} fallback={<GraphFallback angle={angle} />}>
            <Suspense fallback={<GraphFallback angle={angle} />}>
              <DevoraGraph angle={angle} />
            </Suspense>
          </GraphBoundary>
        ) : <GraphFallback angle={angle} />}
      </div>
      <div className="graph-controls">
        <button type="button" aria-label={german ? "3D-Modell nach links drehen" : "Rotate 3D model left"} onClick={() => setAngle((value) => value - Math.PI / 5)}>↶</button>
        <span>{german ? "3D-Modell drehen" : "Rotate 3D model"}</span>
        <button type="button" aria-label={german ? "3D-Modell nach rechts drehen" : "Rotate 3D model right"} onClick={() => setAngle((value) => value + Math.PI / 5)}>↷</button>
      </div>
    </div>
  );
}
