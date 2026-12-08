export type Genre = {
  id: number;
  name: string;
};

export type Company = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

export type ProductionCountry = {
  iso_3166_1: string;
  name: string;
};

export type SpokenLanguage = {
  english_name: string;
  iso_639_1: string;
  name: string;
};

export type CastMember = {
  name: string;
};

export type WatchProviders = {
  results: {
    FR?: {
      link: string;
    };
  };
};

export function isCastMember(value: unknown): value is CastMember {
  return (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string'
  );
}

export function isWatchProvider(value: unknown): value is WatchProviders {
  return (
    typeof value === 'object' &&
    value !== null &&
    'results' in value &&
    typeof value.results === 'object' &&
    value.results !== null
  );
}


export type type = {
  nameType : string ;
  methodType: () =>void;
  routerLink: string ;
}

export type ActivityInt = {
 nameActivityInternal: string;
  method: () => void;
  routerLink: string;
  
}

export type Category = {
   nameCategory : string;
   idCategory: number;
   methodCategory: ()=>void;
}

export type Country = {
  nameCountry: string ;
  method : () => void;
  routerLink : string;
}  