import React from "react";

const WorldEnginePanel: React.FC = () => {
  return (
    <section id="worldengine-panel" className="worldengine-panel">
      <div className="worldengine-panel__header">
        <strong>WorldEngine</strong>
      </div>
      <div className="worldengine-panel__body">
        <p>WorldEngine is loaded.</p>
        <p>Parser, graph loading, and navigation UI are the next implementation steps.</p>
      </div>
    </section>
  );
};

export default WorldEnginePanel;
