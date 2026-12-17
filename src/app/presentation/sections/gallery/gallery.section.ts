import { Component, HostListener, computed, input, signal } from '@angular/core';
import { Photo } from '../../../domain/models/portfolio.model';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-gallery',
  imports: [RevealDirective],
  templateUrl: './gallery.section.html',
  styleUrl: './gallery.section.scss',
})
export class GallerySection {
  readonly images = input.required<Photo[]>();
  readonly filter = signal('All');
  readonly categories = computed(() => ['All', ...new Set(this.images().map(p => p.category))]);
  readonly visible = computed(() =>
    this.images().filter(p => this.filter() === 'All' || p.category === this.filter()));
  private readonly active = signal<number | null>(null);
  readonly current = computed(() => {
    const i = this.active();
    return i === null ? null : this.visible()[i].src;
  });

  show(category: string): void { this.close(); this.filter.set(category); }
  open(i: number): void { this.active.set(i); }
  close(): void { this.active.set(null); }
  step(d: number): void {
    const n = this.visible().length;
    this.active.update(i => (i === null ? null : (i + d + n) % n));
  }
  hide(e: Event): void { (e.target as HTMLElement).style.display = 'none'; }

  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (this.active() === null) return;
    if (e.key === 'Escape') this.close();
    if (e.key === 'ArrowLeft') this.step(-1);
    if (e.key === 'ArrowRight') this.step(1);
  }
}
