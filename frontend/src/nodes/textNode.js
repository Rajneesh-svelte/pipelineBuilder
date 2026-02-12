// textNode.js - Enhanced with dynamic resizing and variable-based handles

import { useState, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 250, height: 120 });
  const updateNodeField = useStore((state) => state.updateNodeField);

  // Extract variables from text using regex
  useEffect(() => {
    // Regex to match {{variableName}} pattern
    const regex = /\{\{(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*)\}\}/g;
    const matches = [];
    let match;

    while ((match = regex.exec(currText)) !== null) {
      const variableName = match[1].trim();
      if (!matches.includes(variableName)) {
        matches.push(variableName);
      }
    }

    setVariables(matches);
  }, [currText]);

  // Calculate dynamic dimensions based on text content
  useEffect(() => {
    const lines = currText.split('\n').length;
    const maxLineLength = Math.max(...currText.split('\n').map(line => line.length));

    // Calculate width (min 250, max 600)
    const calculatedWidth = Math.min(Math.max(250, maxLineLength * 8 + 40), 600);

    // Calculate height (min 120, max 400)
    const calculatedHeight = Math.min(Math.max(120, lines * 24 + 80), 400);

    setDimensions({ width: calculatedWidth, height: calculatedHeight });
  }, [currText]);

  const handleTextChange = (e) => {
    const newValue = e.target.value;
    setCurrText(newValue);
    updateNodeField(id, 'text', newValue);
  };

  return (
    <div
      className="text-node"
      style={{
        width: dimensions.width,
        minHeight: dimensions.height,
        background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        border: '2px solid #f093fb',
        borderRadius: '12px',
        padding: '12px',
        color: '#333',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}
    >
      {/* Dynamic input handles for variables */}
      {variables.map((variable, index) => {
        const topPosition = variables.length > 1
          ? `${((index + 1) * 100) / (variables.length + 1)}%`
          : '50%';

        return (
          <Handle
            key={`var-${variable}`}
            type="target"
            position={Position.Left}
            id={`${id}-${variable}`}
            style={{
              top: topPosition,
              background: '#8b5cf6',
              width: '12px',
              height: '12px',
              border: '2px solid #fff'
            }}
            title={variable}
          />
        );
      })}

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          background: '#10b981',
          width: '12px',
          height: '12px',
          border: '2px solid #fff'
        }}
      />

      <div style={{
        fontWeight: 'bold',
        fontSize: '14px',
        marginBottom: '8px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        <span>📝</span>
        <span>Text</span>
      </div>

      <textarea
        value={currText}
        onChange={handleTextChange}
        style={{
          width: '100%',
          minHeight: dimensions.height - 60,
          border: '1px solid rgba(0,0,0,0.1)',
          borderRadius: '6px',
          padding: '8px',
          fontSize: '13px',
          fontFamily: 'monospace',
          resize: 'none',
          background: 'rgba(255,255,255,0.9)',
          transition: 'all 0.2s ease'
        }}
        placeholder="Enter text... Use {{variableName}} for dynamic inputs"
      />

      {/* Variable indicators */}
      {variables.length > 0 && (
        <div style={{
          marginTop: '8px',
          fontSize: '11px',
          color: '#666',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '4px'
        }}>
          {variables.map(variable => (
            <span
              key={variable}
              style={{
                background: 'rgba(139, 92, 246, 0.2)',
                padding: '2px 6px',
                borderRadius: '4px',
                border: '1px solid rgba(139, 92, 246, 0.3)'
              }}
            >
              {variable}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};