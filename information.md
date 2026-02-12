# Frontend Technical Documentation

## Project Overview

This is a **React-based Pipeline Builder Application** that allows users to create visual workflows by dragging and dropping nodes and connecting them together. The application uses **ReactFlow** library to provide an interactive, node-based interface for building data processing pipelines.

---

## Technology Stack

### Core Dependencies
- **React** (v18.2.0) - JavaScript library for building user interfaces
- **ReactFlow** (v11.8.3) - Library for building node-based editors and interactive diagrams
- **Zustand** - Lightweight state management library
- **React Scripts** (v5.0.1) - Create React App build tooling

### Development Tools
- **@testing-library/react** - Testing utilities for React components
- **@testing-library/jest-dom** - Custom Jest matchers for DOM elements
- **@testing-library/user-event** - User interaction simulation for testing

---

## Application Architecture

### File Structure

```
frontend/
├── public/
│   ├── index.html          # Main HTML template
│   ├── favicon.ico         # Application icon
│   └── manifest.json       # PWA manifest
├── src/
│   ├── nodes/              # Custom node components
│   │   ├── inputNode.js    # Input node with name and type fields
│   │   ├── llmNode.js      # LLM (Language Model) node
│   │   ├── outputNode.js   # Output node with name and type fields
│   │   └── textNode.js     # Text node with editable text field
│   ├── App.js              # Main application component
│   ├── ui.js               # ReactFlow canvas and drag-drop logic
│   ├── store.js            # Zustand state management
│   ├── toolbar.js          # Draggable node toolbar
│   ├── draggableNode.js    # Reusable draggable node component
│   ├── submit.js           # Submit button component
│   ├── index.js            # Application entry point
│   └── index.css           # Global styles
├── package.json            # Project dependencies and scripts
└── README.md              # Standard Create React App documentation
```

---

## Component Breakdown

### 1. **App.js** - Main Application Component
**Purpose**: Root component that orchestrates the entire application layout.

**Structure**:
- Renders three main sections vertically:
  1. `PipelineToolbar` - Top toolbar with draggable nodes
  2. `PipelineUI` - Main canvas area for building pipelines
  3. `SubmitButton` - Bottom submit button

**Code Flow**:
```javascript
App
├── PipelineToolbar (draggable node palette)
├── PipelineUI (ReactFlow canvas)
└── SubmitButton (submission control)
```

---

### 2. **toolbar.js** - Pipeline Toolbar Component
**Purpose**: Displays a palette of draggable node types that users can add to the canvas.

**Features**:
- Renders 4 different node types as draggable items:
  - **Input** - For data inputs
  - **LLM** - For language model processing
  - **Output** - For data outputs
  - **Text** - For text/template content

**Styling**:
- Horizontal flex layout with 10px gap
- 20px top margin and 10px padding

---

### 3. **draggableNode.js** - Reusable Draggable Node
**Purpose**: Generic component for creating draggable node items in the toolbar.

**Props**:
- `type` - Node type identifier (e.g., 'customInput', 'llm')
- `label` - Display text for the node

**Functionality**:
- **onDragStart**: Sets drag data with node type information
- **onDragEnd**: Resets cursor style
- Uses HTML5 drag-and-drop API
- Transfers node type via `dataTransfer` object

