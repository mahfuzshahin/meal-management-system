import {Component, OnInit, ViewChild} from '@angular/core';
import {NgForm} from "@angular/forms";
import {MealType} from "../model/common-setup/mealType";
import {Title} from "@angular/platform-browser";
import {ToastrService} from "ngx-toastr";
import Swal from "sweetalert2";
import {MealTypeService} from "../service/common-setup/mealType.service";

@Component({
  selector: 'app-meal-type',
  templateUrl: './meal-type.component.html',
  styleUrl: './meal-type.component.css'
})
export class MealTypeComponent implements OnInit{
  @ViewChild('myForm') form: NgForm | undefined;
  mealType:any = new MealType();
  mealTypes: any = [];
  isSaveButton: boolean = true;
  isUpdateButton: boolean = false;

  loading: boolean = false;
  formSubmitted: boolean = false;

  constructor(private titleService: Title,
              private mealTypeService: MealTypeService,
              private toastr: ToastrService) {
    this.titleService.setTitle('Transaction Type');
  }

  ngOnInit() {
    this.getMealType()
  }

  getMealType() {
    this.mealTypeService.getMealType().subscribe((response: any) => {
      this.mealTypes = response.data;
    })
  }

  postMealType() {
    this.formSubmitted = true;
    if (!this.form?.valid) {
      this.toastr.error('Please fill out the form correctly before submitting.');
      return;
    }
    this.loading = true;
    this.mealType.active = true;
    this.mealTypeService.postMealType(this.mealType).subscribe((response: any) => {
      this.loading = false;
      if (response.status) {
        this.mealType = new MealType();
        this.form?.resetForm(this.mealType);
        this.toastr.success(response.message)
        this.mealTypes.push(response.data);
        this.formSubmitted = false;
      }
    })
  }

  putMealType() {
    this.formSubmitted = true;
    if (!this.form?.valid) {
      this.toastr.error('Please fill out the form correctly before submitting.');
      return;
    }
    this.loading = true;
    this.mealTypeService.putMealType(this.mealType, this.mealType.id).subscribe((response: any) => {
      this.loading = false;
      if (response.status) {
        this.toastr.success(response.message);
        let indexToUpdate = this.mealTypes.findIndex((mealType: MealType) => mealType.id === this.mealType.id);
        this.mealTypes[indexToUpdate] = response.data;
        this.mealType = new MealType();
        this.form?.resetForm(this.mealType);
        this.isUpdateButton = false;
        this.isSaveButton = true;
        this.formSubmitted = false;
      }
    });
  }
  cancelMealType() {
    this.mealType = new MealType();
    this.form?.resetForm(this.mealType);
    this.isSaveButton = true;
    this.isUpdateButton = false;
    this.formSubmitted = false;
  }
  editMealType(mealType: any) {
    this.mealType = mealType;
    this.isUpdateButton = true;
    this.isSaveButton = false;
  }

  deleteMealType(mealType: any) {
    Swal.fire({
      title: 'Transaction Type Delete',
      text: 'Are you want to delete this Transaction Type.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    }).then((result: any) => {
      if (result.value) {
        this.mealTypeService.deleteMealType(mealType.id).subscribe((response:any) => {
          if(response.status){
            this.mealTypes = this.mealTypes.filter((mealType: any)  => mealType !== mealType);
            this.toastr.success(response.message)
          }
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        this.toastr.warning('Cancel')
      }
    });
  }
}
