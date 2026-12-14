import { useEffect, useState, type FormEvent } from 'react';
import {
  deleteAdminImage,
  postAdminImage,
  putAdminImage,
  putAdminSiteSlots,
} from '../../api/cmsClient';
import { ResilientImage } from '../../components/ResilientImage';
import { useCms } from '../../context/CmsContext';
import type { ImageCategory, SiteImageAsset, SiteImageSlots } from '../../types/cms';
import { ImagePickerField } from './ImagePickerField';

const IMAGE_CATEGORIES: ImageCategory[] = [
  'Hiện trường',
  'Phòng thí nghiệm',
  'Thiết bị',
  'Dự án',
  'Khác',
];

const SLOT_LABELS: Array<{ key: keyof SiteImageSlots; label: string; desc: string }> = [
  {
    key: 'heroBanner',
    label: 'Ảnh nền Banner Trang chủ',
    desc: 'Hiển thị ở phần đầu Trang chủ',
  },
  {
    key: 'aboutCompanyPhoto',
    label: 'Ảnh Giới thiệu TMC (Trang chủ)',
    desc: 'Khung ảnh bên trái phần Giới thiệu công ty trên Trang chủ',
  },
  {
    key: 'aboutBanner',
    label: 'Ảnh nền Banner Giới thiệu & Dịch vụ',
    desc: 'Phần đầu trang Giới thiệu & Dịch vụ',
  },
  {
    key: 'projectsBanner',
    label: 'Ảnh nền Banner Trang Dự án',
    desc: 'Phần đầu trang Dự án đã thực hiện',
  },
  {
    key: 'newsBanner',
    label: 'Ảnh nền Banner Trang Tin tức',
    desc: 'Phần đầu trang Tin tức & Hoạt động',
  },
  {
    key: 'contactBanner',
    label: 'Ảnh nền Banner Trang Liên hệ',
    desc: 'Phần đầu trang Liên hệ TMC',
  },
  {
    key: 'competencyTeam',
    label: 'Thẻ Năng lực 1: Đội ngũ kỹ sư',
    desc: 'Hiển thị ở mục Năng lực cốt lõi Trang chủ',
  },
  {
    key: 'competencyEquipment',
    label: 'Thẻ Năng lực 2: Máy móc thiết bị',
    desc: 'Hiển thị ở mục Năng lực cốt lõi Trang chủ',
  },
  {
    key: 'competencyLab',
    label: 'Thẻ Năng lực 3: Phòng LAS-XD 1381',
    desc: 'Hiển thị ở mục Năng lực cốt lõi Trang chủ',
  },
  {
    key: 'competencyStaticLoad',
    label: 'Thẻ Năng lực 4: Nén tĩnh & kiểm định cọc',
    desc: 'Hiển thị ở mục Năng lực cốt lõi Trang chủ',
  },
  {
    key: 'equipmentFieldCard',
    label: 'Thiết bị kiểm tra cọc hiện trường',
    desc: 'Thẻ thiết bị hiện trường tại trang Giới thiệu & Dịch vụ',
  },
  {
    key: 'equipmentLabCard',
    label: 'Thiết bị phòng LAS-XD 1381',
    desc: 'Thẻ thiết bị phòng thí nghiệm tại trang Giới thiệu & Dịch vụ',
  },
];

interface ImageDraft {
  id: string | null;
  title: string;
  alt: string;
  caption: string;
  url: string;
  category: ImageCategory;
  showInGallery: boolean;
}