**Styling**:
- Dark background (#1C2536)
- White text
- 80px min-width, 60px height
- Rounded corners (8px border-radius)
- Centered content with flexbox

---

### 4. **ui.js** - Pipeline UI Component (Main Canvas)
**Purpose**: The core interactive canvas where users build their pipelines by dropping nodes and connecting them.

**Key Features**:

#### State Management
- Uses Zustand store via `useStore` hook
- Manages nodes, edges, and their changes
- Shallow comparison for performance optimization

#### Drag-and-Drop Logic
- **onDrop**: Handles node drops from toolbar
  - Calculates drop position relative to canvas
  - Generates unique node ID
  - Creates new node with initial data
  - Adds node to store

- **onDragOver**: Enables drop zone (sets dropEffect to 'move')

#### ReactFlow Configuration
- **Grid Size**: 20px snap grid
- **Connection Type**: Smooth step lines
- **Node Types**: Maps to custom node components
- **Features Enabled**:
  - Background grid
  - Controls (zoom, pan, fit view)
  - MiniMap (overview of entire canvas)

#### Canvas Dimensions
- Width: 100vw (full viewport width)
- Height: 70vh (70% of viewport height)

---

### 5. **store.js** - State Management (Zustand)
**Purpose**: Centralized state management for nodes, edges, and pipeline operations.

**State Structure**:
```javascript
{
  nodes: [],        // Array of node objects
  edges: [],        // Array of edge/connection objects
  nodeIDs: {}       // Counter for generating unique node IDs
}
```

**Key Functions**:

#### `getNodeID(type)`
- Generates unique IDs for new nodes
- Format: `{type}-{incrementing_number}`
- Example: `customInput-1`, `llm-2`, `text-3`

#### `addNode(node)`
- Adds a new node to the nodes array
- Triggered when user drops a node on canvas

#### `onNodesChange(changes)`
- Handles node updates (position, selection, deletion)
- Uses ReactFlow's `applyNodeChanges` utility

#### `onEdgesChange(changes)`
- Handles edge updates (selection, deletion)
- Uses ReactFlow's `applyEdgeChanges` utility

#### `onConnect(connection)`
- Creates new edges when user connects nodes
- Edge styling:
  - Type: smooth step
  - Animated: true
  - Arrow marker at end (20px × 20px)

#### `updateNodeField(nodeId, fieldName, fieldValue)`
- Updates specific fields in node data
- Used by nodes to persist their internal state

---

### 6. **submit.js** - Submit Button Component
**Purpose**: Provides a submit button for the pipeline (currently non-functional placeholder).

**Features**:
- Centered layout using flexbox
- Basic HTML submit button
- No click handler implemented yet

---

## Custom Node Types

### 1. **inputNode.js** - Input Node
**Purpose**: Represents data input points in the pipeline.

**Features**:
- **Name Field**: Editable text input (default: `input_1`, `input_2`, etc.)
- **Type Selector**: Dropdown with options:
  - Text
  - File
- **Handle**: One source handle on the right side for outgoing connections
- **Handle ID**: `{nodeId}-value`

**State**:
- `currName` - Current input name
- `inputType` - Selected input type (Text/File)

**Dimensions**: 200px × 80px with black border

---

### 2. **llmNode.js** - LLM (Language Model) Node
**Purpose**: Represents a language model processing step in the pipeline.

**Features**:
- **Two Input Handles** (left side):
  - `{nodeId}-system` - For system prompts (top 1/3)
  - `{nodeId}-prompt` - For user prompts (top 2/3)
- **One Output Handle** (right side):
  - `{nodeId}-response` - For LLM responses
- **Static Content**: Displays "LLM" title and "This is a LLM." description
- **No Editable Fields**: This node has no user-configurable options

**Dimensions**: 200px × 80px with black border

---

### 3. **outputNode.js** - Output Node
**Purpose**: Represents data output points in the pipeline.

**Features**:
- **Name Field**: Editable text input (default: `output_1`, `output_2`, etc.)
- **Type Selector**: Dropdown with options:
  - Text
  - Image (labeled as "File" in code)
- **Handle**: One target handle on the left side for incoming connections
- **Handle ID**: `{nodeId}-value`

**State**:
- `currName` - Current output name
- `outputType` - Selected output type (Text/Image)

**Dimensions**: 200px × 80px with black border

---

### 4. **textNode.js** - Text Node
**Purpose**: Represents text content or templates in the pipeline.

**Features**:
- **Text Field**: Editable text input (default: `{{input}}`)
- **Handle**: One source handle on the right side
- **Handle ID**: `{nodeId}-output`
- **Use Case**: Likely for text templates with variable placeholders

**State**:
- `currText` - Current text content

**Dimensions**: 200px × 80px with black border

---

## Data Flow & User Interaction

### Workflow Creation Process

1. **User drags a node** from the toolbar (e.g., "Input")
2. **DraggableNode** component captures drag event and stores node type
3. **User drops node** on the canvas
4. **PipelineUI** `onDrop` handler:
   - Calculates drop position
   - Generates unique node ID via store
   - Creates node object with initial data
   - Adds node to Zustand store
5. **ReactFlow re-renders** with new node visible on canvas
6. **User can**:
   - Edit node fields (name, type, text)
   - Drag nodes to reposition them
   - Connect nodes by dragging from handles
   - Delete nodes/edges
7. **Store updates** automatically via ReactFlow callbacks

### Connection Flow

1. **User drags** from a source handle (right side of node)
2. **User drops** on a target handle (left side of another node)
3. **`onConnect` callback** in store creates new edge with:
   - Smooth step animation
   - Arrow marker
   - Connection data (source, target, handle IDs)
4. **Edge appears** as animated line between nodes

---

## State Management Details

### Zustand Store Pattern

The application uses **Zustand** for lightweight, hook-based state management:

**Advantages**:
- No Provider/Context boilerplate
- Direct hook access: `useStore(selector)`
- Shallow comparison prevents unnecessary re-renders
- Simple API for state updates

**Selector Pattern**:
```javascript
const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  // ... other needed state
});
```

This pattern ensures components only re-render when selected state changes.

---

## ReactFlow Integration

### Key ReactFlow Features Used

1. **Custom Node Types**: All four node types are custom React components
2. **Handles**: Connection points for linking nodes
3. **Background Grid**: 20px grid for visual alignment
4. **Controls**: Built-in zoom/pan controls
5. **MiniMap**: Overview navigation for large pipelines
6. **Snap to Grid**: Nodes snap to 20px grid when moved
7. **Smooth Step Edges**: Curved connection lines with right angles

### Handle System

**Handle Types**:
- **Source**: Outgoing connections (right side of nodes)
- **Target**: Incoming connections (left side of nodes)

**Handle Positioning**:
- Uses `Position` enum from ReactFlow
- LLM node has multiple handles at different vertical positions

---

## Current Limitations & Missing Features

### 1. **Submit Button Non-Functional**
- Button exists but has no click handler
- No backend API integration
- No pipeline validation or execution logic

### 2. **No Data Persistence**
- Node state changes (name, type, text) are not saved to store
- Refreshing page loses all work
- No localStorage or backend save functionality

### 3. **No Pipeline Validation**
- No checks for valid connections
- No validation of pipeline structure
- Users can create invalid/incomplete pipelines

### 4. **No Execution Engine**
- Pipeline is purely visual
- No actual data processing
- LLM node doesn't connect to any AI service

### 5. **Limited Node Customization**
- Fixed node sizes (200×80px)
- Basic styling with black borders
- No color coding or icons

### 6. **No Error Handling**
- No try-catch blocks
- No user feedback for errors
- No validation messages

---

## Potential Use Cases

Based on the node types and structure, this application appears designed for:

1. **AI/LLM Pipeline Building**: Creating workflows that process text through language models
2. **Data Transformation Pipelines**: Connecting inputs → processing → outputs
3. **Prompt Engineering**: Designing and testing LLM prompt chains
4. **Workflow Visualization**: Visual representation of data processing steps

---

## Development Commands

### Start Development Server
```bash
npm start
```
- Runs on http://localhost:3000
- Hot reload enabled
- Opens browser automatically

### Run Tests
```bash
npm test
```
- Launches Jest test runner
- Interactive watch mode

### Build for Production
```bash
npm run build
```
- Creates optimized production build
- Output in `build/` directory
- Minified and hashed filenames

### Eject Configuration
```bash
npm run eject
```
- **Warning**: One-way operation
- Exposes all configuration files
- Full control over webpack, Babel, ESLint

---

## Code Quality Observations

### Strengths
✅ Clean component separation  
✅ Proper use of React hooks  
✅ Efficient state management with Zustand  
✅ Good use of ReactFlow library features  
✅ Consistent code style  

### Areas for Improvement
⚠️ Missing PropTypes or TypeScript for type safety  
⚠️ No error boundaries  
⚠️ Node state changes not persisted to store  
⚠️ No unit tests written  
⚠️ Inline styles instead of CSS modules/styled-components  
⚠️ No accessibility attributes (ARIA labels)  
⚠️ Submit button has no functionality  

---

## Summary

This is a **functional but incomplete** pipeline builder application. The core drag-and-drop and node connection functionality works well using ReactFlow. However, it lacks:

- Backend integration
- Data persistence
- Pipeline execution
- Validation logic
- Complete state management (node fields don't update store)

The application provides a solid **foundation for a visual pipeline editor** but would need significant additional development to become a production-ready tool for actual data processing or LLM workflow execution.

---

## Next Steps for Development

If continuing development, consider:

1. **Implement submit functionality** - Send pipeline to backend API
2. **Add state persistence** - Save node field changes to store
3. **Add localStorage** - Persist pipelines between sessions
4. **Implement validation** - Check for valid pipeline structure
5. **Add TypeScript** - Type safety and better IDE support
6. **Create execution engine** - Actually run the pipelines
7. **Improve styling** - Better UI/UX with modern design
8. **Add tests** - Unit and integration tests
9. **Error handling** - User feedback and error recovery
10. **Documentation** - API docs and user guide
