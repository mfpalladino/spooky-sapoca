import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface TransformFormProps {
  imageData: string;
  onTransform: (prompt: string) => void;
  isLoading: boolean;
}

const EXAMPLE_PROMPTS = [
  'transforme em zumbi com cicatrizes e sangue',
  'adicione efeitos de fantasma assombrado',
  'faça parecer um vampiro gótico',
  'transforme em múmia antiga',
  'adicione maquiagem de caveira mexicana'
];

export function TransformForm({ imageData, onTransform, isLoading }: TransformFormProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onTransform(prompt.trim());
    }
  };

  return (
    <Card>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-2xl font-gothic mb-4 text-spooky-orange">
            Sua Foto Original
          </h2>
          <img
            src={imageData}
            alt="Foto original"
            className="w-full rounded-lg"
          />
        </div>
        
        <div>
          <h2 className="text-2xl font-gothic mb-4 text-spooky-orange">
            Como quer se transformar?
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Descreva sua transformação assombrada..."
              disabled={isLoading}
            />
            
            <div className="text-sm text-gray-400">
              <p className="mb-2">Exemplos:</p>
              <div className="space-y-1">
                {EXAMPLE_PROMPTS.map((example, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setPrompt(example)}
                    className="block text-left text-spooky-orange hover:text-white transition-colors"
                    disabled={isLoading}
                  >
                    • {example}
                  </button>
                ))}
              </div>
            </div>
            
            <Button
              type="submit"
              disabled={!prompt.trim() || isLoading}
              isLoading={isLoading}
              className="w-full"
            >
              🎭 Transformar
            </Button>
          </form>
        </div>
      </div>
    </Card>
  );
}
