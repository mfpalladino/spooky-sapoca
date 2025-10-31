import { useState } from 'react';
import { AppState } from '../types';

export function useAppState() {
  const [state, setState] = useState<AppState>({
    currentStep: 'capture',
    originalImage: null,
    transformedImage: null,
    isLoading: false
  });

  const setOriginalImage = (image: string) => {
    setState(prev => ({
      ...prev,
      originalImage: image,
      currentStep: 'transform'
    }));
  };

  const setTransformedImage = (image: string) => {
    setState(prev => ({
      ...prev,
      transformedImage: image,
      currentStep: 'result',
      isLoading: false
    }));
  };

  const setLoading = (loading: boolean) => {
    setState(prev => ({ ...prev, isLoading: loading }));
  };

  const resetApp = () => {
    setState({
      currentStep: 'capture',
      originalImage: null,
      transformedImage: null,
      isLoading: false
    });
  };

  return {
    state,
    setOriginalImage,
    setTransformedImage,
    setLoading,
    resetApp
  };
}
