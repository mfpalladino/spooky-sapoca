from pydantic import BaseModel
from typing import Optional

class TransformRequest(BaseModel):
    image: str  # base64 encoded image
    prompt: str

class TransformResponse(BaseModel):
    transformed_image: str  # base64 encoded image
    success: bool
    error: Optional[str] = None

class HealthResponse(BaseModel):
    status: str
    message: str
