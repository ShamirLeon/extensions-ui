import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ExtensionsListComponent } from './components/extensions-list/extensions-list.component';

@Component({
  selector: 'app-root',
  imports: [NavbarComponent, ExtensionsListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'extensions-ui';
}
