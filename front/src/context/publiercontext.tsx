import { createContext,useContext, ReactNode } from "react";

// Interface pour les données d'annonce
export interface AnnonceData {
  status: 'conducteur' | 'passager';
  depart: string;
  destination: string;
  date: string;
  heure: string;
  nbr_place: number;
  prix?: number;
  tel: string;
  message?: string;
 
}

// Interface pour le contexte
export interface FormContextType {
  annonce: AnnonceData[];
  setannonce: (annonces: AnnonceData[]) => void;
}

// Interface pour le provider
export interface FormContextProviderProps {
  children: ReactNode;
}

// Création du contexte avec une valeur par défaut typée
export const Formcontext = createContext<FormContextType | undefined>(undefined);
export function useFormContext(): FormContextType {
  const context = useContext(Formcontext);
  if (!context) {
    throw new Error("useFormContext must be used within a Formcontext.Provider");
  }
  return context;
}