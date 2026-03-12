"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

const ACTIVE_ORGANIZATION_ID = "activeOrganizationId";

type MockAssignment = {
  areaId: string;
};

type MockDepartment = {
  id: string;
  name: string;
};

type MockUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  avatarUrl: string | null;
  useInitials: boolean;
  initialsBackgroundColor: string | null;
  assignedAreas: MockAssignment[];
  departments: MockDepartment[];
  departmentIds: string[];
  isWholeOrganization: boolean;
};

type OrganizationUser = Partial<MockUser>;

type MockOrganizationWithRole = {
  organization: {
    id: string;
    name: string;
    status: "ACTIVE" | "INACTIVE";
  };
  role: string;
};

interface AuthContextType {
  user: MockUser | null;
  setUser: (user: OrganizationUser) => void;
  updateUserAssignments: (activeOrganizationId: string, userId: string) => Promise<void>;
  organizations: MockOrganizationWithRole[] | null;
  activeOrganizationId: string | null;
  setActiveOrganizationId: (organizationId: string | null) => void;
  activeOrganization: MockOrganizationWithRole | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  refreshAuth: () => Promise<void>;
  userAreasIds: string[] | null;
  isWholeOrganization: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_ORGANIZATIONS: MockOrganizationWithRole[] = [
  {
    organization: {
      id: "org-1",
      name: "Nutria HQ",
      status: "ACTIVE",
    },
    role: "ADMIN",
  },
  {
    organization: {
      id: "org-2",
      name: "Nutria South",
      status: "ACTIVE",
    },
    role: "MANAGER",
  },
];

const MOCK_USER: MockUser = {
  id: "user-1",
  email: "mock.user@lanutria.local",
  name: "Mock User",
  phone: "",
  avatarUrl: null,
  useInitials: true,
  initialsBackgroundColor: "#0f766e",
  assignedAreas: [{ areaId: "area-1" }, { areaId: "area-2" }],
  departments: [
    { id: "dep-1", name: "Operations" },
    { id: "dep-2", name: "Customer Success" },
  ],
  departmentIds: ["dep-1", "dep-2"],
  isWholeOrganization: false,
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const mockAuthService = {
  async getSession() {
    await delay(120);
    return {
      authenticated: true,
      user: MOCK_USER,
      organizations: MOCK_ORGANIZATIONS,
    };
  },
  async getUserAssignments(activeOrganizationId: string) {
    await delay(80);
    if (activeOrganizationId === "org-2") {
      return [{ areaId: "area-3" }];
    }
    return [{ areaId: "area-1" }, { areaId: "area-2" }];
  },
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUserState] = useState<MockUser | null>(null);
  const [organizations, setOrganizations] = useState<MockOrganizationWithRole[] | null>(null);
  const [activeOrganizationId, setActiveOrganizationIdState] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isWholeOrganization = user?.isWholeOrganization ?? false;

  const userAreasIds = useMemo(() => {
    if (!user || user.isWholeOrganization) return null;
    return user.assignedAreas.map((assignment) => assignment.areaId);
  }, [user]);

  const activeOrganization =
    organizations?.find((org) => org.organization.id === activeOrganizationId) || null;

  const setUser = (nextUser: OrganizationUser) => {
    setUserState((prevUser) => {
      if (!prevUser) return { ...MOCK_USER, ...nextUser };
      return { ...prevUser, ...nextUser };
    });
  };

  const setActiveOrganizationId = (organizationId: string | null) => {
    setActiveOrganizationIdState(organizationId);

    if (organizationId) {
      localStorage.setItem(ACTIVE_ORGANIZATION_ID, organizationId);
    } else {
      localStorage.removeItem(ACTIVE_ORGANIZATION_ID);
    }
  };

  const updateUserAssignments = async (organizationId: string, userId: string) => {
    setUserState((prevUser) => {
      if (!prevUser || prevUser.id !== userId) return prevUser;
      return prevUser;
    });

    const assignedAreas = await mockAuthService.getUserAssignments(organizationId);

    setUserState((prevUser) => {
      if (!prevUser || prevUser.id !== userId) return prevUser;
      return {
        ...prevUser,
        assignedAreas,
      };
    });
  };

  const refreshAuth = async () => {
    try {
      setIsLoading(true);
      const session = await mockAuthService.getSession();

      if (!session.authenticated) {
        setUserState(null);
        setOrganizations(null);
        setActiveOrganizationIdState(null);
        setIsAuthenticated(false);
        localStorage.removeItem(ACTIVE_ORGANIZATION_ID);
        setError(null);
        return;
      }

      setUserState(session.user);
      setOrganizations(session.organizations);
      setIsAuthenticated(true);
      setError(null);

      const savedOrganizationId = localStorage.getItem(ACTIVE_ORGANIZATION_ID);
      const fallbackOrganizationId =
        session.organizations.find((org) => org.organization.status === "ACTIVE")?.organization.id ||
        session.organizations[0]?.organization.id ||
        null;

      const hasSavedOrganization = savedOrganizationId
        ? session.organizations.some((org) => org.organization.id === savedOrganizationId)
        : false;

      setActiveOrganizationIdState(
        hasSavedOrganization ? savedOrganizationId : fallbackOrganizationId
      );
    } catch (err) {
      console.error("Failed to load mock auth session:", err);
      setError("Could not load authentication details. Please try again.");
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        updateUserAssignments,
        organizations,
        activeOrganizationId,
        setActiveOrganizationId,
        activeOrganization,
        isAuthenticated,
        isLoading,
        error,
        refreshAuth,
        userAreasIds,
        isWholeOrganization,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
