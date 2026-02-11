from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

app = FastAPI(
    title="Fullstack Backend API",
    description="Backend API for fullstack application",
    version="0.1.0"
)

# CORS configuration for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost", "http://localhost:5173", "http://localhost:80"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to Fullstack Backend API",
        "timestamp": datetime.utcnow().isoformat(),
        "version": "0.1.0"
    }


@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "service": "backend"
    }


@app.get("/api/info")
async def get_info():
    """Get application info"""
    return {
        "name": "Fullstack Application",
        "description": "React + FastAPI + PostgreSQL + Nginx",
        "components": [
            {"name": "Frontend", "technology": "React 18 + Vite", "port": 5173},
            {"name": "Backend", "technology": "FastAPI + SQLAlchemy", "port": 8000},
            {"name": "Database", "technology": "PostgreSQL 16", "port": 5432},
            {"name": "Proxy", "technology": "Nginx", "port": 80}
        ]
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        reload=True
    )
