import { Component, computed, model, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.css',
  templateUrl: './pagination.html',
})
export class Pagination {
  currentPage = model.required<number>();
  pageCount = input.required<number>();

  goToPage(page: number): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.currentPage.set(page);
  }
}
