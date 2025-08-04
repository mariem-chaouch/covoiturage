import { createContext,useContext, ReactNode } from "react";

// Interface pour les données de recherche
export interface RechercheData{
    depart: string;
  arrivee: string;
  date: string;
}


// Interface pour le contexte
export interface RechercheContextType {
    formrech: RechercheData;
    setformrech: (recherche: RechercheData) => void;
  }
  
  // Interface pour le provider
  export interface RechercheContextProviderProps {
    children: ReactNode;
  }
  // Création du contexte avec une valeur par défaut typée
export const Recherchecontext = createContext<RechercheContextType | undefined>(undefined);

export function useRecherchecontext(): RechercheContextType {
    const context = useContext(Recherchecontext);
    if (!context) {
      throw new Error("useFormContext must be used within a Formcontext.Provider");
    }
    return context;
  }