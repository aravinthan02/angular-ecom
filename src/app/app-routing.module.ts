import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductsComponent } from './products/products.component';
import { CartComponent } from './cart/cart.component';
import { EducationComponent } from './education/education.component';
import { SkillsComponent } from './skills/skills.component';
import { ContactComponent } from './contact/contact.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { ProjectComponent } from './project/project.component';
import { HomeComponent } from './home/home.component';
import { FormComponent } from './form/form.component';
import { ConfirmationComponent } from './confirmation/confirmation.component';
import { cartNotEmptyGuard } from './cart-not-empty.guard';
import { CrudComponent } from './crud/crud.component';
import { checkoutCompletedGuard } from './checkout-completed.guard';


const routes: Routes = [
  {path:'',redirectTo:'home',pathMatch:'full'},
  { path: 'products', component: ProductsComponent },
  {path:'cart',component:CartComponent},
  {path:'education',component:EducationComponent},
  {path:'skills',component:SkillsComponent},
  {path:'contact',component:ContactComponent},
  {path:'checkout',component:CheckoutComponent,canActivate:[cartNotEmptyGuard]},
  {path:'project',component:ProjectComponent},
  {path:'home',component:HomeComponent},
  {path:'form',component:FormComponent},
  {path:'confirmation',component:ConfirmationComponent,canActivate:[checkoutCompletedGuard]},
  {path:'crud',component:CrudComponent},


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
