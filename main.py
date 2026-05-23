import os
import json
import uuid
from typing import List, Optional, Dict, Any
from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai
import pandas as pd
import matplotlib
import matplotlib.pyplot as plt
import seaborn as sns
import io
import base64

matplotlib.use('Agg') # Non-interactive backend

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Persistence ---
DATA_DIR = "data"
os.makedirs(DATA_DIR, exist_ok=True)

def load_json(filename, default):
    path = os.path.join(DATA_DIR, filename)
    if not os.path.exists(path):
        with open(path, 'w') as f:
            json.dump(default, f)
        return default
    with open(path, 'r') as f:
        return json.load(f)

def save_json(filename, data):
    path = os.path.join(DATA_DIR, filename)
    with open(path, 'w') as f:
        json.dump(data, f, indent=2)

# --- Models ---
class User(BaseModel):
    id: str
    username: str
    password: str  # In a real app, this would be hashed

class Dataset(BaseModel):
    id: str
    name: str
    format: str
    size: str
    rowsCount: int
    columnsCount: int
    columns: List[Dict[str, Any]]
    data: List[Dict[str, Any]]
    uploadedAt: str

class ChartConfig(BaseModel):
    id: str
    name: str
    datasetId: str
    type: str
    xAxis: str
    yAxis: str
    colorBy: Optional[str] = None
    aggregate: str
    colorPalette: str
    gridVisible: bool
    legendVisible: bool
    animationEnabled: bool
    fontSize: str
    vizLibrary: Optional[str] = "recharts"
    legendPosition: Optional[str] = "top"
    showLabels: Optional[bool] = False
    yAxisScale: Optional[str] = "linear"
    primaryColor: Optional[str] = None
    chartTitle: Optional[str] = None
    chartBg: Optional[str] = None
    headingFont: Optional[str] = "inter"
    labelSize: Optional[str] = "sm"
    filterColumn: Optional[str] = None
    filterValue: Optional[str] = None

class Widget(BaseModel):
    id: str
    title: str
    type: str
    chartId: Optional[str] = None
    kpiMetric: Optional[str] = None
    kpiLabel: Optional[str] = None
    kpiSubtext: Optional[str] = None
    tableHeaders: Optional[List[str]] = None
    gridPosition: Dict[str, int]

class Dashboard(BaseModel):
    id: str
    name: str
    description: str
    widgets: List[Widget]
    createdAt: str

class Comment(BaseModel):
    id: str
    user: str
    text: str
    timestamp: str

# --- Gemini Setup ---
api_key = os.getenv("GEMINI_API_KEY")
if api_key and api_key != "MY_GEMINI_API_KEY":
    genai.configure(api_key=api_key)
    # Using 'gemini-2.0-flash' which is verified in genai.list_models()
    model = genai.GenerativeModel('gemini-2.0-flash')
else:
    model = None

# --- Endpoints ---

@app.get("/api/health")
async def health():
    return {"status": "ok", "hasKey": model is not None}

@app.post("/api/gemini/suggest")
async def suggest(req: Dict[str, Any]):
    if not model:
        return {"success": False, "error": "GEMINI_API_KEY is not defined."}
    
    columns = req.get("columns", [])
    rowsCount = req.get("rowsCount", 100)
    tableName = req.get("tableName", "Uploaded Dataset")
    sampleData = req.get("sampleData", [])
    userPrompt = req.get("userPrompt")

    cols_str = ", ".join([f"{c['name']} ({c['type']})" for c in columns])
    sample_str = json.dumps(sampleData, indent=2)

    prompt = f"""You are a professional Data Analyst. Suggest 4 visualization chart schemas.
Dataset: "{tableName}"
Rows: {rowsCount}
Columns: {cols_str}
Sample: {sample_str}
"""
    if userPrompt:
        prompt += f"\nUser Goal: {userPrompt}\n"

    prompt += """
Return JSON array of 4 objects: {xAxis, yAxis, type, aggregate, title, desc, badge}.
Types: bar, line, scatter, pie.
Aggregates: sum, mean, count, min, max, none.
Badges: TREND, PROFILE, CORRELATION, COMPOSITION.
"""
    
    try:
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        suggestions = json.loads(response.text)
        return {"success": True, "suggestions": suggestions}
    except Exception as e:
        return {"success": False, "error": str(e)}

# --- CRUD Endpoints (Simplified) ---

@app.get("/api/datasets")
async def get_datasets():
    return load_json("datasets.json", [])

@app.post("/api/datasets")
async def create_dataset(ds: Dataset):
    datasets = load_json("datasets.json", [])
    datasets.append(ds.dict())
    save_json("datasets.json", datasets)
    return ds

@app.get("/api/charts")
async def get_charts():
    return load_json("charts.json", [])

