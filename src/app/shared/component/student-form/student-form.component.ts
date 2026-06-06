import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';

import { NgForm } from '@angular/forms';
import { IStudent } from '../../model/student';
import { StudentService } from '../../service/student.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {

  @ViewChild('stdForm') stdForm!: NgForm;

  @Output() emitNewStd = new EventEmitter<IStudent>();
  @Output() emitUpdatedStd = new EventEmitter<IStudent>();

  @Input() getEditStd!: IStudent;

  isInEditMode: boolean = false;

  studentObj: IStudent = {
    fname: '',
    lname: '',
    email: '',
    contact: '',
    isActive: true,
    stdId: ''
  };

  constructor(
    private studentService: StudentService
  ) { }

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {

    const val = changes['getEditStd']?.currentValue;

    if (val && val.stdId) {

      this.isInEditMode = true;

      this.studentObj = {
        ...val
      };

    }
  }

  onStdAdd(): void {

    const newStudent: IStudent = {
      ...this.studentObj,
      stdId: this.studentService.uuid()
    };

    this.emitNewStd.emit(newStudent);

    this.stdForm.resetForm({
      isActive: true
    });
  }

  onUpdate(): void {

    const updatedStudent: IStudent = {
      ...this.studentObj,
      stdId: this.getEditStd.stdId
    };

    this.emitUpdatedStd.emit(updatedStudent);

    this.stdForm.resetForm({
      isActive: true
    });

    this.studentObj = {
      fname: '',
      lname: '',
      email: '',
      contact: '',
      isActive: true,
      stdId: ''
    };

    this.isInEditMode = false;
  }
}