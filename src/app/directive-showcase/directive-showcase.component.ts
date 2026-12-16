import { Component } from '@angular/core';

@Component({
  selector: 'app-directive-showcase',
  templateUrl: './directive-showcase.component.html',
  styleUrls: ['./directive-showcase.component.scss']
})
export class DirectiveShowcaseComponent {
  readonly navigationItems = [
    { label: 'Overview', tooltip: 'A quick summary of your workspace.' },
    { label: 'Projects', tooltip: 'Browse and manage your active projects.' },
    { label: 'Team', tooltip: 'Meet the people you work with.' },
    { label: 'Settings', tooltip: 'Manage your preferences and account.' }
  ];
}
