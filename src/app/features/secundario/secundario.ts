import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-secundario',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './secundario.html',
  styleUrl: './secundario.css'
})
export class Secundario implements OnInit {
  chart1Url!: SafeResourceUrl;
  chart2Url!: SafeResourceUrl;
  chart3Url!: SafeResourceUrl;

  // Variables del Modal
  isModalOpen: boolean = false;
  modalTitle: string = '';
  modalContent: string = '';
  modalChartUrl!: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    // URLs base de las gráficas
    this.chart1Url = this.sanitizer.bypassSecurityTrustResourceUrl('https://charts.mongodb.com/charts-project-0-bnipiqy/embed/charts?id=2a930f82-ee3b-4cbe-bcad-262f76b1ce22&maxDataAge=14400&theme=light&autoRefresh=true');
    this.chart2Url = this.sanitizer.bypassSecurityTrustResourceUrl('https://charts.mongodb.com/charts-project-0-bnipiqy/embed/charts?id=a954bcd5-95fe-4915-be03-bb958d042f38&maxDataAge=14400&theme=light&autoRefresh=true');
    this.chart3Url = this.sanitizer.bypassSecurityTrustResourceUrl('https://charts.mongodb.com/charts-project-0-bnipiqy/embed/charts?id=0b6482c2-2cb4-42b1-8a87-b8dc5fa03718&maxDataAge=14400&theme=light&autoRefresh=true');
  }

  abrirModal(tabla: string) {
    this.isModalOpen = true;
    
    if (tabla === 'distribucion') {
      this.modalTitle = 'Distribución Global';
      this.modalContent = 'Esta gráfica muestra la composición del mercado cinematográfico según el género de las películas. Permite identificar rápidamente cuáles son los géneros más producidos (como Drama o Comedia) a nivel histórico.';
      this.modalChartUrl = this.chart1Url;
      
    } else if (tabla === 'directores') {
      this.modalTitle = 'Directores Destacados';
      this.modalContent = 'Este análisis visualiza a los directores con mayor volumen de producciones o impacto dentro de la base de datos. Es clave para entender qué mentes creativas lideran la industria.';
      this.modalChartUrl = this.chart2Url;
      
    } else if (tabla === 'protagonistas') {
      this.modalTitle = 'Protagonistas y Elenco';
      this.modalContent = 'Aquí se observa la recurrencia de los actores principales en las películas. Ayuda a medir la popularidad y la demanda de ciertos talentos en las producciones cinematográficas globales.';
      this.modalChartUrl = this.chart3Url;
    }
  }

  cerrarModal() {
    this.isModalOpen = false;
  }
}