import { Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Reel, Video } from '../../../domain/models/portfolio.model';
import { BgImageDirective } from '../../shared/bg-image.directive';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-showreel',
  imports: [BgImageDirective, RevealDirective],
  templateUrl: './showreel.section.html',
  styleUrl: './showreel.section.scss',
})
export class ShowreelSection {
  readonly videos = input.required<Video[]>();
  readonly reels = input<Reel[]>([]);
  private readonly sanitizer = inject(DomSanitizer);

  readonly index = signal(0);
  readonly failed = signal(false);
  readonly current = computed(() => this.videos()[this.index()]);
  readonly vertical = computed(() => !!this.current()?.vertical);
  readonly youtubeUrl = computed<SafeResourceUrl | null>(() => {
    const id = this.current()?.youtube;
    return id
      ? this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${encodeURIComponent(id)}`)
      : null;
  });

  /** Only one dance video plays at a time. */
  pauseOthers(event: Event): void {
    const playing = event.target as HTMLVideoElement;
    playing.closest('.reels')?.querySelectorAll('video').forEach(v => { if (v !== playing) v.pause(); });
  }

  select(i: number): void {
    this.failed.set(false);
    this.index.set(i);
  }
}
