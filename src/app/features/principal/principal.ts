import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './principal.html',
  styleUrl: './principal.css'
})
export class Principal implements OnInit {
  chart1Url!: SafeResourceUrl;
  chart2Url!: SafeResourceUrl;

  // Variables del Modal
  isModalOpen: boolean = false;
  modalTitle: string = '';
  modalContent: string = '';
  modalChartUrl!: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    // URLs sin filtros
    this.chart1Url = this.sanitizer.bypassSecurityTrustResourceUrl('https://charts.mongodb.com/charts-project-0-bnipiqy/embed/charts?id=2e3b6fe6-994f-4aea-935d-347f8d8dc592&maxDataAge=14400&theme=light&autoRefresh=true');
    this.chart2Url = this.sanitizer.bypassSecurityTrustResourceUrl('https://charts.mongodb.com/charts-project-0-bnipiqy/embed/charts?id=620d9625-4dc2-4c22-944c-64c4fc2e852f&maxDataAge=14400&theme=light&autoRefresh=true');
  }

  abrirModal(tabla: string) {
    this.isModalOpen = true;
    if (tabla === 'ganancias') {
      this.modalTitle = 'Ganancias';
      this.modalContent = 'Esta gráfica representa la evolución histórica de los ingresos generados en taquilla (revenue). Muestra el volumen acumulado de dinero generado por la industria cinematográfica agrupado por años. Permite identificar las épocas de mayor auge financiero.';
      this.modalChartUrl = this.chart1Url;
    } else if (tabla === 'valoradas') {
      this.modalTitle = 'Películas más valoradas';
      this.modalContent = 'Esta gráfica visualiza las películas con las mejores puntuaciones (rating). Ayuda a identificar las producciones más aclamadas y exitosas según las críticas globales, separando la calidad percibida del éxito comercial.';
      this.modalChartUrl = this.chart2Url;
    }
  }

  cerrarModal() {
    this.isModalOpen = false;
  }
}