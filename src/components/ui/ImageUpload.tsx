import { useCallback, useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { ImagePlus, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface ImageUploadProps {
  onImagesChange: (urls: string[]) => void;
  maxFiles?: number;
  defaultValue?: string[];
}

export const ImageUpload = ({ onImagesChange, maxFiles = 5, defaultValue = [] }: ImageUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const [previews, setPreviews] = useState<string[]>(defaultValue);

  // Sincronizar previews quando o defaultValue mudar (útil para edição)
  useEffect(() => {
    if (defaultValue.length > 0 && previews.length === 0) {
      setPreviews(defaultValue);
    }
  }, [defaultValue]);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (previews.length + acceptedFiles.length > maxFiles) {
      toast.error(`Máximo de ${maxFiles} imagens permitidas.`);
      return;
    }

    setUploading(true);
    const newUrls: string[] = [];

    try {
      for (const file of acceptedFiles) {
        // 1. Gerar nome único
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
        const filePath = `${fileName}`;

        // 2. Upload para Supabase (Bucket 'tours')
        const { error: uploadError } = await supabase.storage
          .from('tours')
          .upload(filePath, file);

        if (uploadError) {
          throw uploadError;
        }

        // 3. Pegar URL Pública
        const { data } = supabase.storage
          .from('tours')
          .getPublicUrl(filePath);

        newUrls.push(data.publicUrl);
      }

      const updatedPreviews = [...previews, ...newUrls];
      setPreviews(updatedPreviews);
      onImagesChange(updatedPreviews);
      toast.success('Imagens enviadas com sucesso!');
    } catch (error: any) {
      console.error(error);
      toast.error('Erro ao enviar imagem. Verifique se o bucket "tours" existe e é público.');
    } finally {
      setUploading(false);
    }
  }, [previews, maxFiles, onImagesChange]);

  const removeImage = (indexToRemove: number) => {
    const updated = previews.filter((_, idx) => idx !== indexToRemove);
    setPreviews(updated);
    onImagesChange(updated);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    disabled: uploading
  });

  return (
    <div className="space-y-4">
      <div 
        {...getRootProps()} 
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
        }`}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <Loader2 className="w-8 h-8 animate-spin" />
            <p>Enviando...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-2">
              <ImagePlus className="w-6 h-6" />
            </div>
            <p className="font-medium text-foreground">Clique ou arraste imagens aqui</p>
            <p className="text-sm">JPG, PNG ou WEBP (Max 5MB)</p>
          </div>
        )}
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {previews.map((url, idx) => (
            <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border border-border">
              <img src={url} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeImage(idx)}
                className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
