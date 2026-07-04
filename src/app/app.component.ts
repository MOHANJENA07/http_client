import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Angular HTTP Client Example';
  
  users: any[] = [];
  newUser = { name: '', email: '' };
  apiURL = 'https://jsonplaceholder.typicode.com/users'; // Sample API

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getUsers();
  }

  // GET Request
  getUsers() {
    this.http.get<any[]>(this.apiURL).subscribe(
      data => this.users = data,
      err => console.error(err)
    );
  }

  // POST Request
  addUser() {
    if(this.newUser.name && this.newUser.email) {
      this.http.post(this.apiURL, this.newUser).subscribe(
        data => {
          console.log('User Added:', data);
          this.users.push(data); // show in list
          this.newUser = { name: '', email: '' }; // reset form
        },
        err => console.error(err)
      );
    } else {
      alert('Please enter name and email');
    }
  }
}
