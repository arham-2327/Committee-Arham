import { Location } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ActionSheetController, IonModal, NavController, ToastController } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { ApiIntegrationService } from '../services/api-integration.service';
import { Preferences } from '@capacitor/preferences';
import { ChangeDetectorRef, NgZone } from '@angular/core';


@Component({
  standalone:false,
  selector: 'app-committee-detail',
  templateUrl: './committee-detail.page.html',
  styleUrls: ['./committee-detail.page.scss'],
})
export class CommitteeDetailPage implements OnInit {
 

  constructor(
    private location: Location,
    private router: Router,
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private toastCtrl: ToastController,
    private ActionSheetCtrl: ActionSheetController,
    private apiService: ApiIntegrationService,
    private cdr:ChangeDetectorRef,
    private zone:NgZone
  ) {}

  normalizeCommittee(detail: any) {
  if (!detail) return detail;

  // ---- all-in-one cleaner (scoped inside this function) ----
  const num = (v: any, fallback: number | null = null): number | null => {
    if (v === null || v === undefined || v === '') return fallback;
    const s = String(v)
      // Arabic-Indic ٠١٢٣٤٥٦٧٨٩  → 0123456789
      .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d).toString())
      // Eastern Arabic ۰۱۲۳۴۵۶۷۸۹ → 0123456789
      .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d).toString())
      // remove thousand separators/spaces
      .replace(/[, ]+/g, '');
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : fallback;
  };

  // pull raw
  const instRaw = detail.installment ?? detail.monthly_amount;
  const nextRaw = detail.next_installment;

  // compute normalized numbers
  const installment = num(instRaw, 0) ?? 0;
  const next_installment = num(nextRaw, installment) ?? installment;

  // optionally normalize a few other numeric fields you display
  const participants = num(detail.participants, detail.participants) ?? detail.participants;
  const months_duration = num(detail.months_duration, detail.months_duration) ?? detail.months_duration;
  const total_amount = num(detail.total_amount, detail.total_amount) ?? detail.total_amount;

  // return one clean object
  return {
    ...detail,
    installment,
    next_installment,
    participants,
    months_duration,
    total_amount,
  };
}

