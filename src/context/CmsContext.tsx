import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { createDefaultPublicCmsData } from '../../server/defaultCms';
import {
  fetchAdminAuthStatus,
  fetchAdminInquiries,
  fetchPublicCms,
} from '../api/cmsClient';
import type { AdminAuthStatus, ContactInquiry, PublicCmsData } from '../types/cms';

interface CmsContextValue {
  cms: PublicCmsData;
  loading: boolean;
  refreshCms: () => Promise<void>;
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
  authStatus: AdminAuthStatus | null;
  refreshAuthStatus: (overrideToken?: string | null) => Promise<AdminAuthStatus>;
  inquiries: ContactInquiry[];
  inquiriesLoading: boolean;
  refreshInquiries: (overrideToken?: string | null) => Promise<void>;
  logoutAdmin: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [cms, setCms] = useState<PublicCmsData>(() => createDefaultPublicCmsData());
  const [loading, setLoading] = useState<boolean>(true);
  // Session token kept strictly in JS/React memory (never localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AdminAuthStatus | null>(null);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState<boolean>(false);

  const refreshCms = useCallback(async () => {
    try {
      const next = await fetchPublicCms();
      setCms(next);
    } catch {
      // Keep current/default data if offline or server busy
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshAuthStatus = useCallback(
    async (overrideToken?: string | null) => {
      const tokenToUse = overrideToken !== undefined ? overrideToken : adminToken;
      const status = await fetchAdminAuthStatus(tokenToUse);
      setAuthStatus(status);
      if (tokenToUse && !status.authenticated) {
        setAdminToken(null);
        setInquiries([]);
      }
      return status;
    },
    [adminToken],
  );

  const refreshInquiries = useCallback(
    async (overrideToken?: string | null) => {
      const tokenToUse = overrideToken !== undefined ? overrideToken : adminToken;
      if (!tokenToUse) {
        setInquiries([]);
        return;
      }
      setInquiriesLoading(true);
      try {
        const list = await fetchAdminInquiries(tokenToUse);
        setInquiries(list);
      } catch (err) {
        if (err instanceof Error && err.message.includes('xác thực')) {
          setAdminToken(null);
        }
        throw err;
      } finally {
        setInquiriesLoading(false);
      }
    },
    [adminToken],
  );

  const logoutAdmin = useCallback(() => {
    setAdminToken(null);
    setInquiries([]);
    setAuthStatus((prev) => (prev ? { ...prev, authenticated: false } : null));
  }, []);

  useEffect(() => {
    void refreshCms();
  }, [refreshCms]);

  return (
    <CmsContext.Provider
      value={{
        cms,
        loading,
        refreshCms,
        adminToken,
        setAdminToken,
        authStatus,
        refreshAuthStatus,
        inquiries,
        inquiriesLoading,
        refreshInquiries,
        logoutAdmin,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used inside CmsProvider');
  }
  return ctx;
}
