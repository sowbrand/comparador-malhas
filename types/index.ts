
export enum ColorCategory {
  Branco = 'Branco',
  Claras = 'Claras',
  EscurasFortes = 'Escuras/Fortes',
  Especiais = 'Especiais',
  Extras = 'Extras',
  Mescla = 'Mescla',
}

export interface PriceEntry {
  category: ColorCategory;
  price_kg: number;
}

export interface TechnicalSpecs {
  width_cm: number;
  grammage_gsm: number;
  yield_m_kg: number;
  composition: string;
}

export interface Fabric {
  id: number;
  supplier: string;
  name: string;
  code: string;
  technical_specs: TechnicalSpecs;
  price_list: PriceEntry[];
}