ngOnInit() {
  this.today = new Date().toISOString().split('T')[0]
    this.paymentDate = this.today;
    this.route.paramMap.subscribe(async (params: any) => {
      this.committeeId = params.get('id');

      // 1. Try to get detail from Preferences using committeeDetails_<id> key
      const detailKey = `committeeDetails_${this.committeeId}`;
      const detailPref = await Preferences.get({ key: detailKey });
      let committeeDetailObj = detailPref.value ? JSON.parse(detailPref.value) : null;

      if (committeeDetailObj) {
        // Found in Preferences (newly created committee)
        this.zone.run(() => {
          this.committeeDetail = this.normalizeCommittee(committeeDetailObj);
          this.addedCount = this.committeeDetail.addedCount;
          this.totalCount = this.committeeDetail.participants;
          console.log(this.totalCount);
          this.nextDraw = this.committeeDetail.nextDraw;
          this.PaymentDetails = this.committeeDetail.payment_details;
          this.DefaultersList = this.committeeDetail.defaulters_list;
          this.InstallmentTimeLine = this.committeeDetail.installment_timeline;
          this.total_participants = this.committeeDetail.participants;
          this.committeeStartDate = this.committeeDetail.start_date;
          this.total_months = this.committeeDetail.months_duration;
          this.commiteeName = this.committeeDetail.name;
          this.committeeSummary = this.committeeDetail.summary;
          this.participantsList = this.committeeDetail.participants_list;
          this.committeeInstallment = this.committeeDetail?.installment;
          this.committeeNextInstallment = this.committeeDetail?.next_installment;
          this.cdr.detectChanges();
        });
      } else {
        // 2. Try to get from committeeList in Preferences
        const localCommittees = await Preferences.get({ key: 'committeeList' });
        const localList = localCommittees.value ? JSON.parse(localCommittees.value) : [];
        let localDetail = localList.find((c: any) => String(c.id) === String(this.committeeId));

        if (localDetail) {
          this.zone.run(() => {
            this.committeeDetail = this.normalizeCommittee(localDetail);
            this.addedCount = this.committeeDetail.addedCount;
            this.totalCount = this.committeeDetail.totalCount;
            this.nextDraw = new Date(this.committeeDetail.nextDraw);
            this.PaymentDetails = this.committeeDetail.payment_details;
            this.DefaultersList = this.committeeDetail.defaulters_list;
            this.InstallmentTimeLine = this.committeeDetail.installment_timeline;
            this.total_participants = this.committeeDetail.participants;
            this.committeeStartDate = this.committeeDetail.start_date;
            this.total_months = this.committeeDetail.months_duration;
            this.commiteeName = this.committeeDetail.name;
            this.committeeSummary = this.committeeDetail.summary;
            this.participantsList = this.committeeDetail.participants_list;
            this.committeeInstallment = this.committeeDetail?.installment;
            this.committeeNextInstallment = this.committeeDetail?.next_installment;
            this.cdr.detectChanges();
          });
        } else {
          // 3. Fallback to mock API
          this.apiService.get('committee-list').subscribe((committees: any[]) => {
            const found = committees.find(c => String(c.id) === String(this.committeeId));
            this.zone.run(() => {
              this.committeeDetail = this.normalizeCommittee(found);
              this.addedCount = this.committeeDetail.addedCount;
              this.totalCount = this.committeeDetail.totalCount;
              this.nextDraw = new Date(this.committeeDetail.nextDraw);
              console.log(this.nextDraw);
              this.PaymentDetails = this.committeeDetail.payment_details;
              this.DefaultersList = this.committeeDetail.defaulters_list;
              this.InstallmentTimeLine = this.committeeDetail.installment_timeline;
              this.total_participants = this.committeeDetail.participants;
              this.committeeStartDate = this.committeeDetail.start_date;
              this.total_months = this.committeeDetail.months_duration;
              this.commiteeName = this.committeeDetail.name;
              this.committeeSummary = this.committeeDetail.summary;
              this.participantsList = this.committeeDetail.participants_list;
              this.committeeInstallment = this.committeeDetail.installment;
              this.committeeNextInstallment = this.committeeDetail.next_installment;
              this.cdr.detectChanges();
            });
            
          });
        }
      }
       console.log(this.nextDraw);
      // Get turn order and method from Preferences
      const committeeTurnsOrder: any = await Preferences.get({ key: `committee/${this.committeeId}/Turn Order:` });
      this.committeeTurnsOrderValue = committeeTurnsOrder.value ? JSON.parse(committeeTurnsOrder.value) : null;
      const committeeTurnsMethod = await Preferences.get({ key: `committee/${this.committeeId}/Turn Method:` });
      this.committeeTurnsMethodValue = committeeTurnsMethod.value ? JSON.parse(committeeTurnsMethod.value) : null;
    });
  }
 
  
@ViewChild('AddMemberModal' , {read:IonModal}) modal!: IonModal;
  today:any;
  isModalOpen = false;
  total_participants:any = 10;
  current_participants:any = 10;
  paid_participants:any = 9;
   collected_payment:any = 90000;
   pending_payment:any = 10000; 
  committeeStartDate:Date = new Date (2025,6,1);
  total_months:number = 10;
  dueDay:number = 10; 
  committeeTurnsOrderValue:any;
 committeeTurnsMethodValue:any;
 committeeInstallment:any;
 committeeNextInstallment:any;
  Attachment:any;
  addedCount :any ;
  totalCount :any;
  nextDraw: any ;
  committeeId:any;
  PaymentDetails:any[] = [];
  DefaultersList:any[] = [];
  InstallmentTimeLine:any[]=[];
  commiteeName:any ;
   committeeDetail:any;
   committeeSummary:any;
   participantsList:any[] = []

  selectedInstallment: any = null;
  selectedInstallmentSummary:any;
     newMember:any = {
      name:'',
      email:'',
      phone:'',
      profile_pic:''
 } 
 detailOpen = false;
 tab: 'participants' | 'summary' | 'proofs' = 'participants';
  selectedInstallmentIndex: number | null = null; 
