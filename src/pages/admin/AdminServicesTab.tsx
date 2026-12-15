import { useState, type FormEvent } from 'react';
import {
  deleteAdminService,
  postAdminService,
  putAdminService,
} from '../../api/cmsClient';
import { ResilientImage } from '../../components/ResilientImage';
import { useCms } from '../../context/CmsContext';
import type { ServiceItem } from '../../types/cms';
import { ImagePickerField } from './ImagePickerField';

interface ServiceDraft {
  id: string | null;
  code: string;
  name: string;
  standardRef: string;
  featured: boolean;
  image: string;
  imageAlt: string;
  shortDesc: string;
  highlightsText: string;
  order: number;
}

export function AdminServicesTab() {
  const { cms, refreshCms, adminToken } = useCms();
  const [editing, setEditing] = useState<ServiceDraft | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null,
  );

  const openCreate = () => {
    setEditing({
      id: null,
      code: String(cms.services.length + 1).padStart(2, '0'),
      name: '',
      standardRef: 'LAS-XD 1381',
      featured: false,
      image: cms.siteSlots.heroBanner,
      imageAlt: '',
      shortDesc: '',
      highlightsText: '',
      order: cms.services.length + 1,
    });
    setFeedback(null);
  };

  const openEdit = (svc: ServiceItem) => {
    setEditing({
      id: svc.id,
      code: svc.code,
      name: svc.name,
      standardRef: svc.standardRef,
      featured: svc.featured,
      image: svc.image,
      imageAlt: svc.imageAlt,
      shortDesc: svc.shortDesc,
      highlightsText: svc.highlights.join('\n'),
      order: svc.order,
    });
    setFeedback(null);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken || !editing) return;
    setSaving(true);
    setFeedback(null);
    const payload = {
      code: editing.code.trim(),
      name: editing.name.trim(),
      standardRef: editing.standardRef.trim(),
      featured: editing.featured,
      image: editing.image.trim(),
      imageAlt: editing.imageAlt.trim() || editing.name.trim(),
      shortDesc: editing.shortDesc.trim(),
      highlights: editing.highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      order: Number(editing.order) || 1,
    };

    try {
      if (editing.id) {
        await putAdminService(adminToken, editing.id, payload);
        setFeedback({ type: 'success', text: 'Đã cập nhật dịch vụ thành công.' });
      } else {
        await postAdminService(adminToken, payload);
        setFeedback({ type: 'success', text: 'Đã thêm dịch vụ mới thành công.' });
      }
      await refreshCms();
      setEditing(null);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể lưu dịch vụ.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!adminToken) return;
    setSaving(true);
    try {
      await deleteAdminService(adminToken, id);
      setConfirmDeleteId(null);
      await refreshCms();
      setFeedback({ type: 'success', text: 'Đã xóa dịch vụ.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể xóa dịch vụ.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-surface rounded-md border border-outline-variant p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-title text-title-lg text-on-surface">
            Danh sách Dịch vụ Thí nghiệm &amp; Kiểm định ({cms.services.length})
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Các dịch vụ tại đây tự động đồng bộ lên Trang Giới thiệu &amp; Dịch vụ, Footer và Form liên hệ.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-accent text-on-accent font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span>Thêm dịch vụ</span>
        </button>
      </div>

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

      {editing && (
        <form
          onSubmit={handleSave}
          className="bg-surface rounded-md border-2 border-primary p-6 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-3">
            <h3 className="font-title text-title-lg text-primary">
              {editing.id ? 'Chỉnh sửa dịch vụ' : 'Thêm dịch vụ mới'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-3 py-1.5 rounded border border-outline-variant font-label text-label-sm cursor-pointer"
            >
              Đóng
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Số thứ tự / Mã</span>
              <input
                type="text"
                value={editing.code}
                onChange={(e) => setEditing({ ...editing, code: e.target.value })}
                placeholder="01"
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm">Tên dịch vụ *</span>
              <input
                type="text"
                required
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                placeholder="VD: Thí nghiệm nén tĩnh cọc"
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Thứ tự hiển thị</span>
              <input
                type="number"
                value={editing.order}
                onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md tabular-nums"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm">Tiêu chuẩn áp dụng</span>
              <input
                type="text"
                value={editing.standardRef}
                onChange={(e) => setEditing({ ...editing, standardRef: e.target.value })}
                placeholder="VD: TCVN 9393:2012"
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md"
              />
            </label>

            <label className="flex items-center gap-2 md:col-span-2 pt-5">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              <span className="font-label text-label-sm text-on-surface">
                Hiển thị dạng Dịch vụ chủ lực (khung nổi bật)
              </span>
            </label>
          </div>

          <ImagePickerField
            label="Hình ảnh dịch vụ"
            value={editing.image}
            onChange={(url) => setEditing({ ...editing, image: url })}
          />

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">Mô tả dịch vụ *</span>
            <textarea
              rows={3}
              required
              value={editing.shortDesc}
              onChange={(e) => setEditing({ ...editing, shortDesc: e.target.value })}
              className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">
              Điểm nổi bật (mỗi dòng một ý)
            </span>
            <textarea
              rows={3}
              value={editing.highlightsText}
              onChange={(e) => setEditing({ ...editing, highlightsText: e.target.value })}
              placeholder="Hệ kích thủy lực KN800 (800T)&#10;Hồ sơ chuẩn LAS-XD 1381"
              className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
            />
          </label>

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
              {saving ? 'Đang lưu...' : 'Lưu dịch vụ'}
            </button>
          </div>
        </form>
      )}

      {/* Bảng dịch vụ */}
      <div className="bg-surface rounded-md border border-outline-variant overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low font-label text-label-sm text-on-surface-variant">
                <th className="py-3 px-4">Ảnh</th>
                <th className="py-3 px-4">Mã</th>
                <th className="py-3 px-4">Tên dịch vụ</th>
                <th className="py-3 px-4">Tiêu chuẩn</th>
                <th className="py-3 px-4">Loại</th>
                <th className="py-3 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-body-md">
              {cms.services.map((svc) => (
                <tr key={svc.id} className="hover:bg-surface-container-low/60">
                  <td className="py-3 px-4">
                    <ResilientImage
                      src={svc.image}
                      alt={svc.imageAlt}
                      compact
                      className="w-16 h-12 object-cover rounded border border-outline-variant"
                    />
                  </td>
                  <td className="py-3 px-4 font-mono text-mono-md tabular-nums">{svc.code}</td>
                  <td className="py-3 px-4 font-medium text-on-surface">{svc.name}</td>
                  <td className="py-3 px-4 font-mono text-mono-md text-on-surface-variant">
                    {svc.standardRef}
                  </td>
                  <td className="py-3 px-4">
                    <span className={svc.featured ? 'text-accent font-label text-label-sm' : 'text-on-surface-variant'}>
                      {svc.featured ? 'Chủ lực' : 'Tiêu chuẩn'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(svc)}
                        className="px-3 py-1.5 rounded border border-outline-variant font-label text-label-sm text-primary hover:bg-surface-container-low cursor-pointer"
                      >
                        Sửa
                      </button>
                      {confirmDeleteId === svc.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => void handleDelete(svc.id)}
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
                          onClick={() => setConfirmDeleteId(svc.id)}
                          className="px-3 py-1.5 rounded border border-error/40 font-label text-label-sm text-error hover:bg-accent-container cursor-pointer"
                        >
                          Xóa
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
