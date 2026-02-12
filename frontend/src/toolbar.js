// toolbar.js
import { DraggableNode } from './draggableNode';
import {
  Download,
  Bot,
  Upload,
  FileText,
  Shuffle,
  Filter,
  Globe,
  Database,
  Bell,
  Zap,
} from 'lucide-react';
import './styles/toolbar.css';

export const PipelineToolbar = () => {
  const nodeTypes = [
    {
      type: 'customInput',
      label: 'Input',
      icon: Download,
      color: 'indigo-purple',
      description: 'Data input node',
    },
    {
      type: 'llm',
      label: 'LLM',
      icon: Bot,
      color: 'cyan-blue',
      description: 'AI language model',
    },
    {
      type: 'customOutput',
      label: 'Output',
      icon: Upload,
      color: 'pink-rose',
      description: 'Data output node',
    },
    {
      type: 'text',
      label: 'Text',
      icon: FileText,
      color: 'amber-orange',
      description: 'Text processing',
    },
    {
      type: 'transform',
      label: 'Transform',
      icon: Shuffle,
      color: 'teal-emerald',
      description: 'Data transformation',
    },
    {
      type: 'filter',
      label: 'Filter',
      icon: Filter,
      color: 'orange-red',
      description: 'Data filtering',
    },
    {
      type: 'api',
      label: 'API',
      icon: Globe,
      color: 'rose-pink',
      description: 'API integration',
    },
    {
      type: 'database',
      label: 'Database',
      icon: Database,
      color: 'blue-cyan',
      description: 'Database operations',
    },
    {
      type: 'notification',
      label: 'Notification',
      icon: Bell,
      color: 'purple-indigo',
      description: 'Send notifications',
    },
  ];

  return (
    <div className="pipeline-toolbar-container">
      <div className="pipeline-toolbar-wrapper">
        <div className="pipeline-toolbar-card">
          {/* Header Bar */}
          <div className="toolbar-header">
            <div className="toolbar-header-left">
              <div className="toolbar-branding">
                <div className="toolbar-icon-wrapper">
                  <Zap className="toolbar-icon" />
                </div>
                <div className="toolbar-title-group">
                  <h2 className="toolbar-title">Pipeline Builder</h2>
                  <p className="toolbar-subtitle">Drag nodes to canvas</p>
                </div>
              </div>

              {/* <div className="toolbar-divider" /> */}
            </div>

            {/* Status Indicator */}
          </div>

          {/* Nodes Grid */}
          <div className="toolbar-content">
            <div className="nodes-grid">
              {nodeTypes.map((node) => (
                <DraggableNode
                  key={node.type}
                  type={node.type}
                  label={node.label}
                  icon={node.icon}
                  color={node.color}
                  description={node.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
