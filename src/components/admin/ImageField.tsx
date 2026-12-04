import React, { useRef, useState } from 'react';
import { ImageIcon, Trash2, Upload, FolderOpen } from 'lucide-react';
import { cmsApi, type MediaAsset } from '../../api/cmsClient';
import { Button, Card, Input } from '../ui';

interface ImageFieldProps {
  label: string;
  value: string;
  alt?: string;
  fit?: 'cover' | 'contain';
  onChange: (url: string, alt?: string) => void;
  onAltChange?: (alt: string) => void;
  mediaAssets: MediaAsset[];
  onMediaAdded: (asset: MediaAsset) => void;
}

export const ImageField: React.FC<ImageFieldProps> = ({
  label,
  value,
  alt = '',
  fit,
  onChange,
  onAltChange,
  mediaAssets,
  onMediaAdded,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [error, setError] = useState('');
  const effectiveFit = fit ?? (label.toLowerCase().includes('logo') ? 'contain' : 'cover');

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const asset = await cmsApi.uploadImage(file, alt || label);
      onMediaAdded(asset);
      onChange(asset.url, asset.alt || alt);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  return (
    <Card variant="muted" padding="sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#1f1b16]">{label}</span>
        <div className="flex items-center gap-2 flex-wrap">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
          <Button
            variant="primary"
            loading={uploading}
            icon={<Upload className="w-4 h-4" />}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? 'Uploading...' : 'Upload'}
          </Button>
          <Button
            variant="secondary"
            icon={<FolderOpen className="w-4 h-4 text-[#5e554a]" />}
            onClick={() => setShowPicker((prev) => !prev)}
          >
            <span className="tabular-nums">Library ({mediaAssets.length})</span>
          </Button>
          {value && (
            <Button
              variant="danger"
              size="icon"
              className="w-9 h-9"
              onClick={() => onChange('')}
              title="Clear image"
              aria-label="Clear image"
              icon={<Trash2 className="w-4 h-4" />}
            />
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-4 h-24 rounded-lg border border-[#1f1b16]/10 bg-[#fdfbf7] overflow-hidden flex items-center justify-center">
          {value ? (
            <img
              src={value}
              alt={alt || label}
              className={`w-full h-full ${effectiveFit === 'contain' ? 'object-contain p-2' : 'object-cover'}`}
            />
          ) : (
            <div className="flex flex-col items-center text-[#7b7266] text-xs gap-1">
              <ImageIcon className="w-5 h-5" />
              <span>No image</span>
            </div>
          )}
        </div>
        <div className="sm:col-span-8 space-y-2">
          <Input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Image URL or /images/path"
            className="text-xs"
          />
          {onAltChange && (
            <Input
              type="text"
              value={alt}
              onChange={(e) => onAltChange(e.target.value)}
              placeholder="Alt text for accessibility and SEO"
              className="text-xs"
            />
          )}
        </div>
      </div>

      {error && <p className="text-xs text-red-700">{error}</p>}

      {showPicker && (
        <div className="pt-3 border-t border-[#1f1b16]/10">
          {mediaAssets.length === 0 ? (
            <p className="text-xs text-[#7b7266]">No uploaded images in library yet</p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-48 overflow-y-auto">
              {mediaAssets.map((asset) => {
                const selected = value === asset.url;
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => {
                      onChange(asset.url, asset.alt || alt);
                      setShowPicker(false);
                    }}
                    className={`group relative aspect-square rounded-lg overflow-hidden border transition-colors ${
                      selected
                        ? 'border-[#0f766e] ring-2 ring-[#0f766e]/25'
                        : 'border-[#1f1b16]/12 hover:border-[#0f766e]'
                    }`}
                  >
                    <img src={asset.url} alt={asset.alt} className="w-full h-full object-cover" />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </Card>
  );
};
