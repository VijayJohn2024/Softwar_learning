import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { TrackerService } from './tracker.service';
import { TrackerRecord, ModuleType } from '../models/tracker.model';
import { environment } from '../../environments/environment';

@Injectable()
export class ApiTrackerService extends TrackerService {
  private apiBaseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {
    super();
  }

  override getRecords(moduleType: ModuleType): Observable<TrackerRecord[]> {
    return this.http.get<TrackerRecord[]>(`${this.apiBaseUrl}/${moduleType}`);
  }

  override addRecord(moduleType: ModuleType, record: TrackerRecord): Observable<TrackerRecord> {
    return this.http.post<TrackerRecord>(`${this.apiBaseUrl}/${moduleType}`, record);
  }

  override updateRecord(moduleType: ModuleType, record: TrackerRecord): Observable<TrackerRecord> {
    return this.http.put<TrackerRecord>(`${this.apiBaseUrl}/${moduleType}/${record.id}`, record);
  }

  override deleteRecord(moduleType: ModuleType, recordId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiBaseUrl}/${moduleType}/${recordId}`);
  }

  override getRecordById(moduleType: ModuleType, recordId: string): Observable<TrackerRecord | null> {
    return this.http.get<TrackerRecord | null>(`${this.apiBaseUrl}/${moduleType}/${recordId}`);
  }
}
