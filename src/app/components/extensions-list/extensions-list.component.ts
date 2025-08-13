import { Component } from '@angular/core';
import { ExtensionComponent } from '../extension/extension.component';
import { StateService } from '../../state.service';
import { Extension } from '../../interfaces/Extensions';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-extensions-list',
  imports: [CommonModule, ExtensionComponent],
  templateUrl: './extensions-list.component.html',
  styleUrl: './extensions-list.component.css',
})
export class ExtensionsListComponent {
  extensions: Extension[] = [];
  filter: 'all' | 'active' | 'inactive' = 'all';
  showCards = true;

  constructor(private stateService: StateService) {}

  ngOnInit() {
    this.stateService
      .getFilteredExtensions()
      .subscribe((filteredExtensions) => {
        this.extensions = filteredExtensions;
      });
  }

  filterExtensions(filter: 'all' | 'active' | 'inactive') {
    this.filter = filter;
    this.showCards = false;
    setTimeout(() => {
      this.stateService.filterExtensions(filter);
      this.showCards = true;
    }, 0);
  }
}
