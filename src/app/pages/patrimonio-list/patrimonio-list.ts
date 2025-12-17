import { Component, OnInit } from '@angular/core';
import { Patrimonio, PatrimonioService } from '../../services/patrimonio';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patrimonio-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patrimonio-list.html',
  styleUrls: ['./patrimonio-list.css']
})

export class PatrimonioListComponent implements OnInit {

  itens: Patrimonio[] = [];
  imagemZoom: string | null = null;

  constructor(private service: PatrimonioService) {}
  
  abrirZoom(imagem?: string) {
    if (!imagem) return;
    this.imagemZoom = imagem;
  }

  fecharZoom() {
    this.imagemZoom = null;
  }
  
  onImgError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'https://placehold.co/600?text=Imagem%20n%C3%A3o%20encontrada';
  }

  ngOnInit(): void {
    this.service.listar().subscribe({
      next: dados => this.itens = dados,
      error: err => console.error('Erro ao carregar', err)
    });
  }
}