showModal = false;
paymentDate:any;
CommitteePopoverOpts = {
  cssClass: 'turns-popover',   // key to style the popover
  showBackdrop: true,
  animated: true
};

  menuEvent: any = null;               // popover open karne ke liye event
selectedPayment: any = null;       // jis committee par menu khula
 
openMenu(ev: Event, payment: any) {
  this.menuEvent = ev;               // event reference popover ko dena zaroori hai
  this.selectedPayment = payment;
}

closeMenu() {
  this.menuEvent = null;
}
   goToParticipants()
  {
    this.router.navigate([`/committee-detail/${this.committeeId}/participants`])
  }

  goToDrawing()
 {
  this.router.navigate([`/committee-detail/${this.committeeId}/drawing-turns`])
 }


 async captureImage(): Promise<string | null> {
  
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      saveToGallery: false,
      resultType: CameraResultType.Base64, 
      source: CameraSource.Prompt,
      promptLabelHeader: 'Select Photo',
      promptLabelPhoto: 'From Gallery',
      promptLabelPicture: 'Use Camera'
    });

    if (!image?.base64String) return null;

    const pic = image.format === 'png' ? 'image/png' : 'image/jpeg';
    return `data:${pic};base64,${image.base64String}`;
}

async takePhoto(kind: 'member' | 'winner' | 'proof') {
  const dataUrl = await this.captureImage();
  if (!dataUrl) return;

  if (kind === 'member') {
    this.newMember = this.newMember || { name: '', email: '', phone: '' , profile_pic:'' };
    this.newMember.profile_pic = dataUrl;     // <-- will go with newMember object
  } 
  else if (kind === 'winner') {
   this.zone.run(() => {                
      this.Attachment = dataUrl;         
    });
    console.log(this.Attachment)
  } 
  else { 
    this.Attachment = dataUrl; 
  }
}

async uploadPicture() {
  try {
    const dataUrl = this.Attachment;
    if (!dataUrl) {
      this.provideToast('Please select a photo first.', 'toast-danger');
      return;
    }

    const inst =
      this.selectedInstallment ||
      ((typeof this.selectedInstallmentIndex === 'number' && this.selectedInstallmentIndex >= 0)
        ? this.InstallmentTimeLine?.[this.selectedInstallmentIndex]
        : null);

    if (!inst) {
      this.provideToast('No installment context found.', 'toast-danger');
      return;
    }

    inst.winner_proof = dataUrl;
    this.selectedInstallment = inst;
    console.log(this.selectedInstallment.winner_proof)

    this.Attachment = null;

    console.log(this.committeeDetail)
    
    await Preferences.set({key: `committeeDetails_${this.committeeId}` , value:JSON.stringify(this.committeeDetail)})

    this.cdr?.detectChanges?.();
    this.provideToast('Winner proof attached.', 'toast-success');



  } catch (e) {
    console.error('uploadPicture error:', e);
    this.provideToast('Could not attach picture.', 'toast-danger');
  }
}

