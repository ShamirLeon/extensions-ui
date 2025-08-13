import { Component } from '@angular/core';
import { StateService } from '../../state.service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  darkMode: boolean = false;

  constructor(private stateService: StateService) {}

  ngOnInit() {
    this.stateService.getDarkMode().subscribe((darkMode) => {
      this.darkMode = darkMode;
    });
  }

  toggleDarkMode() {
    this.stateService.toggleDarkMode();
  }
}
