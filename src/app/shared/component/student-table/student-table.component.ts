
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { IStudent } from '../../model/student';
import { SnackbarService } from '../../service/snackBar.service';
import { GetConfirmComponent } from 'src/app/get-confirm/get-confirm.component';


@Component({
  selector: 'app-students-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent  {

  @Input() getStdArr!: IStudent[];

  @Output() emitRemoveID = new EventEmitter<string>();

  @Output() emitUpdateStd = new EventEmitter<IStudent>();

  constructor(
    private snackBar: SnackbarService,
    private dialog: MatDialog
  ) { }

  onRemove(id: string) {

    const config = new MatDialogConfig();

    config.width = '350px';

    config.disableClose = true;

    config.data =
      `Are you sure you want to delete student with ID : ${id}?`;

    const dialogRef =
      this.dialog.open(GetConfirmComponent, config);

    dialogRef.afterClosed()
      .subscribe(res => {

        if (res) {

          this.emitRemoveID.emit(id);

          this.snackBar.openSnackBar(
            `The student with id ${id} removed successfully !!!`
          );
        }
      });
  }

  onEditStd(std: IStudent) {
    this.emitUpdateStd.emit(std);
  }

  trackByStdID(index: number, std: IStudent) {
    return std.stdId;
  }
}