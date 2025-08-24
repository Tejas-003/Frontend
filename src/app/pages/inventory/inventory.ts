import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inventory',
  imports: [FormsModule, CommonModule],
  templateUrl: './inventory.html',
  styleUrls: ['./inventory.css'],
})
export class Inventory {
  httpClient = inject(HttpClient);
  inventoryDto: any;

  inventoryData = {
    productId: '',
    productName: '',
    stockAvailable: 0,
    reorderStock: 0,
  };

  ngOnInit(): void {
    this.inventoryDetails();
  }

  inventoryDetails() {
    let apiUrl = 'https://localhost:7205/api/Inventory';

    this.httpClient.get(apiUrl).subscribe((data) => {
      this.inventoryDto = data;
      console.log(this.inventoryDto);
    });
  }

  onDelete(productId: any){
    //alert('Delete'+productId);
    const isDelete= confirm("Do you want to delete?");
    if(isDelete){
      let apiUrl = `https://localhost:7205/api/Inventory?ProductId=${productId}`;
      this.httpClient.delete(apiUrl).subscribe(data=>{
        console.log(data);
        this.inventoryDetails();
      })
    }
  }
  onSubmit(): void {
    let apiUrl = "https://localhost:7205/api/Inventory";
    let httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Tejas-auth-token',
        'Content-Type': 'application/json',
      }),
    };
    this.httpClient.post(apiUrl, this.inventoryData, httpOptions).subscribe({
      next: (v) => console.log(v),
      error: (e) => console.log(e),
      complete: () => {
        alert('Form Submitted' + JSON.stringify(this.inventoryData));
        this.inventoryDetails();
      },
    });
  }
}
