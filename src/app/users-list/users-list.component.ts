import { Component, signal, computed } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { User } from '../models/user.model';
import { USERS } from '../users.data';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css',
})
export class UsersListComponent {
  private readonly allUsers = USERS;

  protected searchQuery = signal('');
  protected hasSearchQuery = computed(() => this.searchQuery().trim().length > 0);

  protected filteredUsers = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    if (!query) return this.allUsers;
    return this.allUsers.filter((u) => u.email.toLowerCase().includes(query));
  });

  protected setSearchQuery(value: string): void {
    this.searchQuery.set(value);
  }

  protected resetSearch(): void {
    this.searchQuery.set('');
  }

  protected getRoleChipClass(role: User['role']): string {
    if (role === 'admin') return 'chip chip--admin';
    if (role === 'moderator') return 'chip chip--moderator';
    return 'chip chip--user';
  }

  protected formatBirthdate(dateStr: string): string {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
}
