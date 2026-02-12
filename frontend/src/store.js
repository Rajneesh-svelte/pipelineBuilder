// store.js - Enhanced with live execution

import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from 'reactflow';

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},

  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },

  addNode: (node) => {
    set({
      nodes: [...get().nodes, node]
    });
  },

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection) => {
    set({
      edges: addEdge({ ...connection, type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' } }, get().edges),
    });
    // Trigger execution when new connection is made
    setTimeout(() => get().executeFlow(), 100);
  },

  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          node.data = { ...node.data, [fieldName]: fieldValue };
        }
        return node;
      }),
    });
    // Trigger execution when field changes
    setTimeout(() => get().executeFlow(), 100);
  },

  executeLLMNode: async (nodeId, incomingText, modelName) => {
    try {
      const response = await fetch('http://localhost:8000/pipelines/execute-llm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt_input: incomingText,
          fields: { modelName }
        })
      });
      const data = await response.json();

      // Update store without triggering another execution loop
      set((state) => ({
        nodes: state.nodes.map((n) =>
          n.id === nodeId ? { ...n, data: { ...n.data, response: data.response, preview: data.response } } : n
        ),
      }));
    } catch (err) {
      console.error("LLM Error:", err);
    }
  },

  // NEW: Execute the pipeline flow
  executeFlow: () => {
    const { nodes, edges, updateNodeField } = get();
    const updatedNodes = [...nodes];

    const getSourceNodes = (nodeId) => {
      return edges
        .filter(edge => edge.target === nodeId)
        .map(edge => nodes.find(n => n.id === edge.source));
    };

    updatedNodes.forEach(node => {
      const sources = getSourceNodes(node.id);
      if (sources.length === 0) return;

      const sourceNode = sources[0];
      const inputValue = sourceNode.data?.output || sourceNode.data?.text || sourceNode.data?.inputName || sourceNode.data?.response || '';

      // --- EXISTING LOGIC (Transform/Filter/Output) ---
      // (Keep your existing switch cases for 'transform', 'filter', and 'customOutput' here)

      // --- NEW LLM LOGIC ---
      if (node.type === 'llm') {
        const modelName = node.data?.modelName || 'gemini-1.5-flash';
        // Only run if input changed to prevent infinite loops
        if (inputValue !== node.data?._lastInput && inputValue.length > 3) {
          node.data._lastInput = inputValue;
          get().executeLLMNode(node.id, inputValue, modelName);
        }
      }
    });

    set({ nodes: updatedNodes });
  },

}));