async addMember()
  {
    this.modal.dismiss(); 
    this.isModalOpen = false

     const newMember = {
    id: this.participantsList.length + 1,
    name: this.newMember.name,
    email: this.newMember.email,
    phone: this.newMember.phone,
    status: 'Added',
    profile_pic: this.newMember.profile_pic 
  };

  console.log(newMember);

  if (this.participantsList.length < this.totalCount)
{
  this.participantsList.push(newMember);
  this.addedCount = this.addedCount + 1;
    
  if (this.committeeDetail && this.committeeDetail.participants_list) {
    this.committeeDetail.participants_list = this.participantsList;
    this.committeeDetail.addedCount = this.addedCount;
  }

  await Preferences.set({
    key: `committeeDetails_${this.committeeId}` , value:JSON.stringify(this.committeeDetail)
  }).then(()=>{
     this.provideToast('Member added!', 'toast-success');
   this.newMember = { name: '', email: '', phone: '' , status:'' , profile_picture:'' };
  }) 
}  
  else 
   {
     this.provideToast('Participant Limit Reached!' , 'toast-danger');
     this.newMember = { name: '', email: '', phone: '' , status:'' , profile_picture:'' };
   }
}

  
//     async takePicture() {
//   const image = await Camera.getPhoto({
//     quality: 90,
//     allowEditing: false,
//     saveToGallery:false,
//     resultType: CameraResultType.DataUrl,
//     source:CameraSource.Prompt
//   });

//   if (image && image.dataUrl)
//   {
//     this.Attachment = image.dataUrl;
//     console.log('Committee Attachment: ' , this.Attachment);
//   }  

// };


getWinnerByIndex(instIndex: number): any {

  if (this.committeeTurnsOrderValue)
  {
     return this.committeeTurnsOrderValue.find((p: any) => p.draw_no === instIndex + 1) || null;
  }

}
  
  paidAt:any = new Date(2025,7,2)
   dueDate:any = new Date(2025,7,10)
   paidDate:any = this.paidAt.toDateString()
   paymentStatus:any;
    
   currentDate:Date = new Date()
  
  //  getPaymentStatus(paidDate:any , dueDate:any)
  //  {
  //    const today:Date = new Date;

  //    if (this.paidDate)
  //    {
  //        this.paymentStatus = 'Paid'
  //    }
  //    else if (today < dueDate && !this.paidDate )
  //    {
  //     this.paymentStatus = 'Pending'
  //    }
  //    else if (today > dueDate && !this.paidDate)
  //    {
  //     this.paymentStatus = 'Defaulter'
  //    }
  //  }
  
   async openActions()
   {
      const actionSheet = await this.ActionSheetCtrl.create({
        header: 'Actions',
        buttons:[
          {
            text:'Remind' , icon:'notifications' , role:'destructive'
          },
          {
            text:'Remove' , icon:'trash' , role:'destructive'
          }
        ]
      })
      await actionSheet.present(); 
   }

  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }

  

  startNow()
  {
    this.provideToast('Committee Activated.' , 'toast-success')
    this.router.navigate(['/tabs/home']);

  }

 goBack()
 {
    this.location.back();
    // this.router.navigate(['/committee-list'])
    // this.navCtrl.navigateBack('/tabs/committee-list')
 }

 async provideToast(message:any , cssClass:any)
 {
   const toast = await this.toastCtrl.create({
     message,
     cssClass,
     duration:1000,    
   })
   await toast.present();
 }

 openInstallmentDetail(installment: any , index:any) {
  this.selectedInstallment = installment;
  this.selectedInstallmentIndex = index;
  console.log(this.selectedInstallment);
  this.PaymentDetails = this.selectedInstallment.installment_payments;
  console.log(this.PaymentDetails);
  this.DefaultersList = this.selectedInstallment.defaulters_list;
  console.log(this.DefaultersList);
  this.selectedInstallmentSummary = this.selectedInstallment.summary;
  this.detailOpen = true;
}



getDefaultersForInstallment(installment: any) {
  // For completed, no defaulters; for upcoming, mark all as pending
  if (installment.installment_status === 'Completed') return [];
  return this.participantsList.filter(p => p.status === 'Defaulter').map(p => ({
    user_name: p.name,
    overdue: '2 Days',
    installment_amount: this.committeeDetail.installment,
    payment_date: '',
    payment_status: 'Defaulter',
    profile_pic: p.profile_pic
  }));
}

onDateChange(ev: CustomEvent) {
    const iso = ev.detail.value as string;             // e.g. '2025-08-22'
    if (!iso) return;

    // Normalize both to midnight for fair comparison
    const picked = new Date(iso);
    picked.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (picked >= today) {
      this.paymentDate = iso;
      this.showModal = true; // open modal
    }
     else  {
      this.showModal = false; // do nothing for past dates
    }
  }

