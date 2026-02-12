import {
  Bell,
  Bot,
  Database,
  Download,
  FileText,
  Filter,
  Globe,
  Shuffle,
  Upload,
} from 'lucide-react';

export const nodeConfigs = {
  customInput: {
    title: 'Input',
    subtitle: 'Data Input',
    icon: Download,
    handles: {
      outputs: [{ id: 'value', label: 'Output' }],
    },
    fields: [
      {
        name: 'inputName',
        label: 'Name:',
        type: 'text',
        placeholder: 'input_name',
      },
      {
        name: 'inputType',
        label: 'Type:',
        type: 'select',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'File' },
        ],
      },
    ],
    style: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#fff',
    },
  },

  customOutput: {
    title: 'Output',
    subtitle: 'Data Output',
    icon: Upload,
    handles: {
      inputs: [{ id: 'value', label: 'Input' }],
    },
    fields: [
      {
        name: 'outputName',
        label: 'Name:',
        type: 'text',
        placeholder: 'output_name',
        defaultValue: 'output_1',
      },
      {
        name: 'outputType',
        label: 'Type:',
        type: 'select',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'Image', label: 'Image' },
        ],
      },
      {
        name: 'preview',
        label: '📋 Preview:',
        type: 'textarea',
        defaultValue: '',
        rows: 2,
        readOnly: true,
      },
    ],
    style: {
      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      color: '#fff',
      height: 200,
    },
  },

  llm: {
    title: 'LLM',
    subtitle: 'Language Model',
    icon: Bot,
    handles: {
      inputs: [{ id: 'prompt', label: 'Prompt' }],
      outputs: [{ id: 'response', label: 'Response' }],
    },
    fields: [
      {
        name: 'modelName',
        label: 'Model:',
        type: 'select',
        defaultValue: 'gemini-1.5-flash',
        options: [
          { value: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash' },
          { value: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro' },
        ],
      },
      {
        name: 'response', // This displays the AI output
        label: 'Response:',
        type: 'textarea',
        readOnly: true,
        rows: 4,
      },
    ],
    style: {
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      color: '#fff',
      height: 250, // Increased height for the textarea
    },
  },
  text: {
    title: 'Text',
    subtitle: 'Text Content',
    icon: FileText,
    handles: {
      outputs: [{ id: 'output', label: 'Output' }],
    },
    fields: [
      {
        name: 'text',
        label: '',
        type: 'textarea',
        placeholder: 'Enter text...',
        defaultValue: '{{input}}',
        rows: 4,
      },
    ],
    style: {
      background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      color: '#333',
    },
  },

  transform: {
    title: 'Transform',
    subtitle: 'Data Transformation',
    icon: Shuffle,
    handles: {
      inputs: [{ id: 'input', label: 'Input' }],
      outputs: [{ id: 'output', label: 'Output' }],
    },
    fields: [
      {
        name: 'operation',
        label: 'Operation:',
        type: 'select',
        defaultValue: 'uppercase',
        options: [
          { value: 'uppercase', label: 'Uppercase' },
          { value: 'lowercase', label: 'Lowercase' },
          { value: 'reverse', label: 'Reverse' },
          { value: 'trim', label: 'Trim' },
          { value: 'capitalize', label: 'Capitalize' },
        ],
      },
      // {
      //     name: 'preview',
      //     label: '📤 Output:',
      //     type: 'text',
      //     defaultValue: '',
      //     readOnly: true
      // }
    ],
    style: {
      background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      color: '#333',
      height: 170,
    },
  },

  filter: {
    title: 'Filter',
    subtitle: 'Conditional Logic',
    icon: Filter,
    handles: {
      inputs: [{ id: 'input', label: 'Input' }],
      outputs: [
        { id: 'pass', label: 'Pass' },
        { id: 'fail', label: 'Fail' },
      ],
    },
    fields: [
      {
        name: 'condition',
        label: 'Condition:',
        type: 'text',
        placeholder: 'e.g., length > 10',
        defaultValue: '',
      },
      {
        name: 'operator',
        label: 'Operator:',
        type: 'select',
        defaultValue: 'contains',
        options: [
          { value: 'contains', label: 'Contains' },
          { value: 'equals', label: 'Equals' },
          { value: 'startsWith', label: 'Starts With' },
          { value: 'endsWith', label: 'Ends With' },
        ],
      },
      {
        name: 'preview',
        label: '🔎 Result:',
        type: 'text',
        defaultValue: '',
        readOnly: true,
      },
    ],
    style: {
      background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      color: '#333',
      height: 180,
    },
  },

  api: {
    title: 'API',
    subtitle: 'External API Call',
    icon: Globe,
    handles: {
      inputs: [{ id: 'params', label: 'Parameters' }],
      outputs: [{ id: 'response', label: 'Response' }],
    },
    fields: [
      {
        name: 'url',
        label: 'URL:',
        type: 'text',
        placeholder: 'https://api.example.com',
        defaultValue: '',
      },
      {
        name: 'method',
        label: 'Method:',
        type: 'select',
        defaultValue: 'GET',
        options: [
          { value: 'GET', label: 'GET' },
          { value: 'POST', label: 'POST' },
          { value: 'PUT', label: 'PUT' },
          { value: 'DELETE', label: 'DELETE' },
        ],
      },
    ],
    style: {
      background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      color: '#333',
      height: 130,
    },
  },

  database: {
    title: 'Database',
    subtitle: 'Data Storage',
    icon: Database,
    handles: {
      inputs: [{ id: 'query', label: 'Query' }],
      outputs: [{ id: 'results', label: 'Results' }],
    },
    fields: [
      {
        name: 'operation',
        label: 'Operation:',
        type: 'select',
        defaultValue: 'SELECT',
        options: [
          { value: 'SELECT', label: 'SELECT' },
          { value: 'INSERT', label: 'INSERT' },
          { value: 'UPDATE', label: 'UPDATE' },
          { value: 'DELETE', label: 'DELETE' },
        ],
      },
      {
        name: 'table',
        label: 'Table:',
        type: 'text',
        placeholder: 'table_name',
        defaultValue: '',
      },
    ],
    style: {
      background: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
      color: '#333',
      height: 130,
    },
  },

  notification: {
    title: 'Notification',
    subtitle: 'Send Alert',
    icon: Bell,
    handles: {
      inputs: [{ id: 'message', label: 'Message' }],
    },
    fields: [
      {
        name: 'type',
        label: 'Type:',
        type: 'select',
        defaultValue: 'email',
        options: [
          { value: 'email', label: 'Email' },
          { value: 'sms', label: 'SMS' },
          { value: 'push', label: 'Push Notification' },
        ],
      },
      {
        name: 'recipient',
        label: 'Recipient:',
        type: 'text',
        placeholder: 'user@example.com',
        defaultValue: '',
      },
    ],
    style: {
      background: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
      color: '#333',
      height: 130,
    },
  },
};
