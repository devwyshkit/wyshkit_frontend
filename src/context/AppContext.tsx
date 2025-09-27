import { createContext, useContext, useReducer, ReactNode } from 'react';

// Global State Types
interface AppState {
  user: {
    isAuthenticated: boolean;
    profile: UserProfile | null;
  };
  loading: {
    global: boolean;
    components: Record<string, boolean>;
  };
  error: {
    global: string | null;
    components: Record<string, string | null>;
  };
  cache: {
    data: Record<string, any>;
    timestamps: Record<string, number>;
  };
}

interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'seller' | 'kam' | 'admin';
  avatar?: string;
}

// Action Types
type AppAction =
  | { type: 'SET_USER'; payload: UserProfile }
  | { type: 'CLEAR_USER' }
  | { type: 'SET_LOADING'; payload: { key: string; loading: boolean } }
  | { type: 'SET_ERROR'; payload: { key: string; error: string | null } }
  | { type: 'SET_CACHE'; payload: { key: string; data: any } }
  | { type: 'CLEAR_CACHE'; payload: string };

// Initial State
const initialState: AppState = {
  user: {
    isAuthenticated: false,
    profile: null
  },
  loading: {
    global: false,
    components: {}
  },
  error: {
    global: null,
    components: {}
  },
  cache: {
    data: {},
    timestamps: {}
  }
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: {
          isAuthenticated: true,
          profile: action.payload
        }
      };
      
    case 'CLEAR_USER':
      return {
        ...state,
        user: {
          isAuthenticated: false,
          profile: null
        }
      };
      
    case 'SET_LOADING':
      return {
        ...state,
        loading: {
          ...state.loading,
          [action.payload.key]: action.payload.loading,
          global: action.payload.loading
        }
      };
      
    case 'SET_ERROR':
      return {
        ...state,
        error: {
          ...state.error,
          [action.payload.key]: action.payload.error,
          global: action.payload.error
        }
      };
      
    case 'SET_CACHE':
      return {
        ...state,
        cache: {
          data: {
            ...state.cache.data,
            [action.payload.key]: action.payload.data
          },
          timestamps: {
            ...state.cache.timestamps,
            [action.payload.key]: Date.now()
          }
        }
      };
      
    case 'CLEAR_CACHE':
      const newCache = { ...state.cache.data };
      const newTimestamps = { ...state.cache.timestamps };
      delete newCache[action.payload];
      delete newTimestamps[action.payload];
      
      return {
        ...state,
        cache: {
          data: newCache,
          timestamps: newTimestamps
        }
      };
      
    default:
      return state;
  }
}

// Context
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

// Provider
export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Hook
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export default AppProvider;
