import { useEffect, useState } from 'react';
import { deleteAdminInquiry, patchAdminInquiry } from '../../api/cmsClient';
import { useCms } from '../../context/CmsContext';
import type { ContactInquiry, InquiryStatus } from '../../types/cms';

const STATUS_FILTERS: ReadonlyArray<'Tất cả' | InquiryStatus> = [
  'Tất cả',
  'Mới',
  'Đang xử lý',
  'Đã phản hồi',
];

export function AdminInquiriesTab() {
  const { inquiries, inquiriesLoading, refreshInquiries, adminToken } = useCms();
  const [statusFilter, setStatusFilter] = useState<'Tất cả' | InquiryStatus>('Tất cả');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [statusDraft, setStatusDraft] = useState<InquiryStatus>('Mới');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');

  const filtered = inquiries.filter((item) => {
    const matchesStatus = statusFilter === 'Tất cả' || item.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.fullName.toLowerCase().includes(q) ||
      item.phone.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.service.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const selected: ContactInquiry | undefined =
    filtered.find((i) => i.id === selectedId) ?? filtered[0];

  useEffect(() => {
    if (selected) {
      setStatusDraft(selected.status);
      setNoteDraft(selected.adminNote);
      setConfirmDeleteId(null);
      setFeedback('');
    }
  }, [selected?.id]);

  const selectItem = (item: ContactInquiry) => {
    setSelectedId(item.id);
    setStatusDraft(item.status);
    setNoteDraft(item.adminNote);
    setConfirmDeleteId(null);
    setFeedback('');
  };

  const handleSaveUpdate = async () => {
    if (!adminToken || !selected) return;
    setBusy(true);
    setFeedback('');
    try {
      await patchAdminInquiry(adminToken, selected.id, {
        status: statusDraft,
        adminNote: noteDraft,
      });
      await refreshInquiries();
      setFeedback('Đã lưu trạng thái xử lý yêu cầu.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Cập nhật thất bại.');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!adminToken) return;
    setBusy(true);
    try {
      await deleteAdminInquiry(adminToken, id);
      if (selectedId === id) setSelectedId(null);
      setConfirmDeleteId(null);
      await refreshInquiries();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 min-w-0">
      {/* Thanh lọc và tìm kiếm */}
      <div className="bg-surface rounded-md border border-outline-variant p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4 min-w-0">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {STATUS_FILTERS.map((st) => {
            const count =
              st === 'Tất cả'
                ? inquiries.length
                : inquiries.filter((i) => i.status === st).length;
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-1.5 rounded font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-primary border border-outline-variant'
                }`}
              >
                {st} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 w-full xl:w-auto min-w-0">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tên, SĐT, email, nội dung..."
            className="flex-1 min-w-0 xl:w-72 px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:outline-none"
          />
          <button
            type="button"
            onClick={() => void refreshInquiries()}
            disabled={inquiriesLoading}
            className="px-3.5 py-2 rounded border border-outline-variant bg-surface hover:bg-surface-container-low font-label text-label-sm text-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            {inquiriesLoading ? 'Đang tải...' : 'Làm mới'}
          </button>
        </div>
      </div>

      {/* Bố cục Danh sách bên trái + Chi tiết xử lý bên phải (chống tràn chữ dài) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start min-w-0">
        {/* Danh sách yêu cầu */}
        <div className="xl:col-span-6 min-w-0 bg-surface rounded-md border border-outline-variant overflow-hidden">
          <div className="px-4 py-3 border-b border-outline-variant bg-surface-container-low flex items-center justify-between gap-2">
            <span className="font-label text-label-sm text-on-surface-variant">
              Danh sách yêu cầu ({filtered.length})
            </span>
            <span className="font-mono text-mono-md text-on-surface-variant">
              Chọn dòng để xem chi tiết
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="p-10 text-center font-body text-body-md text-on-surface-variant">
              Không có yêu cầu liên hệ nào phù hợp bộ lọc.
            </div>
          ) : (
            <ul className="divide-y divide-outline-variant">
              {filtered.map((item) => {
                const isRowSelected = selected?.id === item.id;
                return (
                  <li key={item.id} className="min-w-0">
                    <button
                      type="button"
                      onClick={() => selectItem(item)}
                      className={`w-full text-left p-4 flex flex-col gap-1.5 transition-colors cursor-pointer min-w-0 ${
                        isRowSelected
                          ? 'bg-primary-container/35'
                          : 'hover:bg-surface-container-low/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 min-w-0">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-title text-title-md text-on-surface truncate">
                            {item.fullName}
                          </span>
                          <span className="font-mono text-mono-md text-on-surface-variant tabular-nums shrink-0">
                            · {item.phone}
                          </span>
                        </div>
                        <span
                          className={`font-label text-label-sm whitespace-nowrap shrink-0 ${
                            item.status === 'Mới'
                              ? 'text-accent'
                              : item.status === 'Đang xử lý'
                                ? 'text-secondary'
                                : 'text-success'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 min-w-0">
                        <span className="font-label text-label-sm text-primary truncate">
                          {item.service}
                        </span>
                        <span className="font-mono text-mono-md text-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
                          {new Date(item.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>

                      <p className="font-body text-body-md text-on-surface-variant truncate">
                        {item.message}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Chi tiết xử lý yêu cầu */}
        <div className="xl:col-span-6 min-w-0 bg-surface rounded-md border border-outline-variant p-5 md:p-6 flex flex-col gap-5">
          {!selected ? (
            <div className="py-12 text-center font-body text-body-md text-on-surface-variant">
              Chưa có yêu cầu liên hệ nào được chọn để hiển thị chi tiết.
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-outline-variant pb-4 min-w-0">
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-mono-md text-secondary break-words">
                    {selected.sourcePage} · {new Date(selected.createdAt).toLocaleString('vi-VN')}
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface mt-1 break-words">
                    {selected.fullName}
                  </h3>
                </div>

                {confirmDeleteId === selected.id ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleDelete(selected.id)}
                      className="px-3 py-1.5 rounded bg-error text-on-error font-label text-label-sm cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Xác nhận xóa
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-3 py-1.5 rounded border border-outline-variant font-label text-label-sm cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Hủy
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(selected.id)}
                    className="px-3 py-1.5 rounded border border-error/40 text-error font-label text-label-sm hover:bg-accent-container cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Xóa yêu cầu
                  </button>
                )}
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-body text-body-md min-w-0">
                <div className="min-w-0">
                  <dt className="font-label text-label-sm text-on-surface-variant">Số điện thoại</dt>
                  <dd className="text-on-surface tabular-nums mt-0.5 break-words">
                    <a href={`tel:${selected.phone}`} className="text-primary hover:underline">
                      {selected.phone}
                    </a>
                  </dd>
                </div>

                <div className="min-w-0">
                  <dt className="font-label text-label-sm text-on-surface-variant">Email</dt>
                  <dd className="text-on-surface mt-0.5 break-all">
                    <a href={`mailto:${selected.email}`} className="text-primary hover:underline">
                      {selected.email}
                    </a>
                  </dd>
                </div>

                <div className="min-w-0 sm:col-span-2">
                  <dt className="font-label text-label-sm text-on-surface-variant">
                    Dịch vụ quan tâm
                  </dt>
                  <dd className="text-primary font-medium mt-0.5 break-words">
                    {selected.service}
                  </dd>
                </div>

                <div className="min-w-0 sm:col-span-2">
                  <dt className="font-label text-label-sm text-on-surface-variant">
                    Địa điểm công trình
                  </dt>
                  <dd className="text-on-surface mt-0.5 break-words">
                    {selected.location || 'Không cung cấp'}
                  </dd>
                </div>

                <div className="min-w-0 sm:col-span-2">
                  <dt className="font-label text-label-sm text-on-surface-variant">
                    Nội dung yêu cầu khách hàng gửi
                  </dt>
                  <dd className="mt-1.5 rounded border border-outline-variant/60 bg-surface-container-low p-4 text-on-surface whitespace-pre-wrap break-words [overflow-wrap:anywhere] max-h-64 overflow-y-auto">
                    {selected.message}
                  </dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-outline-variant flex flex-col gap-3 min-w-0">
                <label className="flex flex-col gap-1 min-w-0">
                  <span className="font-label text-label-sm text-on-surface">
                    Trạng thái xử lý
                  </span>
                  <select
                    value={statusDraft}
                    onChange={(e) => setStatusDraft(e.target.value as InquiryStatus)}
                    className="w-full min-w-0 px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md"
                  >
                    <option value="Mới">Mới</option>
                    <option value="Đang xử lý">Đang xử lý</option>
                    <option value="Đã phản hồi">Đã phản hồi</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1 min-w-0">
                  <span className="font-label text-label-sm text-on-surface">
                    Ghi chú nội bộ
                  </span>
                  <textarea
                    rows={3}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Ghi chú phương án báo giá, người phụ trách..."
                    className="w-full min-w-0 px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md"
                  />
                </label>

                {feedback && (
                  <div className="font-body text-body-md text-primary">{feedback}</div>
                )}

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleSaveUpdate()}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  {busy ? 'Đang lưu...' : 'Lưu cập nhật'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
