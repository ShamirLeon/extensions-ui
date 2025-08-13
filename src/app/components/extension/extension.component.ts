import { Component, Input } from '@angular/core';
import { Extension } from '../../interfaces/Extensions';
import { StateService } from '../../state.service';

@Component({
  selector: 'app-extension',
  imports: [],
  templateUrl: './extension.component.html',
  styleUrl: './extension.component.css',
})
export class ExtensionComponent {
  @Input() extension!: Extension;

  constructor(private stateService: StateService) {}

  toggleExtension(id: number) {
    this.stateService.toggleExtension(id);
  }

  removeExtension(id: number) {
    const extension = document.getElementById(`extension-${id}`);
    if (extension) {
      extension.style.animation = 'fade-out 0.3s ease-in-out';
      setTimeout(() => {
        this.stateService.removeExtension(id);
      }, 300);
    }
  }
}
