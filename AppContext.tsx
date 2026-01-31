import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Listing, UserType, ViewState } from '../types';
import { MOCK_USER, MOCK_LISTINGS } from '../constants';

interface AppContextType {
  user: User | null;
  listings: Listing[];
  currentView: ViewState;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  upgradeToPremium: () => Promise<void>;
  navigate: (view: ViewState) => void;
  selectedListing: Listing | null;
  selectListing: (listing: Listing | null) => void;
  isLoading: boolean;
  isCommunityPaid: boolean;
  setCommunityPaid: (val: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('casa_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [listings] = useState<Listing[]>(MOCK_LISTINGS);
  const [currentView, setCurrentView] = useState<ViewState>(() => {
    const saved = localStorage.getItem('casa_user');
    return saved ? 'HOME' : 'LOGIN';
  });
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCommunityPaid, setIsCommunityPaid] = useState(() => {
    return localStorage.getItem('casa_paid') === 'true';
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('casa_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('casa_user');
    }
  }, [user]);

  const setCommunityPaid = (val: boolean) => {
    setIsCommunityPaid(val);
    localStorage.setItem('casa_paid', val.toString());
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1800));
    setUser(MOCK_USER);
    setCurrentView('HOME');
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    setCurrentView('LOGIN');
    localStorage.removeItem('casa_paid');
    setIsCommunityPaid(false);
  };

  const upgradeToPremium = async () => {
    if (user) {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      const updatedUser = { ...user, type: UserType.PREMIUM };
      setUser(updatedUser);
      setIsLoading(false);
    }
  };

  const navigate = (view: ViewState) => {
    setCurrentView(view);
    if (view !== 'LISTING_DETAIL') {
      setSelectedListing(null);
    }
    window.scrollTo(0, 0);
  };

  const selectListing = (listing: Listing | null) => {
    setSelectedListing(listing);
    if (listing) {
      navigate('LISTING_DETAIL');
    }
  };

  return (
    <AppContext.Provider value={{ 
      user, 
      listings, 
      currentView, 
      loginWithGoogle, 
      logout, 
      upgradeToPremium, 
      navigate,
      selectedListing,
      selectListing,
      isLoading,
      isCommunityPaid,
      setCommunityPaid
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};