@app.post("/api/charts")
async def save_chart(chart: ChartConfig):
    charts = load_json("charts.json", [])
    # Update if exists, else append
    for i, c in enumerate(charts):
        if c['id'] == chart.id:
            charts[i] = chart.dict()
            save_json("charts.json", charts)
            return chart
    charts.append(chart.dict())
    save_json("charts.json", charts)
    return chart

@app.get("/api/dashboards")
async def get_dashboards():
    return load_json("dashboards.json", [])

@app.post("/api/dashboards")
async def save_dashboard(dash: Dashboard):
    dashboards = load_json("dashboards.json", [])
    for i, d in enumerate(dashboards):
        if d['id'] == dash.id:
            dashboards[i] = dash.dict()
            save_json("dashboards.json", dashboards)
            return dash
    dashboards.append(dash.dict())
    save_json("dashboards.json", dashboards)
    return dash

@app.get("/api/comments")
async def get_comments():
    return load_json("comments.json", [])

@app.post("/api/comments")
async def add_comment(comment: Comment):
    comments = load_json("comments.json", [])
    comments.append(comment.dict())
    save_json("comments.json", comments)
    return comment

@app.post("/api/gemini/chat")
async def chat_suggest(req: Dict[str, Any]):
    if not model:
        return {"success": False, "error": "GEMINI_API_KEY is not defined."}
    
    user_query = req.get("message", "")
    columns = req.get("columns", [])
    
    cols_str = ", ".join([f"{c['name']} ({c['type']})" for c in columns])
    
    prompt = f"""You are a data visualization assistant. Based on the user's request and the dataset columns, suggest a chart configuration.
Request: "{user_query}"
Available Columns: {cols_str}

Return JSON: {{ "xAxis": string, "yAxis": string, "type": string, "aggregate": string, "title": string, "explanation": string }}
Types: bar, line, scatter, pie, heatmap, histogram, box, kpi, table.
Aggregates: sum, mean, count, max, none.
If the request is unclear, provide your best guess.
"""

    try:
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        suggestion = json.loads(response.text)
        return {"success": True, "suggestion": suggestion}
    except Exception as e:
        return {"success": False, "error": str(e)}

# --- Visual Rendering Engine ---

@app.post("/api/viz/render")
async def render_viz(req: Dict[str, Any]):
    library = req.get("library", "matplotlib")
    config = req.get("config", {})
    dataset_id = req.get("datasetId")
    
    # Load dataset
    datasets = load_json("datasets.json", [])
    ds = next((d for d in datasets if d['id'] == dataset_id), None)
    if not ds:
        return {"success": False, "error": "Dataset not found"}
        
    df = pd.DataFrame(ds['data'])
    
    x = config.get("xAxis")
    y = config.get("yAxis")
    agg = config.get("aggregate", "sum")
    chart_type = config.get("type", "bar")
    palette = config.get("colorPalette", "default")
    grid = config.get("gridVisible", True)
    
    # Map palette
    palette_map = {
        "ocean": "Blues",
        "sunset": "Oranges",
        "emerald": "Greens",
        "slate": "Greys"
    }
    sns_palette = palette_map.get(palette, "deep")
    
    plt.figure(figsize=(10, 6))
    if grid:
        sns.set_style("whitegrid")
    
    try:
        if chart_type == "bar":
            if agg != "none":
                plot_df = df.groupby(x)[y].agg(agg).reset_index()
                sns.barplot(data=plot_df, x=x, y=y, palette=sns_palette)
            else:
                sns.barplot(data=df.head(20), x=x, y=y, palette=sns_palette)
        elif chart_type == "line":
             sns.lineplot(data=df.head(100), x=x, y=y, palette=sns_palette)
        elif chart_type == "scatter":
             sns.scatterplot(data=df.head(100), x=x, y=y, palette=sns_palette)
        elif chart_type == "heatmap":
             corr = df.select_dtypes(include=['number']).corr()
             sns.heatmap(corr, annot=True, cmap=sns_palette)
        elif chart_type == "box":
             sns.boxplot(data=df, x=x, y=y, palette=sns_palette)
        elif chart_type == "histogram":
             sns.histplot(data=df, x=x, palette=sns_palette)
        else:
             # Fallback
             plt.text(0.5, 0.5, f"Engine: {library}\nRendering: {chart_type}", ha='center')
             
        plt.title(f"{chart_type.upper()} mapping of {y} by {x}")
        plt.tight_layout()
        
        buf = io.BytesIO()
        plt.savefig(buf, format='png', dpi=100)
        buf.seek(0)
        img_str = base64.b64encode(buf.read()).decode('utf-8')
        plt.close()
        
        return {"success": True, "image": img_str}
    except Exception as e:
        plt.close()
        return {"success": False, "error": str(e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