export function AdminImagesTab() {
  const { cms, refreshCms, adminToken } = useCms();
  const [slotsDraft, setSlotsDraft] = useState<SiteImageSlots>(cms.siteSlots);
  const [editing, setEditing] = useState<ImageDraft | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null,
  );

  useEffect(() => {
    setSlotsDraft(cms.siteSlots);
  }, [cms.siteSlots]);

  const openCreate = () => {
    setEditing({
      id: null,
      title: '',
      alt: '',
      caption: '',
      url: cms.siteSlots.heroBanner,
      category: 'Hiện trường',
      showInGallery: true,
    });
    setFeedback(null);
  };

  const openEdit = (asset: SiteImageAsset) => {
    setEditing({
      id: asset.id,
      title: asset.title,
      alt: asset.alt,
      caption: asset.caption,
      url: asset.url,
      category: asset.category,
      showInGallery: asset.showInGallery,
    });
    setFeedback(null);
  };

  const handleSaveImage = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken || !editing) return;
    setSaving(true);
    setFeedback(null);
    const payload = {
      title: editing.title.trim(),
      alt: editing.alt.trim() || editing.title.trim(),
      caption: editing.caption.trim() || editing.title.trim(),
      url: editing.url.trim(),
      category: editing.category,
      showInGallery: editing.showInGallery,
    };

    try {
      if (editing.id) {
        await putAdminImage(adminToken, editing.id, payload);
        setFeedback({ type: 'success', text: 'Đã cập nhật hình ảnh trong thư viện.' });
      } else {
        await postAdminImage(adminToken, payload);
        setFeedback({ type: 'success', text: 'Đã thêm hình ảnh mới vào thư viện.' });
      }
      await refreshCms();
      setEditing(null);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể lưu hình ảnh.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteImage = async (id: string) => {
    if (!adminToken) return;
    setSaving(true);
    try {
      await deleteAdminImage(adminToken, id);
      setConfirmDeleteId(null);
      await refreshCms();
      setFeedback({ type: 'success', text: 'Đã xóa hình ảnh khỏi thư viện.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể xóa hình ảnh.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSlots = async () => {
    if (!adminToken) return;
    setSaving(true);
    setFeedback(null);
    try {
      await putAdminSiteSlots(adminToken, slotsDraft);
      await refreshCms();
      setFeedback({
        type: 'success',
        text: 'Đã cập nhật hình ảnh các vị trí chính trên toàn bộ website.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể cập nhật vị trí ảnh.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {feedback && (
        <div
          role="alert"
          className={`p-4 rounded border font-body text-body-md ${
            feedback.type === 'error'
              ? 'border-error bg-accent-container text-on-accent-container'
              : 'border-success bg-primary-container text-on-primary-container'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Phần 1: Thư viện hình ảnh & Hoạt động tiêu biểu (CRUD) */}
      <section className="flex flex-col gap-4">
        <div className="bg-surface rounded-md border border-outline-variant p-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-title text-title-lg text-on-surface">
              Thư viện hình ảnh Website ({cms.mediaLibrary.length})
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Tải ảnh từ máy tính hoặc nhập URL để dùng cho Thư viện ảnh, Dịch vụ, Dự án và Tin tức.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-accent text-on-accent font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add_photo_alternate
            </span>
            <span>Thêm hình ảnh mới</span>
          </button>
        </div>

        {editing && (
          <form
            onSubmit={handleSaveImage}
            className="bg-surface rounded-md border-2 border-primary p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-3">
              <h3 className="font-title text-title-lg text-primary">
                {editing.id ? 'Chỉnh sửa hình ảnh' : 'Thêm hình ảnh mới'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-3 py-1.5 rounded border border-outline-variant font-label text-label-sm cursor-pointer"
              >
                Đóng
              </button>
            </div>

            <ImagePickerField
              label="Tệp hình ảnh hoặc Đường dẫn URL *"
              value={editing.url}
              onChange={(url) => setEditing({ ...editing, url })}
              helperText="Hỗ trợ ảnh PNG, JPG, WEBP, GIF dung lượng tối đa 5 MB."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Tiêu đề ảnh *</span>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Danh mục</span>
                <select
                  value={editing.category}
                  onChange={(e) =>
                    setEditing({ ...editing, category: e.target.value as ImageCategory })
                  }
                  className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
                >
                  {IMAGE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 md:col-span-2">
                <span className="font-label text-label-sm">Chú thích hiển thị</span>
                <input
                  type="text"
                  value={editing.caption}
                  onChange={(e) => setEditing({ ...editing, caption: e.target.value })}
                  className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1 md:col-span-2">
                <span className="font-label text-label-sm">Văn bản thay thế (Alt SEO)</span>
                <input
                  type="text"
                  value={editing.alt}
                  onChange={(e) => setEditing({ ...editing, alt: e.target.value })}
                  className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
                />
              </label>

              <label className="flex items-center gap-2 md:col-span-2">
                <input
                  type="checkbox"
                  checked={editing.showInGallery}
                  onChange={(e) => setEditing({ ...editing, showInGallery: e.target.checked })}
                />
                <span className="font-label text-label-sm text-on-surface">
                  Hiển thị trong mục &ldquo;Hoạt động thí nghiệm tiêu biểu&rdquo; (Trang Giới thiệu &amp; Dịch vụ)
                </span>
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded border border-outline-variant font-label text-label-lg cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary cursor-pointer disabled:opacity-60"
              >
                {saving ? 'Đang lưu...' : 'Lưu hình ảnh'}
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cms.mediaLibrary.map((asset) => (
            <article
              key={asset.id}
              className="bg-surface rounded-md border border-outline-variant overflow-hidden flex flex-col justify-between"
            >
              <div>
                <ResilientImage
                  src={asset.url}
                  alt={asset.alt}
                  className="w-full h-44 object-cover"
                />
                <div className="p-4 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 font-label text-label-sm">
                    <span className="text-secondary">{asset.category}</span>
                    {asset.showInGallery && (
                      <span className="text-primary">Hiển thị Gallery</span>
                    )}
                  </div>
                  <h3 className="font-title text-title-md text-on-surface">{asset.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {asset.caption}
                  </p>
                </div>
              </div>
              <div className="px-4 py-3 border-t border-outline-variant flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(asset)}
                  className="px-3 py-1.5 rounded border border-outline-variant font-label text-label-sm text-primary hover:bg-surface-container-low cursor-pointer"
                >
                  Sửa
                </button>
                {confirmDeleteId === asset.id ? (
                  <>
                    <button
                      type="button"
                      onClick={() => void handleDeleteImage(asset.id)}
                      className="px-3 py-1.5 rounded bg-error text-on-error font-label text-label-sm cursor-pointer"
                    >
                      Xác nhận
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2.5 py-1.5 rounded border border-outline-variant font-label text-label-sm cursor-pointer"
                    >
                      Hủy
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(asset.id)}
                    className="px-3 py-1.5 rounded border border-error/40 font-label text-label-sm text-error hover:bg-accent-container cursor-pointer"
                  >
                    Xóa
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Phần 2: Ảnh các vị trí chính trên Website */}
      <section className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
          <div>
            <h2 className="font-title text-title-lg text-primary">
              Cấu hình ảnh Banner &amp; Các vị trí trên Website
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Thay đổi trực tiếp hình ảnh nền các trang và các khối nội dung cố định trên Trang chủ &amp; Giới thiệu.
            </p>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSaveSlots()}
            className="px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            {saving ? 'Đang lưu...' : 'Lưu vị trí ảnh'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SLOT_LABELS.map((slot) => (
            <div
              key={slot.key}
              className="p-4 rounded border border-outline-variant bg-surface-container-low/50"
            >
              <ImagePickerField
                label={slot.label}
                value={slotsDraft[slot.key]}
                onChange={(url) => setSlotsDraft((prev) => ({ ...prev, [slot.key]: url }))}
                helperText={slot.desc}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSaveSlots()}
            className="px-6 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            {saving ? 'Đang lưu...' : 'Lưu toàn bộ vị trí ảnh'}
          </button>
        </div>
      </section>
    </div>
  );
}
