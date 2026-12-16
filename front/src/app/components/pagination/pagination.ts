import { Component, DOCUMENT, inject, model, input } from '@angular/core';
@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.css',
  templateUrl: './pagination.html',
})
export class Pagination {
  currentPage = model.required<number>();
  pageCount = input.required<number>();
  private readonly document = inject(DOCUMENT);

  goToPage(page: number): void {
    this.document.defaultView?.scrollTo({ top: 0, behavior: 'smooth' });
    this.currentPage.set(page);
  }
}
