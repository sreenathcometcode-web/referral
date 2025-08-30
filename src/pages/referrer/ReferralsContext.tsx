import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Referral {
  fullName: string;
  phone: string;
  email: string;
  propertyInterest: string;
  notes: string;
}

interface ReferralContextType {
  referrals: Referral[];
  addReferral: (referral: Referral) => void;
}

const ReferralContext = createContext<ReferralContextType | undefined>(undefined);

export const ReferralProvider = ({ children }: { children: ReactNode }) => {
  const [referrals, setReferrals] = useState<Referral[]>([]);

  const addReferral = (referral: Referral) => {
    setReferrals((prev) => [...prev, referral]);
  };

  return (
    <ReferralContext.Provider value={{ referrals, addReferral }}>
      {children}
    </ReferralContext.Provider>
  );
};

export const useReferral = () => {
  const context = useContext(ReferralContext);
  if (!context) {
    throw new Error("useReferral must be used within ReferralProvider");
  }
  return context;
};
