import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiIntegrationService } from '../../../services/api-integration.service';
import { Preferences } from '@capacitor/preferences';

@Component({
  standalone:false,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  email: string = '';
  password: string = '';
  error: string = '';
  token:any = '';

  constructor(
    private location: Location,
    private router: Router,
    private apiService: ApiIntegrationService
  ) {}

  ngOnInit() {}

  Login() {
    this.apiService.login({ email: this.email, password: this.password }).subscribe(
     async (res: any) => {
        if (res?.success) {
          console.log('Login successful', res)
          this.token = res.token;
          await Preferences.set({ key:'Token' , value:JSON.stringify(this.token)})
          await Preferences.set({ key:'User' , value:JSON.stringify(res.user)})
          this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
        } else {
          this.error = 'Invalid credentials';
        }
      },
      (err: any) => {
        this.error = 'Login failed';
      }
    );
  }

  forgotPassword()
  {
    this.router.navigateByUrl('/auth/forgot-password');
  }
}
