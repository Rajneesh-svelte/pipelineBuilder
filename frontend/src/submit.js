// submit.js - Enhanced with loading states, error handling, and modal

import { useState } from 'react';
import { useStore } from './store';
import { ResultModal } from './components/ResultModal';
import './styles/submit.css';

export const SubmitButton = () => {
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);
    const [isLoading, setIsLoading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleSubmit = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const payload = { nodes, edges };

            // Use the 'run' endpoint which should return BOTH DAG info and LLM results
            const response = await fetch('http://localhost:8000/pipelines/run', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();

            // 1. NEW: Update nodes with AI responses
            if (data.results) {
                Object.entries(data.results).forEach(([nodeId, outputValue]) => {
                    useStore.getState().updateNodeField(nodeId, 'response', outputValue);
                });
            }

            // 2. PRESERVED: Set the result for your existing Modal (num_nodes, is_dag, etc.)
            // Ensure your backend 'run' endpoint still returns these fields!
            setResult(data);
            setModalOpen(true);

        } catch (err) {
            console.error('Error:', err);
            setError(err.message || 'Failed to connect to backend.');
            setModalOpen(true);
        } finally {
            setIsLoading(false);
        }
    };

    const closeModal = () => {
        setModalOpen(false);
        setResult(null);
        setError(null);
    };

    return (
        <>
            <div className="submit-container">
                <button
                    className="submit-button"
                    onClick={handleSubmit}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <div className="spinner"></div>
                            <span>Analyzing...</span>
                        </>
                    ) : (
                        <>
                            <span>🚀</span>
                            <span>Submit Pipeline</span>
                        </>
                    )}
                </button>
            </div>

            <ResultModal
                isOpen={modalOpen}
                onClose={closeModal}
                result={result}
                error={error}
            />
        </>
    );
};