import {Component, OnInit, ViewChild} from '@angular/core';
import {NgForm} from "@angular/forms";
import {Item} from "../model/common-setup/item";
import {Title} from "@angular/platform-browser";
import {ItemService} from "../service/common-setup/item.service";
import {ToastrService} from "ngx-toastr";
import Swal from "sweetalert2";

@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrl: './item.component.css'
})
export class ItemComponent implements OnInit{
  @ViewChild('myForm') form: NgForm | undefined;
  item:any = new Item();
  items: any = [];
  isSaveButton: boolean = true;
  isUpdateButton: boolean = false;

  loading: boolean = false;
  formSubmitted: boolean = false;

  constructor(private titleService: Title,
              private itemService: ItemService,
              private toastr: ToastrService) {
    this.titleService.setTitle('Transaction Type');
  }

  ngOnInit() {
    this.getItem()
  }

  getItem() {
    this.itemService.getItem().subscribe((response: any) => {
      this.items = response.data;
    })
  }

  postItem() {
    this.formSubmitted = true;
    if (!this.form?.valid) {
      this.toastr.error('Please fill out the form correctly before submitting.');
      return;
    }
    this.loading = true;
    this.item.active = true;
    this.itemService.postItem(this.item).subscribe((response: any) => {
      this.loading = false;
      if (response.status) {
        this.item = new Item();
        this.form?.resetForm(this.item);
        this.toastr.success(response.message)
        this.items.push(response.data);
        this.formSubmitted = false;
      }
    })
  }

  putItem() {
    this.formSubmitted = true;
    if (!this.form?.valid) {
      this.toastr.error('Please fill out the form correctly before submitting.');
      return;
    }
    this.loading = true;
    this.itemService.putItem(this.item, this.item.id).subscribe((response: any) => {
      this.loading = false;
      if (response.status) {
        this.toastr.success(response.message);
        let indexToUpdate = this.items.findIndex((item: Item) => item.id === this.item.id);
        this.items[indexToUpdate] = response.data;
        this.item = new Item();
        this.form?.resetForm(this.item);
        this.isUpdateButton = false;
        this.isSaveButton = true;
        this.formSubmitted = false;
      }
    });
  }
  cancelItem() {
    this.item = new Item();
    this.form?.resetForm(this.item);
    this.isSaveButton = true;
    this.isUpdateButton = false;
    this.formSubmitted = false;
  }
  editItem(item: any) {
    this.item = item;
    this.isUpdateButton = true;
    this.isSaveButton = false;
  }

  deleteItem(item: any) {
    Swal.fire({
      title: 'Transaction Type Delete',
      text: 'Are you want to delete this Transaction Type.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    }).then((result: any) => {
      if (result.value) {
        this.itemService.deleteItem(item.id).subscribe((response:any) => {
          if(response.status){
            this.items = this.items.filter((item: any)  => item !== item);
            this.toastr.success(response.message)
          }
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        this.toastr.warning('Cancel')
      }
    });
  }
}
