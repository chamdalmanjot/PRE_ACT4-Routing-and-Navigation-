import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
  // 1. Interpolation
  pageTitle = 'Data Binding';
  skills = ['HTML and CSS', 'JavaScript', 'TypeScript', 'Angular'];

  // 2 and 3. Property binding and event binding
  skillName = 'Angular';
  skillLevel = 40;

  // Starting level for each skill in the dropdown
  skillLevels: Record<string, number> = {
    'HTML and CSS': 80,
    'JavaScript': 60,
    'TypeScript': 50,
    'Angular': 40,
    'PHP': 30,
    'MongoDB': 20
  };
  skillOptions = Object.keys(this.skillLevels);

  increase() {
    this.setLevel(Math.min(this.skillLevel + 10, 100));
  }

  decrease() {
    this.setLevel(Math.max(this.skillLevel - 10, 0));
  }

  setLevel(value: number) {
    this.skillLevel = value;
    this.skillLevels[this.skillName] = value;
  }

  // Runs when a different skill is chosen in the dropdown.
  changeSkill(name: string) {
    this.skillName = name;
    this.skillLevel = this.skillLevels[name];
  }

  // Used by class and style binding.
  levelLabel() {
    if (this.skillLevel < 40) return 'Beginner';
    if (this.skillLevel < 70) return 'Intermediate';
    return 'Advanced';
  }

  // 4. Two-way binding
  visitorName = '';
  visitorMessage = '';
  maxLength = 120;

  clearForm() {
    this.visitorName = '';
    this.visitorMessage = '';
  }
}
