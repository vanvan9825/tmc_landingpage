import { useRef, useState, type ChangeEvent } from 'react';
import { uploadAdminImageFile } from '../../api/cmsClient';
import { ResilientImage } from '../../components/ResilientImage';
import { useCms } from '../../context/CmsContext';

interface ImagePickerFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  helperText?: string;
}

export function ImagePickerField({
  label,
  value,
  onChange,
  helperText,
}: ImagePickerFieldProps) {
  const { cms, adminToken } = useCms();
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !adminToken) return;

    setUploading(true);
    setUploadError('');
    try {
      const url = await uploadAdminImageFile(adminToken, file);
      onChange(url);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Tải ảnh lên thất bại.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="font-label text-label-lg text-on-surface">{label}</span>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="w-24 h-16 rounded border border-outline-variant overflow-hidden bg-surface-container-low shrink-0">
          <ResilientImage
            src={value}
            alt={label}
            compact
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 w-full flex flex-col gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/assets/aistudio/... hoặc https://..."
            className="w-full px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface font-mono text-mono-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
          />
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline-variant bg-surface hover:bg-surface-container-low text-on-surface font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                upload
              </span>
              <span>{uploading ? 'Đang tải...' : 'Tải ảnh từ máy'}</span>
            </button>

            <button
              type="button"
              onClick={() => setLibraryOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-primary/30 bg-primary-container/40 hover:bg-primary-container text-primary font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                photo_library
              </span>
              <span>Chọn từ thư viện</span>
            </button>
          </div>
          {helperText && (
            <span className="font-body text-body-md text-on-surface-variant">{helperText}</span>
          )}
          {uploadError && (
            <span className="font-body text-body-md text-error">{uploadError}</span>
          )}
        </div>
      </div>

      {libraryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chọn hình ảnh từ thư viện"
          onClick={() => setLibraryOpen(false)}
          className="fixed inset-0 z-50 bg-on-surface/65 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-lg border border-outline-variant shadow-xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between gap-4">
              <h3 className="font-title text-title-lg text-on-surface">
                Chọn hình ảnh từ thư viện TMC
              </h3>
              <button
                type="button"
                onClick={() => setLibraryOpen(false)}
                className="px-3 py-1.5 rounded border border-outline-variant text-on-surface font-label text-label-sm hover:bg-surface-container-low cursor-pointer whitespace-nowrap"
              >
                Đóng
              </button>
            </div>
            <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-4">
              {cms.mediaLibrary.map((asset) => {
                const isSelected = asset.url === value;
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => {
                      onChange(asset.url);
                      setLibraryOpen(false);
                    }}
                    className={`text-left rounded-md border overflow-hidden transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-primary ring-2 ring-primary/30'
                        : 'border-outline-variant hover:border-secondary'
                    }`}
                  >
                    <ResilientImage
                      src={asset.url}
                      alt={asset.alt}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-2.5">
                      <div className="font-label text-label-sm text-on-surface truncate">
                        {asset.title}
                      </div>
                      <div className="font-body text-body-md text-on-surface-variant truncate">
                        {asset.category}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