payNow(selectedPayment:any)
{
  
  this.zone.run(()=>{
   this.closeMenu()
  this.showModal = true;
  })
  this.selectedPayment = selectedPayment
  
  console.log(this.selectedPayment);
}

async paymentDone() {

  const toNum = (v: any, fb = 0) => {
    if (v === null || v === undefined) return fb;
    const s = String(v)
      .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d).toString()) 
      .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d).toString()) 
      .replace(/[^0-9.\-]/g, ''); 
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : fb;
  };
  const money = (n: number) => `Rs ${Math.max(0, Math.round(n)).toLocaleString('en-PK')}`;

  
  if (!this.selectedPayment) {
    this.provideToast('No participant selected.', 'toast-danger');
    return;
  }

  
  const method = (this.selectedPayment.payment_method ?? '').toString().trim().replace(/\s+/g, ' ');
  if (!method) {
    this.provideToast('Please select a payment method.', 'toast-danger');
    return;
  }
  this.selectedPayment.payment_method = method;

  // ---------- 2) date ----------
  const todayIso = new Date().toISOString().split('T')[0];
  if (!this.selectedPayment.pay_date) this.selectedPayment.pay_date = todayIso;

  // ---------- 3) mark paid + ensure amount ----------
  const perInstallment =
    toNum(this.selectedPayment.amount) ||
    toNum(this.committeeDetail?.installment ?? this.committeeInstallment ?? 0);

  if (!toNum(this.selectedPayment.amount)) {
    this.selectedPayment.amount = String(perInstallment);
  }

  this.selectedPayment.payment_status = 'Paid';

  // ---------- 4) find the right installment ----------
  const inst =
    this.selectedInstallment ||
    ((typeof this.selectedInstallmentIndex === 'number' && this.selectedInstallmentIndex >= 0)
      ? this.InstallmentTimeLine?.[this.selectedInstallmentIndex]
      : null) 
   

  if (inst) {
    const payments: any[] = Array.isArray(inst.installment_payments)
      ? inst.installment_payments
      : (Array.isArray(this.PaymentDetails) ? this.PaymentDetails : []);

   

    // ---------- 5) recompute summary (paidBy, collected, pending, progress) ----------
    const totalPeople = payments.length || toNum(this.committeeDetail?.participants, 0);

    // prefer an explicit total amount if present; else perInstallment * participants
    const totalAmount =
      toNum(inst.installment_total_amount) || (perInstallment * totalPeople);

    const collected = payments.reduce((sum, p) => {
      if (p?.payment_status === 'Paid') {
        return sum + (toNum(p?.amount) || perInstallment);
      }
      return sum;
    }, 0);

    const pending = Math.max(totalAmount - collected, 0);
    const paidCount = payments.filter(p => p?.payment_status === 'Paid').length;
    const progress = totalPeople > 0 ? (paidCount / totalPeople) : 0;

    inst.summary = {
      ...(inst.summary || {}),
      paidBy: `${paidCount}/${totalPeople}`,
      progress,                                 
      paymentsReceivedBy: 'Committee Manager',
      collected: money(collected),              
      pending: money(pending)                   
    };

    if (totalPeople > 0 && paidCount === totalPeople) {
      inst.installment_status = 'Completed';
    }
  }
  
  this.selectedInstallmentSummary = inst.summary;
this.cdr.detectChanges();
  
  if (this.committeeId && this.committeeDetail) {
    await Preferences.set({
      key: `committeeDetails_${this.committeeId}`,
      value: JSON.stringify(this.committeeDetail)
    });
  }

  console.log('Updated new committee detail saved to Preferences:', this.committeeDetail);

  // ---------- 7) close + toast ----------
  this.showModal = false;
  this.cdr.detectChanges();
  this.provideToast('Committee Payment Done.', 'toast-success');
}






}



