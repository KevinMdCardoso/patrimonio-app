import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface Patrimonio {
  titulo: string;
  andar: string;
  patrimonio: string;
  imagem: string;
}

@Injectable({
  providedIn: 'root',
})

export class PatrimonioService {  
  // private readonly api = `${environment.apiUrl}/patrimonios`;
  private readonly api = `${environment.apiUrl}parametro/ConsultaSharedPoint`;
  constructor(private http: HttpClient) {}

  listar(): Observable<Patrimonio[]> {
    return this.http.get<Patrimonio[]>(this.api);
  }
}
