import { useState, type FormEvent } from 'react';
import {
  deleteAdminProject,
  postAdminProject,
  putAdminProject,
} from '../../api/cmsClient';
import { ResilientImage } from '../../components/ResilientImage';
import { useCms } from '../../context/CmsContext';
import type { ProjectGalleryImage, ProjectItem } from '../../types/cms';
import { ImagePickerField } from './ImagePickerField';

interface ProjectDraft {
  id: string | null;
  slug: string;
  title: string;
  category: string;
  serviceOption: string;
  location: string;
  image: string;
  imageAlt: string;
  summary: string;
  overview: string;
  scopeOfWorkText: string;
  methodsUsed: string;
  pileSpec: string;
  maxTestLoad: string;
  standardRef: string;
  featuredOnHome: boolean;
  galleryImages: ProjectGalleryImage[];
}

export function AdminProjectsTab() {
  const { cms, refreshCms, adminToken } = useCms();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<ProjectDraft | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null,
  );

  const filtered = cms.projects.filter((p) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  const openCreate = () => {
    const firstService = cms.services[0]?.name || 'Thí nghiệm nén tĩnh cọc';
    setEditing({
      id: null,
      slug: '',
      title: '',
      category: firstService,
      serviceOption: firstService,
      location: '',
      image: cms.siteSlots.projectsBanner,
      imageAlt: '',
      summary: '',
      overview: '',
      scopeOfWorkText: '',
      methodsUsed: '',
      pileSpec: '',
      maxTestLoad: '',
      standardRef: 'TCVN 9393:2012 · LAS-XD 1381',
      featuredOnHome: false,
      galleryImages: [],
    });
    setFeedback(null);
  };

  const openEdit = (p: ProjectItem) => {
    setEditing({
      id: p.id,
      slug: p.slug,
      title: p.title,
      category: p.category,
      serviceOption: p.serviceOption,
      location: p.location,
      image: p.image,
      imageAlt: p.imageAlt,
      summary: p.summary,
      overview: p.overview,
      scopeOfWorkText: p.scopeOfWork.join('\n'),
      methodsUsed: p.methodsUsed,
      pileSpec: p.pileSpec,
      maxTestLoad: p.maxTestLoad,
      standardRef: p.standardRef,
      featuredOnHome: Boolean(p.featuredOnHome),
      galleryImages: p.galleryImages || [],
    });
    setFeedback(null);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken || !editing) return;
    setSaving(true);
    setFeedback(null);

    const payload = {
      slug: editing.slug.trim(),
      title: editing.title.trim(),
      category: editing.category.trim(),
      serviceOption: editing.serviceOption.trim() || editing.category.trim(),
      location: editing.location.trim(),
      image: editing.image.trim(),
      imageAlt: editing.imageAlt.trim() || editing.title.trim(),
      summary: editing.summary.trim(),
      overview: editing.overview.trim() || editing.summary.trim(),
      scopeOfWork: editing.scopeOfWorkText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      methodsUsed: editing.methodsUsed.trim(),
      pileSpec: editing.pileSpec.trim(),
      maxTestLoad: editing.maxTestLoad.trim(),
      standardRef: editing.standardRef.trim(),
      featuredOnHome: editing.featuredOnHome,
      galleryImages: editing.galleryImages.filter((g) => g.src.trim().length > 0),
      relatedSlugs: [],
    };

    try {
      if (editing.id) {
        await putAdminProject(adminToken, editing.id, payload);
        setFeedback({ type: 'success', text: 'Đã cập nhật dự án thành công.' });
      } else {
        await postAdminProject(adminToken, payload);
        setFeedback({ type: 'success', text: 'Đã thêm dự án mới thành công.' });
      }
      await refreshCms();
      setEditing(null);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể lưu dự án.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!adminToken) return;
    setSaving(true);
    try {
      await deleteAdminProject(adminToken, id);
      setConfirmDeleteId(null);
      await refreshCms();
      setFeedback({ type: 'success', text: 'Đã xóa dự án.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể xóa dự án.',
      });
    } finally {
      setSaving(false);
    }
  };

  const addGalleryPhoto = () => {
    if (!editing) return;
    setEditing({
      ...editing,
      galleryImages: [
        ...editing.galleryImages,
        { src: cms.siteSlots.aboutCompanyPhoto, alt: editing.title || 'Ảnh dự án', caption: '' },
      ],
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-surface rounded-md border border-outline-variant p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-title text-title-lg text-on-surface">
            Quản lý Dự án đã thực hiện ({cms.projects.length})
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Thêm mới, chỉnh sửa thông số kỹ thuật, ảnh thực tế hoặc xóa hồ sơ dự án.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm tên dự án, địa điểm..."
            className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
          />
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-accent text-on-accent font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            <span>Thêm dự án</span>
          </button>
        </div>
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
              {editing.id ? 'Chỉnh sửa hồ sơ dự án' : 'Thêm dự án mới'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-3 py-1.5 rounded border border-outline-variant font-label text-label-sm cursor-pointer"
            >
              Đóng
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm">Tên dự án *</span>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Danh mục *</span>
              <input
                type="text"
                required
                list="project-category-list"
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
              <datalist id="project-category-list">
                {cms.services.map((s) => (
                  <option key={s.id} value={s.name} />
                ))}
              </datalist>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Địa điểm công trình *</span>
              <input
                type="text"
                required
                value={editing.location}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Dịch vụ liên kết báo giá</span>
              <select
                value={editing.serviceOption}
                onChange={(e) => setEditing({ ...editing, serviceOption: e.target.value })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              >
                {cms.services.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 pt-5">
              <input
                type="checkbox"
                checked={editing.featuredOnHome}
                onChange={(e) => setEditing({ ...editing, featuredOnHome: e.target.checked })}
              />
              <span className="font-label text-label-sm text-on-surface">
                Hiển thị ở mục Dự án tiêu biểu Trang chủ
              </span>
            </label>
          </div>

          <ImagePickerField
            label="Ảnh đại diện dự án"
            value={editing.image}
            onChange={(url) => setEditing({ ...editing, image: url })}
          />

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">Mô tả tóm tắt *</span>
            <textarea
              rows={2}
              required
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">Tổng quan chi tiết</span>
            <textarea
              rows={3}
              value={editing.overview}
              onChange={(e) => setEditing({ ...editing, overview: e.target.value })}
              className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">
              Phạm vi công việc thực hiện (mỗi dòng 1 gạch đầu dòng)
            </span>
            <textarea
              rows={3}
              value={editing.scopeOfWorkText}
              onChange={(e) => setEditing({ ...editing, scopeOfWorkText: e.target.value })}
              className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
            />
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Phương pháp thí nghiệm</span>
              <input
                type="text"
                value={editing.methodsUsed}
                onChange={(e) => setEditing({ ...editing, methodsUsed: e.target.value })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Loại cọc &amp; Kích thước</span>
              <input
                type="text"
                value={editing.pileSpec}
                onChange={(e) => setEditing({ ...editing, pileSpec: e.target.value })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Tải trọng thí nghiệm lớn nhất</span>
              <input
                type="text"
                value={editing.maxTestLoad}
                onChange={(e) => setEditing({ ...editing, maxTestLoad: e.target.value })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Tiêu chuẩn áp dụng</span>
              <input
                type="text"
                value={editing.standardRef}
                onChange={(e) => setEditing({ ...editing, standardRef: e.target.value })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md"
              />
            </label>
          </div>

          {/* Hình ảnh hiện trường chi tiết */}
          <div className="flex flex-col gap-3 pt-2 border-t border-outline-variant">
            <div className="flex items-center justify-between gap-4">
              <span className="font-label text-label-lg text-on-surface">
                Hình ảnh thi công thực tế ({editing.galleryImages.length})
              </span>
              <button
                type="button"
                onClick={addGalleryPhoto}
                className="px-3 py-1.5 rounded border border-primary text-primary font-label text-label-sm hover:bg-primary-container cursor-pointer whitespace-nowrap"
              >
                + Thêm ảnh hiện trường
              </button>
            </div>
            {editing.galleryImages.map((gal, idx) => (
              <div
                key={idx}
                className="p-4 rounded border border-outline-variant bg-surface-container-low flex flex-col gap-3"
              >
                <ImagePickerField
                  label={`Ảnh thực tế #${idx + 1}`}
                  value={gal.src}
                  onChange={(url) => {
                    const next = [...editing.galleryImages];
                    next[idx] = { ...next[idx], src: url };
                    setEditing({ ...editing, galleryImages: next });
                  }}
                />
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                  <label className="flex-1 flex flex-col gap-1">
                    <span className="font-label text-label-sm">Chú thích ảnh</span>
                    <input
                      type="text"
                      value={gal.caption}
                      onChange={(e) => {
                        const next = [...editing.galleryImages];
                        next[idx] = { ...next[idx], caption: e.target.value };
                        setEditing({ ...editing, galleryImages: next });
                      }}
                      className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const next = editing.galleryImages.filter((_, i) => i !== idx);
                      setEditing({ ...editing, galleryImages: next });
                    }}
                    className="px-3 py-2 rounded border border-error/40 text-error font-label text-label-sm hover:bg-accent-container cursor-pointer whitespace-nowrap"
                  >
                    Xóa ảnh này
                  </button>
                </div>
              </div>
            ))}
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
              {saving ? 'Đang lưu...' : 'Lưu dự án'}
            </button>
          </div>
        </form>
      )}

      {/* Bảng danh sách dự án */}
      <div className="bg-surface rounded-md border border-outline-variant overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low font-label text-label-sm text-on-surface-variant">
                <th className="py-3 px-4">Ảnh</th>
                <th className="py-3 px-4">Tên dự án &amp; Địa điểm</th>
                <th className="py-3 px-4">Danh mục</th>
                <th className="py-3 px-4">Trang chủ</th>
                <th className="py-3 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-body-md">
              {filtered.map((prj) => (
                <tr key={prj.id} className="hover:bg-surface-container-low/60">
                  <td className="py-3 px-4">
                    <ResilientImage
                      src={prj.image}
                      alt={prj.imageAlt}
                      compact
                      className="w-16 h-12 object-cover rounded border border-outline-variant"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-on-surface">{prj.title}</div>
                    <div className="text-label-sm text-on-surface-variant">{prj.location}</div>
                  </td>
                  <td className="py-3 px-4 text-secondary font-label text-label-sm">
                    {prj.category}
                  </td>
                  <td className="py-3 px-4">
                    {prj.featuredOnHome ? (
                      <span className="font-label text-label-sm text-accent">Tiêu biểu</span>
                    ) : (
                      <span className="text-on-surface-variant">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(prj)}
                        className="px-3 py-1.5 rounded border border-outline-variant font-label text-label-sm text-primary hover:bg-surface-container-low cursor-pointer"
                      >
                        Sửa
                      </button>
                      {confirmDeleteId === prj.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => void handleDelete(prj.id)}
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
                          onClick={() => setConfirmDeleteId(prj.id)}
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
