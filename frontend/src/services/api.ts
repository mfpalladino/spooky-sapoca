import axios from 'axios';
import { TransformRequest, TransformResponse } from '../types';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // 60 segundos para transformações
});

export async function transformImage(request: TransformRequest): Promise<TransformResponse> {
  try {
    const response = await api.post<TransformResponse>('/transform', request);
    return response.data;
  } catch (error) {
    console.error('Erro na transformação:', error);
    return {
      transformedImage: '',
      success: false,
      error: 'Erro ao processar a transformação. Tente novamente.'
    };
  }
}

export async function checkHealth(): Promise<boolean> {
  try {
    await api.get('/health');
    return true;
  } catch {
    return false;
  }
}
