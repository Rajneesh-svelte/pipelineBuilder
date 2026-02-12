import os
from dotenv import load_dotenv
from fastapi import FastAPI, Body, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict
import google.generativeai as genai

# Load environment variables
load_dotenv()

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Gemini API with API key from environment
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

class PipelineData(BaseModel):
    nodes: List[Dict]
    edges: List[Dict]

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineData = Body(...)):
    nodes = pipeline.nodes
    edges = pipeline.edges
    is_dag = check_if_dag(nodes, edges)
    
    return {
        'num_nodes': len(nodes),
        'num_edges': len(edges),
        'is_dag': is_dag
    }

@app.post('/pipelines/run')
def run_pipeline(pipeline: PipelineData = Body(...)):
    """
    Main endpoint for pipeline analysis and execution.
    Returns DAG validation info and optionally execution results.
    """
    nodes = pipeline.nodes
    edges = pipeline.edges
    is_dag = check_if_dag(nodes, edges)
    
    return {
        'num_nodes': len(nodes),
        'num_edges': len(edges),
        'is_dag': is_dag,
        'results': {}  # Placeholder for future execution results
    }

@app.post('/pipelines/execute-llm')
async def execute_llm(node_data: Dict = Body(...)):
    try:
        user_prompt = node_data.get('prompt_input', "")
        model_name = node_data.get('fields', {}).get('modelName', 'gemini-1.5-flash')
        
        # Map common model names to Gemini models
        model_mapping = {
            'gpt-3.5-turbo': 'gemini-2.5-flash',
            'gpt-4': 'gemini-2.5-pro',
            'GPT-4': 'gemini-2.5-pro',
            'gemini-1.5-flash': 'gemini-2.5-flash',
            'gemini-1.5-pro': 'gemini-2.5-pro',
            'gemini-2.0-flash': 'gemini-2.0-flash'
        }
        
        gemini_model = model_mapping.get(model_name, 'gemini-2.5-flash')

        if not user_prompt:
            return {"response": "Waiting for input..."}

        # Use Gemini API
        model = genai.GenerativeModel(gemini_model)
        response = model.generate_content(user_prompt)
        
        return {"response": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


        
def check_if_dag(nodes, edges):
    adj = {node['id']: [] for node in nodes}
    in_degree = {node['id']: 0 for node in nodes}
    for edge in edges:
        adj[edge['source']].append(edge['target'])
        in_degree[edge['target']] += 1
    queue = [n for n in in_degree if in_degree[n] == 0]
    count = 0
    while queue:
        u = queue.pop(0)
        count += 1
        for v in adj[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                queue.append(v)
    return count == len(nodes)