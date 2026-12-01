import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  // @if
  showProjects = true;

  // @for
  projects = [
    { name: 'Personal CV Website', tech: 'Angular', status: 'In progress' },
    { name: 'School Portfolio Page', tech: 'HTML and CSS', status: 'Completed' },
    { name: 'Student Records System', tech: 'PHP and MongoDB', status: 'Completed' }
  ];
  searchText = '';

  // @switch
  selectedLevel = 'All';
  proficiencies: Proficiency[] = [
    { tool: 'HTML and CSS', level: 'Advanced' },
    { tool: 'JavaScript', level: 'Intermediate' },
    { tool: 'TypeScript', level: 'Intermediate' },
    { tool: 'Angular', level: 'Intermediate' },
    { tool: 'PHP', level: 'Beginner' },
    { tool: 'MongoDB', level: 'Beginner' }
  ];

  // @else if
  studyHours = 12;

  // @switch tabs
  tabs = ['Goals', 'Hobbies', 'Contact'];
  activeTab = 'Goals';

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProjects() {
    const text = this.searchText.trim().toLowerCase();
    return this.projects.filter(p =>
      p.name.toLowerCase().includes(text) || p.tech.toLowerCase().includes(text)
    );
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }
    return this.proficiencies.filter(item => item.level === this.selectedLevel);
  }

  selectTab(tab: string) {
    this.activeTab = tab;
  }
}
