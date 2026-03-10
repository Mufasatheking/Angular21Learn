import { Component, computed, linkedSignal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataViewModule } from 'primeng/dataview';
import { OrderListModule } from 'primeng/orderlist';
import { PickListModule } from 'primeng/picklist';
import { SelectChangeEvent, SelectModule } from 'primeng/select';
export enum Gender {
  M,
  F,
}
export enum Department {
  Operations = 'Operations',
  Finance = 'Finance',
}
export interface DepartmentOption {
  title: string;
  value: Department | null;
}
export interface Person {
  name: string;
  gender: Gender;
  department: Department;
}
export interface GenderOption {
  title: string;
  value: Gender | null;
}

@Component({
  selector: 'app-dependent-state',
  imports: [OrderListModule, SelectModule, FormsModule, PickListModule],
  templateUrl: './dependent-state.html',
  styleUrl: './dependent-state.css',
})
export class DependentState {
  allPeople: Person[] = [
    { name: 'Alice', gender: Gender.F, department: Department.Finance },
    { name: 'Bob', gender: Gender.M, department: Department.Operations },
    { name: 'Clara', gender: Gender.F, department: Department.Operations },
    { name: 'David', gender: Gender.M, department: Department.Finance },
    { name: 'Emma', gender: Gender.F, department: Department.Finance },
    { name: 'Frank', gender: Gender.M, department: Department.Operations },
    { name: 'Grace', gender: Gender.F, department: Department.Operations },
    { name: 'Henry', gender: Gender.M, department: Department.Finance },
    { name: 'Isla', gender: Gender.F, department: Department.Operations },
    { name: 'Jack', gender: Gender.M, department: Department.Finance },
  ];

  genders: GenderOption[] = [
    { title: '', value: null },

    {
      title: 'Male',
      value: Gender.M,
    },
    { title: 'Female', value: Gender.F },
  ];
  departments: DepartmentOption[] = [
    { title: '', value: null },

    {
      title: 'Operations',
      value: Department.Operations,
    },
    { title: 'Finance', value: Department.Finance },
  ];

  gender = signal<GenderOption>(this.genders[0]);
  department = signal<DepartmentOption>(this.departments[0]);

  filteredPeople = computed(() => this.getPeople(this.gender().value, this.department().value));

  selectedPeople = linkedSignal<Person[], Person[]>({
    source: this.filteredPeople,
    computation: (newFiltered, previous) => {
      if (!previous) return [];
      return previous.value.filter((s) => newFiltered.some((f) => f.name === s.name));
    },
  });

  people = computed(() => {
    const filtered = this.filteredPeople();
    const selected = this.selectedPeople();
    return filtered.filter((f) => !selected.some((s) => s.name === f.name));
  });

  getPeople(gender: Gender | null, department: Department | null) {
    let people = this.allPeople;
    if (gender !== null) {
      people = people.filter((x) => x.gender === gender);
    }
    if (department !== null) {
      people = people.filter((x) => x.department === department);
    }
    return people;
  }

  changeGender($event: SelectChangeEvent) {
    this.gender.set($event.value);
  }

  changeDepartment($event: SelectChangeEvent) {
    this.department.set($event.value);
  }

  onMoveToTarget(event: any) {
    this.selectedPeople.set([...event.target]);
  }

  onMoveToSource(event: any) {
    this.selectedPeople.set([...event.target]);
  }
}
