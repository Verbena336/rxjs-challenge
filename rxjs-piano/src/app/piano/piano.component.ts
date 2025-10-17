import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, merge, fromEvent, map, tap, distinctUntilChanged, scan, shareReplay, filter, takeUntil, Subject, pairwise, startWith } from 'rxjs';
import * as Tone from "tone";
import { NOTE_MAP, PIANO_KEYS, PIANO_SAMPLER, TKeyboardEvent } from './models/piano.models';
import { CommonModule } from '@angular/common';
import { IsActiveNotePipe } from './pipes/is-active-note.pipe';

@Component({
  selector: 'piano',
  templateUrl: './piano.component.html',
  styleUrl: './piano.component.scss',
  imports: [CommonModule, IsActiveNotePipe]
})
export class PianoComponent implements OnInit, OnDestroy {
  public readonly PIANO_KEYS = PIANO_KEYS;

  private readonly pianoSampler = new Tone.Sampler(PIANO_SAMPLER).toDestination();

  private destroy$: Subject<void> = new Subject<void>();

  private keyboardEvents$: Observable<TKeyboardEvent> = merge(
    fromEvent<KeyboardEvent>(document, 'keydown').pipe(
      map(event => ({
        type: 'keydown' as const,
        keyCode: event.keyCode,
      }))
    ),
    fromEvent<KeyboardEvent>(document, 'keyup').pipe(
      map(event => ({
        type: 'keyup' as const,
        keyCode: event.keyCode,
      }))
    )
  )

  public pressedKeys$: Observable<string[]> = this.keyboardEvents$.pipe(
    filter((event) => NOTE_MAP.has(event.keyCode)),
    distinctUntilChanged((prev, curr) =>
      JSON.stringify(prev) === JSON.stringify(curr)
    ),
    scan((pressedKeys: number[], event: TKeyboardEvent) => {
      const newKeys = new Set(pressedKeys);

      if (event.type === 'keydown') {
        newKeys.add(event.keyCode);
      } else {
        newKeys.delete(event.keyCode);
      }

      return Array.from(newKeys);
    }, [] as number[]),
    map(this.transformToNoteName),
    shareReplay(1),
    startWith([])
  )

  ngOnInit() {
    this.pressedKeys$.pipe(pairwise(), takeUntil(this.destroy$))
      .subscribe(([prevNotes, currNotes]) => {
        if (!currNotes?.length) {
          this.pianoSampler.releaseAll();
          return;
        }

        const releasedNotes = prevNotes.filter(note => !currNotes.includes(note));
        const newNotes = currNotes.filter(note => !prevNotes.includes(note));

        this.pianoSampler.triggerRelease(releasedNotes);
        this.pianoSampler.triggerAttack(newNotes, Tone.now());
      });
  }

  private transformToNoteName(pressedKeys: number[]): string[] {
    return pressedKeys.map((code: number) => NOTE_MAP.get(code))
      .filter((note): note is string => !!note)
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
