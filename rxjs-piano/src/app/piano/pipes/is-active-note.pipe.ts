import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'isActiveNote',
  pure: true,
})
export class IsActiveNotePipe implements PipeTransform {
  transform(activeNotes: string[] | null, note: string): boolean {
    return activeNotes?.includes(note) ?? false;
  }
}
