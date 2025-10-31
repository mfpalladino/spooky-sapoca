import os
from typing import Optional

class Settings:
    AWS_REGION: str = os.getenv("AWS_REGION", "us-east-1")
    AWS_ACCESS_KEY_ID: Optional[str] = os.getenv("AWS_ACCESS_KEY_ID")
    AWS_SECRET_ACCESS_KEY: Optional[str] = os.getenv("AWS_SECRET_ACCESS_KEY")
    
    # Bedrock Models
    BEDROCK_MODEL_ID: str = os.getenv("BEDROCK_MODEL_ID", "amazon.nova-canvas-v1:0")
    
    # API Settings
    API_V1_STR: str = "/api"
    PROJECT_NAME: str = "Spooky Sapoca API"

settings = Settings()
