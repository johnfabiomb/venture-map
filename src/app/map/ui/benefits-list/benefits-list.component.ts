import { Component } from '@angular/core';
import { IconComponent, IconName } from '@map/ui/icon/icon.component';

const BENEFITS: { icon: IconName; text: string }[] = [
  { icon: 'camera',   text: 'Post your photos and reviews of the places you explore' },
  { icon: 'award',    text: 'Earn XP for every visit, photo and review, and level up' },
  { icon: 'trophy',   text: 'Climb the Malta Explorers rankings, all time and this month' },
  { icon: 'bookmark', text: 'Keep your saved places on every device' },
  { icon: 'users',    text: 'Join or start a group to explore together' },
  { icon: 'bell',     text: 'Hear first when I add new spots to the map' },
];

@Component({
  selector: 'app-benefits-list',
  standalone: true,
  imports: [IconComponent],
  template: `
    <ul class="benefits-list">
      @for (b of benefits; track b.icon) {
        <li>
          <span class="benefits-list__icon"><app-icon [name]="b.icon" [size]="17" /></span>
          <span>{{ b.text }}</span>
        </li>
      }
    </ul>
  `,
  styles: [`
    .benefits-list {
      list-style: none;
      margin: 0 0 20px;
      padding: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .benefits-list li {
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: left;
      font-size: 13px;
      font-weight: 500;
      color: var(--color-text-secondary);
      background: var(--color-bg-muted);
      border-radius: var(--radius-lg);
      padding: 10px 14px;
    }

    .benefits-list__icon {
      flex-shrink: 0;
      display: inline-flex;
      color: var(--color-primary-deep);
    }
  `],
})
export class BenefitsListComponent {
  readonly benefits = BENEFITS;
}
