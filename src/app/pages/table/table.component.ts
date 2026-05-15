
import { Component, computed, effect, input, signal } from '@angular/core';
import { IColumnDef } from '../../models/general.models';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table',
  imports: [CommonModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent<T> {


  columns = input<IColumnDef<T>[]>([]);
  tableData = input<T[]>([]);

  currentPage = signal(1);
  itemsPerPage = signal(10);
  searchTerm = signal('');
  debouncedSearchTerm = signal('');

  sortedData = signal<T[]>([]);

  constructor() {
    effect(
      () => {
        this.sortedData.set(this.tableData());
      },
      { allowSignalWrites: true },
    );
    // Debounce effect for searchTerm
    let debounceTimeout: any;
    effect(() => {
      const value = this.searchTerm();
      clearTimeout(debounceTimeout);
      debounceTimeout = setTimeout(() => {
        this.debouncedSearchTerm.set(value);
      }, 300); // 300ms debounce
    });
  }

  filtered = computed(() => {
    const term = this.debouncedSearchTerm().toLowerCase().trim();
    if (!term) return this.sortedData();
    return this.sortedData().filter((row) =>
      this.columns().some((col) => {
        const value = this.getFieldValue(row, col.field);
        if (value == null) return false;
        return String(value).toLowerCase().includes(term);
      }),
    );
  });
 public getFieldValue(row: any, field: any): any {
    return String(field).split('.').reduce((acc, part) => acc && acc[part], row);
  }
  paginatedData = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage();
    return this.filtered().slice(start, start + this.itemsPerPage());
  });
  sort(column: IColumnDef<T>) {
    if (!column.sortable || !column.field) return;

    this.columns().forEach((col) => {
      if (col !== column && col.sortDirection !== undefined)
        col.sortDirection = '';
    });

    column.sortDirection = column.sortDirection === 'asc' ? 'desc' : 'asc';

    const sorted = [...this.sortedData()].sort((a, b) => {
      const aVal = this.getFieldValue(a, column.field!);
      const bVal = this.getFieldValue(b, column.field!);
      return column.sortDirection === 'asc'
        ? aVal > bVal
          ? 1
          : -1
        : aVal < bVal
          ? 1
          : -1;
    });

    this.sortedData.set(sorted);
  }
  get totalPages() {
    return Math.ceil(this.filtered().length / this.itemsPerPage());
  }

  nextPage() {
    if (this.currentPage() < this.totalPages) {
      this.currentPage.update((n) => n + 1);
    }
  }

  previousPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update((n) => n - 1);
    }
  }

  onItemsPerPageChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.itemsPerPage.set(Number(value));
    this.currentPage.set(1);
  }

  onSearchInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }

  clearSearch() {
    this.searchTerm.set('');
    this.currentPage.set(1);
  }
}
