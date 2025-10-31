import { useRef, useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface CameraCaptureProps {
  onCapture: (imageData: string) => void;
}

export function CameraCapture({ onCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'user' }
        });
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          
          // Aguardar o vídeo estar pronto antes de tentar play
          videoRef.current.onloadedmetadata = async () => {
            try {
              if (videoRef.current) {
                await videoRef.current.play();
                setIsReady(true);
              }
            } catch (playError) {
              console.error('Erro no play:', playError);
              setError('Erro ao iniciar vídeo');
            }
          };
        }
      } catch (err: any) {
        setError(`Erro ao acessar câmera: ${err.message}`);
      }
    };

    // Pequeno delay para garantir que o DOM está pronto
    const timer = setTimeout(initCamera, 100);

    return () => {
      clearTimeout(timer);
      // Cleanup
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const capturePhoto = () => {
    if (!videoRef.current || !isReady) return;

    const canvas = document.createElement('canvas');
    const video = videoRef.current;
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const context = canvas.getContext('2d');
    if (!context) return;

    context.drawImage(video, 0, 0);
    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    
    onCapture(imageData);
  };

  if (error) {
    return (
      <Card className="text-center">
        <h2 className="text-2xl font-gothic mb-6 text-spooky-orange">
          Erro na Câmera
        </h2>
        <p className="text-red-400 mb-4">{error}</p>
        <p className="text-gray-400 text-sm">
          Verifique se você permitiu o acesso à câmera
        </p>
      </Card>
    );
  }

  return (
    <Card className="text-center">
      <h2 className="text-2xl font-gothic mb-6 text-spooky-orange">
        📸 Capture sua Foto
      </h2>
      
      <div className="mb-6">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full max-w-md mx-auto rounded-lg border-2 border-spooky-orange"
        />
      </div>
      
      <Button 
        onClick={capturePhoto} 
        disabled={!isReady}
        className="text-lg px-8 py-4"
      >
        {isReady ? '📷 Capturar Foto' : '⏳ Carregando...'}
      </Button>
    </Card>
  );
}
