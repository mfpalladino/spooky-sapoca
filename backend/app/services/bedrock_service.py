import boto3
import json
import base64
from typing import Optional
from app.core.config import settings

class BedrockService:
    def __init__(self):
        # Usar credenciais padrão do AWS (variáveis de ambiente ou ~/.aws/credentials)
        self.client = boto3.client(
            'bedrock-runtime',
            region_name=settings.AWS_REGION or 'us-east-1'
        )
    
    def transform_image(self, image_base64: str, prompt: str) -> Optional[str]:
        try:
            # Remove data URL prefix if present
            if image_base64.startswith('data:image'):
                image_base64 = image_base64.split(',')[1]
            
            # Create safe Halloween prompt
            safe_prompt = "Add Halloween face paint and costume makeup. Make it colorful and fun for a Halloween party."
            
            # Prepare request body for Amazon Nova Canvas
            body = {
                "taskType": "IMAGE_VARIATION",
                "imageVariationParams": {
                    "text": safe_prompt,
                    "images": [image_base64]
                }
            }
            
            print(f"Calling Bedrock with Nova Canvas: {settings.BEDROCK_MODEL_ID}")
            print(f"Prompt: {safe_prompt}")
            
            response = self.client.invoke_model(
                modelId=settings.BEDROCK_MODEL_ID,
                body=json.dumps(body),
                contentType='application/json',
                accept='application/json'
            )
            
            response_body = json.loads(response['body'].read())
            print(f"Nova Canvas response: {response_body}")
            
            if 'images' in response_body and len(response_body['images']) > 0:
                return response_body['images'][0]
            
            return None
            
        except Exception as e:
            print(f"Bedrock error: {str(e)}")
            return None

bedrock_service = BedrockService()
