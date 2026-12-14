import { useState } from 'react';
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
      item.location.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const selected: ContactInquiry | undefined =
    filtered.find((i) => i.id === selectedId) ?? inquiries.find((i) => i.id === selectedId);

  const openDetail = (item: ContactInquiry) => {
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
    <div className="flex flex-col gap-6">
      {/* Thanh lọc và tìm kiếm */}
      <div className="bg-surface rounded-md border border-outline-variant p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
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
                className={`px-3.5 py-1.5 rounded font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer ${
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

        <div className="flex items-center gap-2">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tên, SĐT, email, địa điểm..."
            className="w-full md:w-72 px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:border-secondary focus:outline-none"
          />
          <button
            type="button"
            onClick={() => void refreshInquiries()}
            disabled={inquiriesLoading}
            className="px-3 py-2 rounded border border-outline-variant bg-surface hover:bg-surface-container-low font-label text-label-sm text-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            Làm mới
          </button>
        </div>
      </div>

      {/* Bảng + Chi tiết */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-surface rounded-md border border-outline-variant overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-10 text-center font-body text-body-md text-on-surface-variant">
              Không có yêu cầu liên hệ nào phù hợp bộ lọc.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container-low font-label text-label-sm text-on-surface-variant">
                    <th className="py-3 px-4">Khách hàng</th>
                    <th className="py-3 px-4">Dịch vụ</th>
                    <th className="py-3 px-4">Trạng thái</th>
                    <th className="py-3 px-4 text-right">Ngày gửi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant font-body text-body-md">
                  {filtered.map((item) => {
                    const isRowSelected = selected?.id === item.id;
                    return (
                      <tr
                        key={item.id}
                        onClick={() => openDetail(item)}
                        className={`cursor-pointer transition-colors ${
                          isRowSelected
                            ? 'bg-primary-container/40'
                            : 'hover:bg-surface-container-low/70'
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="font-medium text-on-surface">{item.fullName}</div>
                          <div className="text-on-surface-variant tabular-nums text-label-sm">
                            {item.phone}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-on-surface-variant">{item.service}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`font-label text-label-sm ${
                              item.status === 'Mới'
                                ? 'text-accent'
                                : item.status === 'Đang xử lý'
                                  ? 'text-secondary'
                                  : 'text-success'
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-mono-md text-on-surface-variant tabular-nums">
                          {new Date(item.createdAt).toLocaleDateString('vi-VN')}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Chi tiết xử lý */}
        <div className="lg:col-span-5 bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-4">
          {!selected ? (
            <div className="py-10 text-center font-body text-body-md text-on-surface-variant">
              Chọn một yêu cầu bên trái để xem chi tiết nội dung khách hàng gửi và cập nhật trạng thái xử lý.
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between gap-3 border-b border-outline-variant pb-4">
                <div>
                  <span className="font-mono text-mono-md text-secondary">
                    {selected.sourcePage} · {new Date(selected.createdAt).toLocaleString('vi-VN')}
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface mt-0.5">
                    {selected.fullName}
                  </h3>
                </div>
                {confirmDeleteId === selected.id ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleDelete(selected.id)}
                      className="px-3 py-1.5 rounded bg-error text-on-error font-label text-label-sm cursor-pointer whitespace-nowrap"
                    >
                      Xác nhận xóa
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-3 py-1.5 rounded border border-outline-variant font-label text-label-sm cursor-pointer whitespace-nowrap"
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
                    Xóa
                  </button>
                )}
              </div>

              <dl className="grid grid-cols-1 gap-2.5 font-body text-body-md">
                <div>
                  <dt className="font-label text-label-sm text-on-surface-variant">Số điện thoại</dt>
                  <dd className="text-on-surface tabular-nums">{selected.phone}</dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-on-surface-variant">Email</dt>
                  <dd className="text-on-surface">{selected.email}</dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-on-surface-variant">
                    Dịch vụ quan tâm
                  </dt>
                  <dd className="text-primary font-medium">{selected.service}</dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-on-surface-variant">
                    Địa điểm công trình
                  </dt>
                  <dd className="text-on-surface">{selected.location || 'Không cung cấp'}</dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-on-surface-variant">
                    Nội dung yêu cầu
                  </dt>
                  <dd className="text-on-surface bg-surface-container-low rounded p-3 mt-1 whitespace-pre-wrap">
                    {selected.message}
                  </dd>
                </div>
              </dl>

              <div className="pt-3 border-t border-outline-variant flex flex-col gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface">
                    Trạng thái xử lý
                  </span>
                  <select
                    value={statusDraft}
                    onChange={(e) => setStatusDraft(e.target.value as InquiryStatus)}
                    className="px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md"
                  >
                    <option value="Mới">Mới</option>
                    <option value="Đang xử lý">Đang xử lý</option>
                    <option value="Đã phản hồi">Đã phản hồi</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface">
                    Ghi chú nội bộ
                  </span>
                  <textarea
                    rows={3}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Ghi chú phương án báo giá, người phụ trách..."
                    className="px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md"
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
