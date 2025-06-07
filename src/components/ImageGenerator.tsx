// Example of using Replicate API in a component
import { useState } from 'react';
import { replicateService, type GenerationRequest } from '@/services/ReplicateService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export const ImageGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [category, setCategory] = useState('photography');
  const [quality, setQuality] = useState([0.8]);
  const [priority, setPriority] = useState('normal');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Create a generation request
      const request: GenerationRequest = {
        id: crypto.randomUUID(),
        model: 'stability-ai/sdxl',
        prompt,
        parameters: {
          category,
          qualityRequirement: quality[0],
          width: 1024,
          height: 1024,
          num_inference_steps: 30,
          guidance_scale: 7.5,
        },
        priority: priority as 'low' | 'normal' | 'high',
        userId: 'user-123',
        timestamp: Date.now(),
        estimatedCost: 0.01,
      };
      
      // Add to queue
      const requestId = await replicateService.addToQueue(request);
      
      // Poll for status
      const checkStatus = async () => {
        const status = await replicateService.getGenerationStatus(requestId);
        
        if (status?.status === 'completed' && status.imageUrl) {
          setResult(status.imageUrl);
          setLoading(false);
        } else if (status?.status === 'failed') {
          setError(status.error || 'Generation failed');
          setLoading(false);
        } else {
          // Continue polling
          setTimeout(checkStatus, 1000);
        }
      };
      
      checkStatus();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>AI Image Generator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="prompt" className="text-sm font-medium">Prompt</label>
          <Input
            id="prompt"
            placeholder="Describe the image you want to generate..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <label htmlFor="category" className="text-sm font-medium">Style Category</label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger id="category">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="photography">Photography</SelectItem>
              <SelectItem value="artistic">Artistic</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <label htmlFor="quality" className="text-sm font-medium">
            Quality: {Math.round(quality[0] * 100)}%
          </label>
          <Slider
            id="quality"
            min={0.5}
            max={1}
            step={0.01}
            value={quality}
            onValueChange={setQuality}
          />
        </div>
        
        <div className="space-y-2">
          <label htmlFor="priority" className="text-sm font-medium">Priority</label>
          <Select value={priority} onValueChange={setPriority}>
            <SelectTrigger id="priority">
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        {result && (
          <div className="mt-4">
            <img 
              src={result} 
              alt="Generated image" 
              className="w-full h-auto rounded-md shadow-md" 
            />
          </div>
        )}
        
        {error && (
          <div className="mt-4 p-2 bg-red-50 text-red-500 rounded-md">
            {error}
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button 
          onClick={handleGenerate} 
          disabled={!prompt || loading}
          className="w-full"
        >
          {loading ? 'Generating...' : 'Generate Image'}
        </Button>
      </CardFooter>
    </Card>
  );
};

