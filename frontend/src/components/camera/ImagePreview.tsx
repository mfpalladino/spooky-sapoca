import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface ImagePreviewProps {
  imageData: string;
  onRetake: () => void;
  onConfirm: () => void;
}

export function ImagePreview({ imageData, onRetake, onConfirm }: ImagePreviewProps) {
  return (
    <Card className="text-center">
      <h2 className="text-2xl font-gothic mb-6 text-spooky-orange">
        Sua Foto
      </h2>
      
      <img
        src={imageData}
        alt="Foto capturada"
        className="w-full max-w-md mx-auto rounded-lg mb-6"
      />
      
      <div className="flex gap-4 justify-center">
        <Button variant="secondary" onClick={onRetake}>
          🔄 Nova Foto
        </Button>
        <Button onClick={onConfirm}>
          ✅ Continuar
        </Button>
      </div>
    </Card>
  );
}
