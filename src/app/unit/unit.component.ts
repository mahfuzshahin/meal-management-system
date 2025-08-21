import {Component, OnInit, ViewChild} from '@angular/core';
import {NgForm} from "@angular/forms";
import {Unit} from "../model/common-setup/unit";
import {Title} from "@angular/platform-browser";
import {UnitService} from "../service/common-setup/unit.service";
import {ToastrService} from "ngx-toastr";
import Swal from "sweetalert2";

@Component({
  selector: 'app-unit',
  templateUrl: './unit.component.html',
  styleUrl: './unit.component.css'
})
export class UnitComponent implements OnInit{
  @ViewChild('myForm') form: NgForm | undefined;
  unit:any = new Unit();
  units: any = [];
  isSaveButton: boolean = true;
  isUpdateButton: boolean = false;

  loading: boolean = false;
  formSubmitted: boolean = false;

  constructor(private titleService: Title,
              private unitService: UnitService,
              private toastr: ToastrService) {
    this.titleService.setTitle('Transaction Type');
  }

  ngOnInit() {
    this.getUnit()
  }

  getUnit() {
    this.unitService.getUnit().subscribe((response: any) => {
      this.units = response.data;
    })
  }

  postUnit() {
    this.formSubmitted = true;
    if (!this.form?.valid) {
      this.toastr.error('Please fill out the form correctly before submitting.');
      return;
    }
    this.loading = true;
    this.unit.active = true;
    this.unitService.postUnit(this.unit).subscribe((response: any) => {
      this.loading = false;
      if (response.status) {
        this.unit = new Unit();
        this.form?.resetForm(this.unit);
        this.toastr.success(response.message)
        this.units.push(response.data);
        this.formSubmitted = false;
      }
    })
  }

  putUnit() {
    this.formSubmitted = true;
    if (!this.form?.valid) {
      this.toastr.error('Please fill out the form correctly before submitting.');
      return;
    }
    this.loading = true;
    this.unitService.putUnit(this.unit, this.unit.id).subscribe((response: any) => {
      this.loading = false;
      if (response.status) {
        this.toastr.success(response.message);
        let indexToUpdate = this.units.findIndex((unit: Unit) => unit.id === this.unit.id);
        this.units[indexToUpdate] = response.data;
        this.unit = new Unit();
        this.form?.resetForm(this.unit);
        this.isUpdateButton = false;
        this.isSaveButton = true;
        this.formSubmitted = false;
      }
    });
  }
  cancelUnit() {
    this.unit = new Unit();
    this.form?.resetForm(this.unit);
    this.isSaveButton = true;
    this.isUpdateButton = false;
    this.formSubmitted = false;
  }
  editUnit(unit: any) {
    this.unit = unit;
    this.isUpdateButton = true;
    this.isSaveButton = false;
  }

  deleteUnit(unit: any) {
    Swal.fire({
      title: 'Transaction Type Delete',
      text: 'Are you want to delete this Transaction Type.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    }).then((result: any) => {
      if (result.value) {
        this.unitService.deleteUnit(unit.id).subscribe((response:any) => {
          if(response.status){
            this.units = this.units.filter((unit: any)  => unit !== unit);
            this.toastr.success(response.message)
          }
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        this.toastr.warning('Cancel')
      }
    });
  }
}
