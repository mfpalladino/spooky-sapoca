import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface ResultDisplayProps {
  originalImage: string;
  transformedImage: string;
  onNewTransform: () => void;
  onDownload: () => void;
}

export function ResultDisplay({ 
  originalImage, 
  transformedImage, 
  onNewTransform, 
  onDownload 
}: ResultDisplayProps) {
  return (
    <Card>
      <h2 className="text-3xl font-gothic mb-6 text-center text-spooky-orange">
        🎃 Transformação Completa!
      </h2>
      
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 text-center">Antes</h3>
          <img
            src={originalImage}
            alt="Foto original"
            className="w-full rounded-lg"
          />
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-3 text-center">Depois</h3>
          <img
            src={transformedImage}
            alt="Foto transformada"
            className="w-full rounded-lg spooky-glow"
          />
        </div>
      </div>
      
      <div className="flex gap-4 justify-center">
        <Button onClick={onDownload}>
          💾 Download
        </Button>
        <Button variant="secondary" onClick={onNewTransform}>
          🔄 Nova Transformação
        </Button>
      </div>
    </Card>
  );
}
