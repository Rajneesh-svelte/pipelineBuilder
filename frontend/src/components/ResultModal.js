// ResultModal.js - Beautiful modal to display pipeline analysis results

import '../styles/submit.css';

export const ResultModal = ({ isOpen, onClose, result, error }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            {/* <span>📊</span> */}
            <span className="text-red-500">Checking Pipeline Analysis</span>
          </div>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          {error ? (
            <div className="error-message">
              <strong>Error:</strong> {error}
            </div>
          ) : result ? (
            <>
              <div className="result-item">
                <div className="result-icon">🔵</div>
                <div className="result-content">
                  <div className="result-label">Number of Nodes</div>
                  <div className="result-value">{result.num_nodes}</div>
                </div>
              </div>

              <div className="result-item">
                <div className="result-icon">🔗</div>
                <div className="result-content">
                  <div className="result-label">Number of Edges</div>
                  <div className="result-value">{result.num_edges}</div>
                </div>
              </div>

              <div className="result-item">
                <div className="result-icon">{result.is_dag ? '✅' : '❌'}</div>
                <div className="result-content">
                  <div className="result-label">Graph Type</div>
                  <div className="result-value">
                    <span className={`dag-status ${result.is_dag ? 'is-dag' : 'not-dag'}`}>
                      {result.is_dag ? (
                        <>
                          <span>✓</span>
                          <span>Valid DAG</span>
                        </>
                      ) : (
                        <>
                          <span>✗</span>
                          <span>Contains Cycles</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
};
