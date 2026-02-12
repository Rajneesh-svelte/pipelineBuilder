// draggableNode.js
import React from 'react';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import './styles/toolbar.css';

export const DraggableNode = ({ type, label, icon: Icon, color, description }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <>
      <div
        className={`draggable-node node-${color}`}
        data-type={type}
        data-tooltip-id={`tooltip-${type}`}
        data-tooltip-content={description}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        draggable
      >
        <div className="node-background"></div>

        <div className="node-content">
          <div className={`node-icon-container node-icon-${color}`}>
            {Icon && <Icon className="node-icon" />}
          </div>

          <div className="node-label-container">
            <p className="node-label">{label}</p>
          </div>
        </div>

        <div className="node-drag-indicator">
          <svg className="drag-dots" fill="currentColor" viewBox="0 0 16 16">
            <circle cx="3" cy="3" r="1.5" />
            <circle cx="8" cy="3" r="1.5" />
            <circle cx="13" cy="3" r="1.5" />
            <circle cx="3" cy="8" r="1.5" />
            <circle cx="8" cy="8" r="1.5" />
            <circle cx="13" cy="8" r="1.5" />
            <circle cx="3" cy="13" r="1.5" />
            <circle cx="8" cy="13" r="1.5" />
            <circle cx="13" cy="13" r="1.5" />
          </svg>
        </div>
      </div>

      {/* Tooltip */}
      <Tooltip
        id={`tooltip-${type}`}
        place="bottom"
        className="modern-tooltip"
        offset={12}
        positionStrategy="fixed"
      />
    </>
  );
};
