import { useEffect, useState, type FormEvent } from 'react';
import { putAdminCompany } from '../../api/cmsClient';
import { useCms } from '../../context/CmsContext';
import type { CompanyInfo, TeamMember } from '../../types/cms';

export function AdminCompanyTab() {
  const { cms, refreshCms, adminToken } = useCms();
  const [draft, setDraft] = useState<CompanyInfo>(cms.companyInfo);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null,
  );

  // Key personnel quick editor
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [memberName, setMemberName] = useState('');
  const [memberInitials, setMemberInitials] = useState('');
  const [memberRole, setMemberRole] = useState('');
  const [memberBio, setMemberBio] = useState('');
  const [memberAccent, setMemberAccent] = useState(false);

  useEffect(() => {
    setDraft(cms.companyInfo);
  }, [cms.companyInfo]);

  const updateField = <K extends keyof CompanyInfo>(key: K, value: CompanyInfo[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setSaving(true);
    setFeedback(null);
    try {
      await putAdminCompany(adminToken, draft);
      await refreshCms();
      setFeedback({ type: 'success', text: 'Đã cập nhật toàn bộ thông tin công ty lên website.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể lưu thông tin công ty.',
      });
    } finally {
      setSaving(false);
    }
  };

  const openNewMember = () => {
    setEditingMember({ id: '', name: '', initials: '', role: '', bio: '', accent: false });
    setMemberName('');
    setMemberInitials('');
    setMemberRole('');
    setMemberBio('');
    setMemberAccent(false);
  };

  const openEditMember = (m: TeamMember) => {
    setEditingMember(m);
    setMemberName(m.name);
    setMemberInitials(m.initials);
    setMemberRole(m.role);
    setMemberBio(m.bio);
    setMemberAccent(Boolean(m.accent));
  };

  const saveMemberToDraft = async () => {
    if (!memberName.trim() || !memberRole.trim()) return;
    const nextMember: TeamMember = {
      id: editingMember?.id || `tm-${Date.now()}`,
      name: memberName.trim(),
      initials:
        memberInitials.trim().toUpperCase().slice(0, 3) ||
        memberName
          .trim()
          .split(/\s+/)
          .slice(-2)
          .map((w) => w[0])
          .join('')
          .toUpperCase(),
      role: memberRole.trim(),
      bio: memberBio.trim(),
      accent: memberAccent,
    };

    const nextList = editingMember?.id
      ? draft.teamMembers.map((m) => (m.id === editingMember.id ? nextMember : m))
      : [...draft.teamMembers, nextMember];

    const updatedDraft = { ...draft, teamMembers: nextList };
    setDraft(updatedDraft);
    setEditingMember(null);

    if (adminToken) {
      await putAdminCompany(adminToken, updatedDraft);
      await refreshCms();
      setFeedback({ type: 'success', text: 'Đã cập nhật danh sách nhân sự chủ chốt.' });
    }
  };

  const removeMemberFromDraft = async (id: string) => {
    const nextList = draft.teamMembers.filter((m) => m.id !== id);
    const updatedDraft = { ...draft, teamMembers: nextList };
    setDraft(updatedDraft);
    if (adminToken) {
      await putAdminCompany(adminToken, updatedDraft);
      await refreshCms();
      setFeedback({ type: 'success', text: 'Đã xóa nhân sự khỏi danh sách.' });
    }
  };

  return (
    <div className="flex flex-col gap-6">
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

      <form onSubmit={handleSave} className="flex flex-col gap-6">
        {/* Khối 1: Thông tin pháp lý & Liên hệ */}
        <section className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-3">
            <div>
              <h2 className="font-title text-title-lg text-primary">
                Thông tin doanh nghiệp, pháp lý &amp; liên hệ
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Hiển thị đồng bộ ở Header, Footer, Trang Giới thiệu và Trang Liên hệ.
              </p>
            </div>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Tên viết tắt *</span>
              <input
                type="text"
                required
                value={draft.shortName}
                onChange={(e) => updateField('shortName', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm text-on-surface">
                Tên đầy đủ công ty *
              </span>
              <input
                type="text"
                required
                value={draft.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm text-on-surface">Tên tiếng Anh</span>
              <input
                type="text"
                value={draft.englishName}
                onChange={(e) => updateField('englishName', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Khẩu hiệu (Slogan)</span>
              <input
                type="text"
                value={draft.slogan}
                onChange={(e) => updateField('slogan', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Mã số thuế</span>
              <input
                type="text"
                value={draft.taxCode}
                onChange={(e) => updateField('taxCode', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md tabular-nums"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Ngày thành lập</span>
              <input
                type="text"
                value={draft.foundedDate}
                onChange={(e) => updateField('foundedDate', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md tabular-nums"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">
                Người đại diện pháp luật
              </span>
              <input
                type="text"
                value={draft.legalRepresentative}
                onChange={(e) => updateField('legalRepresentative', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Mã phòng thí nghiệm</span>
              <input
                type="text"
                value={draft.labCode}
                onChange={(e) => updateField('labCode', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm text-on-surface">
                Giấy chứng nhận phòng thí nghiệm
              </span>
              <input
                type="text"
                value={draft.labCert}
                onChange={(e) => updateField('labCert', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Hotline / Zalo</span>
              <input
                type="text"
                value={draft.hotline}
                onChange={(e) => updateField('hotline', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md tabular-nums"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Email liên hệ</span>
              <input
                type="email"
                value={draft.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Giờ làm việc</span>
              <input
                type="text"
                value={draft.workingHours}
                onChange={(e) => updateField('workingHours', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-3">
              <span className="font-label text-label-sm text-on-surface">Địa chỉ trụ sở chính</span>
              <input
                type="text"
                value={draft.address}
                onChange={(e) => updateField('address', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-3">
              <span className="font-label text-label-sm text-on-surface">
                Địa chỉ phòng thí nghiệm LAS-XD
              </span>
              <input
                type="text"
                value={draft.labAddress}
                onChange={(e) => updateField('labAddress', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm text-on-surface">Liên kết Zalo</span>
              <input
                type="text"
                value={draft.zaloUrl}
                onChange={(e) => updateField('zaloUrl', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">
                Đường dẫn Hồ sơ năng lực (PDF)
              </span>
              <input
                type="text"
                value={draft.profilePdfUrl}
                onChange={(e) => updateField('profilePdfUrl', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">
                Đường dẫn Công bố năng lực (PDF)
              </span>
              <input
                type="text"
                value={draft.capabilityDisclosurePdfUrl}
                onChange={(e) => updateField('capabilityDisclosurePdfUrl', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm text-on-surface">
                Đường dẫn Quyết định phòng LAS-XD (PDF)
              </span>
              <input
                type="text"
                value={draft.lasDecisionPdfUrl}
                onChange={(e) => updateField('lasDecisionPdfUrl', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm text-on-surface">Liên kết Google Maps</span>
              <input
                type="text"
                value={draft.mapsUrl}
                onChange={(e) => updateField('mapsUrl', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-mono text-mono-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Nhãn bản đồ</span>
              <input
                type="text"
                value={draft.coordinatesLabel}
                onChange={(e) => updateField('coordinatesLabel', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>
          </div>
        </section>

        {/* Khối 2: Nội dung Trang chủ & Giới thiệu */}
        <section className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-4">
          <h2 className="font-title text-title-lg text-primary border-b border-outline-variant pb-3">
            Nội dung Trang chủ, Giới thiệu &amp; Thiết bị
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm text-on-surface">
                Dòng nhãn đầu trang (Hero Badge)
              </span>
              <input
                type="text"
                value={draft.heroBadge}
                onChange={(e) => updateField('heroBadge', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm text-on-surface">
                Tiêu đề lớn Trang chủ (Hero Title)
              </span>
              <input
                type="text"
                value={draft.heroTitle}
                onChange={(e) => updateField('heroTitle', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm text-on-surface">
                Mô tả ngắn Trang chủ (Hero Subtitle)
              </span>
              <textarea
                rows={2}
                value={draft.heroSubtitle}
                onChange={(e) => updateField('heroSubtitle', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">
                Đoạn giới thiệu 1
              </span>
              <textarea
                rows={3}
                value={draft.aboutIntroParagraph1}
                onChange={(e) => updateField('aboutIntroParagraph1', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">
                Đoạn giới thiệu 2
              </span>
              <textarea
                rows={3}
                value={draft.aboutIntroParagraph2}
                onChange={(e) => updateField('aboutIntroParagraph2', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Tầm nhìn</span>
              <textarea
                rows={2}
                value={draft.visionText}
                onChange={(e) => updateField('visionText', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Sứ mệnh</span>
              <textarea
                rows={2}
                value={draft.missionText}
                onChange={(e) => updateField('missionText', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm text-on-surface">Giá trị cốt lõi</span>
              <textarea
                rows={2}
                value={draft.coreValuesText}
                onChange={(e) => updateField('coreValuesText', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">
                Tóm tắt thiết bị hiện trường
              </span>
              <textarea
                rows={2}
                value={draft.fieldEquipmentSummary}
                onChange={(e) => updateField('fieldEquipmentSummary', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">
                Tóm tắt thiết bị phòng LAS-XD
              </span>
              <textarea
                rows={2}
                value={draft.labEquipmentSummary}
                onChange={(e) => updateField('labEquipmentSummary', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-label-sm text-on-surface">
                Danh mục phép thử phòng thí nghiệm
              </span>
              <textarea
                rows={2}
                value={draft.lasTestsSummary}
                onChange={(e) => updateField('lasTestsSummary', e.target.value)}
                className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
              />
            </label>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              {saving ? 'Đang lưu...' : 'Lưu toàn bộ thông tin công ty'}
            </button>
          </div>
        </section>
      </form>

      {/* Khối 3: Quản lý Nhân sự chủ chốt (CRUD) */}
      <section className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-3">
          <div>
            <h2 className="font-title text-title-lg text-primary">
              Ban lãnh đạo &amp; Kỹ sư chủ chốt
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Thêm, sửa hoặc xóa nhân sự hiển thị tại trang Giới thiệu &amp; Dịch vụ.
            </p>
          </div>
          <button
            type="button"
            onClick={openNewMember}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-accent text-on-accent font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            <span>Thêm nhân sự</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {draft.teamMembers.map((member) => (
            <div
              key={member.id}
              className="rounded-md border border-outline-variant p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="font-title text-title-md text-on-surface">{member.name}</div>
                <div className="font-label text-label-sm text-secondary">{member.role}</div>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  {member.bio}
                </p>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => openEditMember(member)}
                  className="px-3 py-1 rounded border border-outline-variant font-label text-label-sm text-primary hover:bg-surface-container-low cursor-pointer"
                >
                  Sửa
                </button>
                <button
                  type="button"
                  onClick={() => void removeMemberFromDraft(member.id)}
                  className="px-3 py-1 rounded border border-error/40 font-label text-label-sm text-error hover:bg-accent-container cursor-pointer"
                >
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>

        {editingMember && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Chỉnh sửa nhân sự"
            className="fixed inset-0 z-50 bg-on-surface/60 flex items-center justify-center p-4"
          >
            <div className="bg-surface rounded-lg border border-outline-variant shadow-xl max-w-lg w-full p-6 flex flex-col gap-4">
              <h3 className="font-title text-title-lg text-primary">
                {editingMember.id ? 'Cập nhật nhân sự' : 'Thêm nhân sự mới'}
              </h3>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Họ và tên *</span>
                <input
                  type="text"
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                  className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Chữ viết tắt</span>
                  <input
                    type="text"
                    maxLength={3}
                    value={memberInitials}
                    onChange={(e) => setMemberInitials(e.target.value)}
                    placeholder="VD: LT"
                    className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
                  />
                </label>
                <label className="flex items-center gap-2 pt-6">
                  <input
                    type="checkbox"
                    checked={memberAccent}
                    onChange={(e) => setMemberAccent(e.target.checked)}
                  />
                  <span className="font-label text-label-sm">Màu nhấn đỏ</span>
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Chức vụ / Chứng chỉ *</span>
                <input
                  type="text"
                  value={memberRole}
                  onChange={(e) => setMemberRole(e.target.value)}
                  className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Mô tả chuyên môn</span>
                <textarea
                  rows={3}
                  value={memberBio}
                  onChange={(e) => setMemberBio(e.target.value)}
                  className="px-3 py-2 rounded border border-outline-variant bg-surface font-body text-body-md"
                />
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingMember(null)}
                  className="px-4 py-2 rounded border border-outline-variant font-label text-label-sm cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={() => void saveMemberToDraft()}
                  className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-sm cursor-pointer"
                >
                  Lưu nhân sự
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
