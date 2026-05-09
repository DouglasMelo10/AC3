import { createContext, useState, ReactNode } from 'react';

type Gasto = {
  id: string;
  descricao: string;
  valor: number;
};

type ContextType = {
  gastos: Gasto[];
  adicionarGasto: (gasto: Gasto) => void;
  removerGasto: (id: string) => void;
};

export const GastosContext = createContext<ContextType>({} as ContextType);

export function GastosProvider({ children }: { children: ReactNode }) {
  const [gastos, setGastos] = useState<Gasto[]>([]);

  function adicionarGasto(gasto: Gasto) {
    setGastos(prev => [...prev, gasto]);
  }

  function removerGasto(id: string) {
    setGastos(prev => prev.filter(item => item.id !== id));
  }

  return (
    <GastosContext.Provider
      value={{ gastos, adicionarGasto, removerGasto }}
    >
      {children}
    </GastosContext.Provider>
  );
}