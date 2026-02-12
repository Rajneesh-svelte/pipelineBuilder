import { useState, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
export const BaseNode = ({ id, data, config }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [fieldValues, setFieldValues] = useState({});
  const isDarkTheme = config.style?.color === '#fff';
  const textColor = isDarkTheme ? 'text-white' : 'text-slate-800';
  const labelColor = isDarkTheme ? 'text-white/70' : 'text-slate-600';
  const subTitleColor = isDarkTheme ? 'text-white/50' : 'text-slate-400';

  useEffect(() => {
    const initialValues = {};
    config.fields?.forEach((field) => {
      initialValues[field.name] = data?.[field.name] || field.defaultValue || '';
    });
    setFieldValues(initialValues);
  }, [data, config.fields]);

  const handleFieldChange = (fieldName, value) => {
    setFieldValues((prev) => ({ ...prev, [fieldName]: value }));
    updateNodeField(id, fieldName, value);
  };

  const renderField = (field) => {
    const value = fieldValues[field.name] || '';
    const baseInputClass = `w-full px-3 py-2 text-sm rounded-lg border outline-none transition-all duration-200 backdrop-blur-md`;
    const themeClass = isDarkTheme
      ? 'bg-black/20 border-white/10 text-white placeholder:text-white/30 focus:bg-black/30'
      : 'bg-white/40 border-black/5 text-slate-800 placeholder:text-slate-400 focus:bg-white/60';

    switch (field.type) {
      case 'text':
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            className={`${baseInputClass} ${themeClass}`}
            readOnly={field.readOnly}
          />
        );

      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            className={`${baseInputClass} ${themeClass} appearance-none cursor-pointer`}
          >
            {field.options?.map((opt) => (
              <option key={opt.value} value={opt.value} className="text-slate-800">
                {opt.label}
              </option>
            ))}
          </select>
        );

      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            className={`${baseInputClass} ${themeClass} resize-none min-h-[60px]`}
            rows={field.rows || 3}
            readOnly={field.readOnly}
          />
        );

      default:
        return null;
    }
  };

  const renderHandles = () => {
    return (
      <>
        {config.handles?.inputs?.map((input, index) => (
          <Handle
            key={`input-${input.id}`}
            type="target"
            position={Position.Left}
            id={`${id}-${input.id}`}
            className="w-3 h-3 !bg-slate-400 border-2 border-white hover:!bg-indigo-500 transition-colors"
            style={{
              top:
                config.handles.inputs.length > 1
                  ? `${((index + 1) * 100) / (config.handles.inputs.length + 1)}%`
                  : '50%',
            }}
          />
        ))}
        {config.handles?.outputs?.map((output, index) => (
          <Handle
            key={`output-${output.id}`}
            type="source"
            position={Position.Right}
            id={`${id}-${output.id}`}
            className="w-3 h-3 !bg-slate-400 border-2 border-white hover:!bg-indigo-500 transition-colors"
            style={{
              top:
                config.handles.outputs.length > 1
                  ? `${((index + 1) * 100) / (config.handles.outputs.length + 1)}%`
                  : '50%',
            }}
          />
        ))}
      </>
    );
  };

  return (
    <div
      className={`relative flex flex-col group min-w-[220px] max-w-[350px] rounded-2xl shadow-xl border border-white/20 transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]`}
      style={{ background: config.style?.background || '#fff' }}
    >
      {renderHandles()}
      <div className="flex items-center gap-3 p-4 border-b border-black/5 rounded-t-2xl bg-white/10 backdrop-blur-sm">
        {config.icon && (
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-lg shadow-sm ${
              isDarkTheme ? 'bg-white/20 text-white' : 'bg-black/10 text-slate-700'
            }`}
          >
            <config.icon size={18} strokeWidth={2.5} />
          </div>
        )}
        <div className="flex flex-col overflow-hidden">
          <span className={`text-sm font-bold truncate ${textColor}`}>{config.title}</span>
          {config.subtitle && (
            <span
              className={`text-[10px] font-bold uppercase tracking-widest truncate ${subTitleColor}`}
            >
              {config.subtitle}
            </span>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col gap-4 p-4">
        {config.fields?.map((field) => (
          <div key={field.name} className="flex flex-col gap-1.5">
            {field.label && (
              <label
                className={`text-[11px] font-black uppercase tracking-wider px-1 ${labelColor}`}
              >
                {field.label}
              </label>
            )}
            {renderField(field)}
          </div>
        ))}
      </div>
    </div>
  );
};
