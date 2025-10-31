from fastapi import APIRouter, HTTPException
from app.models.transform import TransformRequest, TransformResponse, HealthResponse
from app.services.bedrock_service import bedrock_service

router = APIRouter()

@router.post("/transform", response_model=TransformResponse)
async def transform_image(request: TransformRequest):
    """Transform image using Amazon Bedrock"""
    try:
        if not request.image or not request.prompt:
            raise HTTPException(status_code=400, detail="Image and prompt are required")
        
        transformed_image = bedrock_service.transform_image(
            request.image, 
            request.prompt
        )
        
        if transformed_image:
            return TransformResponse(
                transformed_image=f"data:image/png;base64,{transformed_image}",
                success=True
            )
        else:
            return TransformResponse(
                transformed_image="",
                success=False,
                error="Failed to transform image. Please try again."
            )
            
    except Exception as e:
        return TransformResponse(
            transformed_image="",
            success=False,
            error=f"Error processing request: {str(e)}"
        )

@router.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return HealthResponse(
        status="healthy",
        message="Spooky Sapoca API is running"
    )

@router.get("/models")
async def get_available_models():
    """Get available Bedrock models"""
    return {
        "models": [
            {
                "id": "us.amazon.nova-canvas-v1:0",
                "name": "Amazon Nova Canvas",
                "description": "Advanced image generation and editing model"
            }
        ],
        "current": "us.amazon.nova-canvas-v1:0"
    }
