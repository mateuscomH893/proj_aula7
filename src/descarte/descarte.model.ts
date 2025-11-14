export class Descarte {
  id?: string;           // gerado pelo Mongo
  nomePonto: string;
  bairro: string;
  tipoLocal: string;
  categoriasAceitas: string[];
  lat: number;
  lon: number;
}
