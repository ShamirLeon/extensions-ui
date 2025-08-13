import { Injectable } from '@angular/core';
import { Extension } from './interfaces/Extensions';
import data from '../data/data.json';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StateService {
  private darkMode$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(
    false,
  );
  private extensions$: BehaviorSubject<Extension[]> = new BehaviorSubject<
    Extension[]
  >(data.extensions);
  private filteredExtensions$: BehaviorSubject<Extension[]> =
    new BehaviorSubject<Extension[]>(data.extensions);

  constructor() {
    const storedDarkMode = localStorage.getItem('darkMode');
    this.darkMode$ = new BehaviorSubject<boolean>(
      storedDarkMode ? JSON.parse(storedDarkMode) : false,
    );

    // Apply initial class to HTML
    if (this.darkMode$.value) {
      document.documentElement.classList.add('dark');
    }
  }

  getExtensions() {
    return this.extensions$.asObservable();
  }

  getFilteredExtensions() {
    return this.filteredExtensions$.asObservable();
  }

  getDarkMode() {
    return this.darkMode$.asObservable();
  }

  setExtensions(extensions: Extension[]) {
    this.extensions$.next(extensions);
  }

  filterExtensions(filter: 'all' | 'active' | 'inactive') {
    if (filter === 'all') {
      this.filteredExtensions$.next(this.extensions$.value);
    } else if (filter === 'active') {
      this.filteredExtensions$.next(
        this.extensions$.value.filter((e) => e.isActive),
      );
    } else {
      this.filteredExtensions$.next(
        this.extensions$.value.filter((e) => !e.isActive),
      );
    }
  }

  toggleExtension(id: number) {
    const extension = this.extensions$.value.find((e) => e.id === id);
    if (extension) {
      extension.isActive = !extension.isActive;
      this.extensions$.next(this.extensions$.value);
    }
  }

  removeExtension(id: number) {
    this.extensions$.next(
      this.extensions$.value.filter((extension) => extension.id !== id),
    );
    this.filteredExtensions$.next(this.extensions$.value);
  }

  toggleDarkMode() {
    const newValue = !this.darkMode$.value;
    this.darkMode$.next(newValue);
    localStorage.setItem('darkMode', JSON.stringify(newValue));

    if (newValue) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
}
