import { Header } from './components/layout/Header';
import { Container } from './components/layout/Container';
import { CameraCapture } from './components/camera/CameraCapture';
import { ImagePreview } from './components/camera/ImagePreview';
import { TransformForm } from './components/transform/TransformForm';
import { ResultDisplay } from './components/transform/ResultDisplay';
import { useAppState } from './hooks/useAppState';
import { transformImage } from './services/api';

function App() {
  const { state, setOriginalImage, setTransformedImage, setLoading, resetApp } = useAppState();

  const handleImageCapture = (imageData: string) => {
    setOriginalImage(imageData);
  };

  const handleTransform = async (prompt: string) => {
    if (!state.originalImage) return;

    setLoading(true);
    
    const response = await transformImage({
      image: state.originalImage,
      prompt
    });

    if (response.success && response.transformed_image) {
      setTransformedImage(response.transformed_image);
    } else {
      alert(response.error || 'Erro na transformação');
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!state.transformedImage) return;

    const link = document.createElement('a');
    link.href = state.transformedImage;
    link.download = 'spooky-transformation.jpg';
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-spooky-dark to-spooky-purple">
      <Header />
      
      <Container>
        {state.currentStep === 'capture' && (
          <CameraCapture onCapture={handleImageCapture} />
        )}

        {state.currentStep === 'transform' && state.originalImage && (
          <TransformForm
            imageData={state.originalImage}
            onTransform={handleTransform}
            isLoading={state.isLoading}
          />
        )}

        {state.currentStep === 'result' && state.originalImage && state.transformedImage && (
          <ResultDisplay
            originalImage={state.originalImage}
            transformedImage={state.transformedImage}
            onNewTransform={resetApp}
            onDownload={handleDownload}
          />
        )}
      </Container>
    </div>
  );
}

export default App;
