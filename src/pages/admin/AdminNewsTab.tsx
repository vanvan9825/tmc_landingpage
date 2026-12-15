import { useState, type FormEvent } from 'react';
import { deleteAdminNews, postAdminNews, putAdminNews } from '../../api/cmsClient';
import { ResilientImage } from '../../components/ResilientImage';
import { useCms } from '../../context/CmsContext';
import type { NewsArticle } from '../../types/cms';
import { ImagePickerField } from './ImagePickerField';

interface NewsDraft {
  id: string | null;
  slug: string;
  title: string;
  category: string;
  date: string;
  featured: boolean;
  image: string;
  imageAlt: string;
  summary: string;
  paragraphsText: string;
  subheading: string;
  secondaryParagraphsText: string;
}

const DEFAULT_CATEGORIES = [
  'Hoạt động công ty',
  'Dự án thi công',
  'Tiêu chuẩn & Kỹ thuật',
  'Thông báo công ty',
];

export function AdminNewsTab() {
  const { cms, refreshCms, adminToken } = useCms();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<NewsDraft | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null,
  );

  const filtered = cms.news.filter((a) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q)
    );
  });

  const openCreate = () => {
    setEditing({
      id: null,
      slug: '',
      title: '',
      category: 'Hoạt động công ty',
      date: new Date().toISOString().slice(0, 10),
      featured: false,
      image: cms.siteSlots.newsBanner,
      imageAlt: '',
      summary: '',
      paragraphsText: '',
      subheading: '',
      secondaryParagraphsText: '',
    });
    setFeedback(null);
  };

  const openEdit = (article: NewsArticle) => {
    setEditing({
      id: article.id,
      slug: article.slug,
      title: article.title,
      category: article.category,
      date: article.date,
      featured: Boolean(article.featured),
      image: article.image,
      imageAlt: article.imageAlt,
      summary: article.summary,
      paragraphsText: article.paragraphs.join('\n\n'),
      subheading: article.subheading,
      secondaryParagraphsText: article.secondaryParagraphs.join('\n\n'),
    });
    setFeedback(null);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken || !editing) return;
    setSaving(true);
    setFeedback(null);

    const splitParagraphs = (raw: string) =>
      raw
        .split(/\n{2,}|\n/)
        .map((p) => p.trim())
        .filter(Boolean);

    const payload = {
      slug: editing.slug.trim(),
      title: editing.title.trim(),
      category: editing.category.trim() || 'Hoạt động công ty',
      date: editing.date.trim() || new Date().toISOString().slice(0, 10),
      featured: editing.featured,
      image: editing.image.trim(),
      imageAlt: editing.imageAlt.trim() || editing.title.trim(),
      summary: editing.summary.trim(),
      paragraphs: splitParagraphs(editing.paragraphsText),
      subheading: editing.subheading.trim(),
      secondaryParagraphs: splitParagraphs(editing.secondaryParagraphsText),
      supportingImages: [],
      relatedSlugs: [],
    };

    try {
      if (editing.id) {
        await putAdminNews(adminToken, editing.id, payload);
        setFeedback({ type: 'success', text: 'Đã cập nhật bài viết tin tức.' });
      } else {
        await postAdminNews(adminToken, payload);
        setFeedback({ type: 'success', text: 'Đã đăng bài viết tin tức mới.' });
      }
      await refreshCms();
      setEditing(null);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể lưu bài viết.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!adminToken) return;
    setSaving(true);
    try {
      await deleteAdminNews(adminToken, id);
      setConfirmDeleteId(null);
      await refreshCms();
      setFeedback({ type: 'success', text: 'Đã xóa bài viết.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể xóa bài viết.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-surface rounded-md border border-outline-variant p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-title text-title-lg text-on-surface">
            Quản lý Tin tức &amp; Hoạt động ({cms.news.length})
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Đăng bài viết mới, chỉnh sửa nội dung, chọn bài tiêu biểu hoặc xóa bài cũ.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm tiêu đề, chuyên mục..."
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
            <span>Đăng bài viết mới</span>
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
              {editing.id ? 'Chỉnh sửa bài viết' : 'Đăng bài viết mới'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-3 py-1.5 rounded border border-outline-variant font-label text-label-sm cursor-pointer"
            >
              Đóng
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1 md:col-span-3">
              <span className="font-label text-label-sm">Tiêu đề bài viết *</span>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Chuyên mục *</span>
              <input
                type="text"
                required
                list="news-category-list"
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
              <datalist id="news-category-list">
                {DEFAULT_CATEGORIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm">Ngày đăng</span>
              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md tabular-nums"
              />
            </label>

            <label className="flex items-center gap-2 pt-5">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              <span className="font-label text-label-sm text-on-surface">
                Đặt làm bài viết tiêu biểu
              </span>
            </label>
          </div>

          <ImagePickerField
            label="Ảnh đại diện bài viết"
            value={editing.image}
            onChange={(url) => setEditing({ ...editing, image: url })}
          />

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">Tóm tắt ngắn *</span>
            <textarea
              rows={2}
              required
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">
              Nội dung chính (mỗi dòng là một đoạn văn)
            </span>
            <textarea
              rows={4}
              value={editing.paragraphsText}
              onChange={(e) => setEditing({ ...editing, paragraphsText: e.target.value })}
              className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">Tiêu đề mục phụ (tùy chọn)</span>
            <input
              type="text"
              value={editing.subheading}
              onChange={(e) => setEditing({ ...editing, subheading: e.target.value })}
              className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm">Nội dung mục phụ</span>
            <textarea
              rows={3}
              value={editing.secondaryParagraphsText}
              onChange={(e) =>
                setEditing({ ...editing, secondaryParagraphsText: e.target.value })
              }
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
              {saving ? 'Đang lưu...' : 'Lưu bài viết'}
            </button>
          </div>
        </form>
      )}

      {/* Bảng tin tức */}
      <div className="bg-surface rounded-md border border-outline-variant overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low font-label text-label-sm text-on-surface-variant">
                <th className="py-3 px-4">Ảnh</th>
                <th className="py-3 px-4">Tiêu đề</th>
                <th className="py-3 px-4">Chuyên mục</th>
                <th className="py-3 px-4">Ngày đăng</th>
                <th className="py-3 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-body-md">
              {filtered.map((article) => (
                <tr key={article.id} className="hover:bg-surface-container-low/60">
                  <td className="py-3 px-4">
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt}
                      compact
                      className="w-16 h-12 object-cover rounded border border-outline-variant"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-on-surface">{article.title}</div>
                    {article.featured && (
                      <span className="font-label text-label-sm text-accent">Bài viết tiêu biểu</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-secondary font-label text-label-sm">
                    {article.category}
                  </td>
                  <td className="py-3 px-4 font-mono text-mono-md text-on-surface-variant tabular-nums">
                    {article.date}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(article)}
                        className="px-3 py-1.5 rounded border border-outline-variant font-label text-label-sm text-primary hover:bg-surface-container-low cursor-pointer"
                      >
                        Sửa
                      </button>
                      {confirmDeleteId === article.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => void handleDelete(article.id)}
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
                          onClick={() => setConfirmDeleteId(article.id)}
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
