import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TrackerRecord, ModuleType } from '../models/tracker.model';

@Injectable()
export abstract class TrackerService {
  abstract getRecords(moduleType: ModuleType): Observable<TrackerRecord[]>;
  abstract addRecord(moduleType: ModuleType, record: TrackerRecord): Observable<TrackerRecord>;
  abstract updateRecord(moduleType: ModuleType, record: TrackerRecord): Observable<TrackerRecord>;
  abstract deleteRecord(moduleType: ModuleType, recordId: string): Observable<void>;
  abstract getRecordById(moduleType: ModuleType, recordId: string): Observable<TrackerRecord | null>;
}
