
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";

import {
  loginUser,
  registerUser,
  getUserProfile,
  getOrganizationContext,
} from "../services/auth.service";

// Types
interface User {
  userId: string;
  name: string;
  email: string;
}

interface Organization {
  organizationId: string;
  organizationName: string;
  organizationMode: string;
  plan: string;
}

interface Membership {
  membershipId: string;
  userId: string;
  role: string;
  permissions: string[];
  departmentId: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  organizationName: string;
  organizationMode: "company" | "personal";
}

interface AuthContextType {
  user: User | null;
  organization: Organization | null;
  membership: Membership | null;
  accessToken: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<unknown>;
  register: (userData: RegisterData) => Promise<unknown>;
  logout: () => void;
  loadUser: () => Promise<boolean>;
}

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [membership, setMembership] = useState<Membership | null>(null);

  const [accessToken, setAccessToken] = useState<string | null>(
    () => localStorage.getItem("accessToken")
  );

  const [loading, setLoading] = useState(true);

  // Logout
  const logout = useCallback(() => {
    localStorage.removeItem("accessToken");

    setAccessToken(null);
    setUser(null);
    setOrganization(null);
    setMembership(null);
  }, []);

  // Load logged-in user details
  const loadUser = useCallback(async (): Promise<boolean> => {
    try {
      const [profileResponse, contextResponse] = await Promise.all([
        getUserProfile(),
        getOrganizationContext(),
      ]);

      setUser(profileResponse.user);
      setOrganization(contextResponse.organization);
      setMembership(contextResponse.membership);

      return true;
    } catch (error) {
      console.error("Load User Error:", error);
      logout();
      return false;
    }
  }, [logout]);

  // Login
  const login = async (credentials: LoginCredentials) => {
    const response = await loginUser(credentials);

    const token = response.accessToken;

    if (!token) {
      throw new Error("Access token not received from server");
    }

    localStorage.setItem("accessToken", token);
    setAccessToken(token);

    setUser(response.user);

    const loaded = await loadUser();

    if (!loaded) {
      throw new Error("Unable to load user profile");
    }

    return response;
  };

  // Register
  const register = async (userData: RegisterData) => {
    const response = await registerUser(userData);
    return response;
  };

  // Initialize authentication on application start
  useEffect(() => {
    const initializeAuth = async () => {
      if (accessToken) {
        await loadUser();
      }

      setLoading(false);
    };

    initializeAuth();
  }, [loadUser]);

  const value: AuthContextType = {
    user,
    organization,
    membership,
    accessToken,
    loading,
    isAuthenticated: Boolean(accessToken && user),
    login,
    register,
    logout,
    loadUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom Auth Hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
