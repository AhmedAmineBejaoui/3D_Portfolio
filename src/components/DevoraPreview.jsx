import { Component, lazy, Suspense, useEffect, useState } from "react";

const DevoraGraph = lazy(() => import("./canvas/DevoraGraph"));

function GraphFallback() {
  return <div className="graph-fallback" aria-hidden="true"><span /></div>;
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
    return this.state.failed ? <GraphFallback /> : this.props.children;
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
          <GraphBoundary onFailure={() => setEnabled(false)}>
            <Suspense fallback={<GraphFallback />}>
              <DevoraGraph angle={angle} />
            </Suspense>
          </GraphBoundary>
        ) : <GraphFallback />}
      </div>
      {enabled && <div className="graph-controls">
        <button type="button" aria-label={german ? "3D-Modell nach links drehen" : "Rotate 3D model left"} onClick={() => setAngle((value) => value - Math.PI / 5)}>↶</button>
        <span>{german ? "3D-Modell drehen" : "Rotate 3D model"}</span>
        <button type="button" aria-label={german ? "3D-Modell nach rechts drehen" : "Rotate 3D model right"} onClick={() => setAngle((value) => value + Math.PI / 5)}>↷</button>
      </div>}
    </div>
  );
}
