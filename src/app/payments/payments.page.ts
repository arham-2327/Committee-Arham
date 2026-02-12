import { Location } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { ToastController } from '@ionic/angular';
import { ApiIntegrationService } from '../services/api-integration.service';
import { Preferences } from '@capacitor/preferences';

@Component({
  standalone:false,
  selector: 'app-payments',
  templateUrl: './payments.page.html',
  styleUrls: ['./payments.page.scss'],
})
export class PaymentsPage implements OnInit {
  

  constructor( private cdr:ChangeDetectorRef , private location:Location , private toastCtrl:ToastController , private apiService:ApiIntegrationService) { }
 
  ngOnInit()
  {
     this.today = new Date().toISOString().split('T')[0]
    this.paymentDate = this.today;
  }

 async ionViewWillEnter() {
      const storedCommittees = await Preferences.get({key:'committeeList'}) 
   this.committeeList = storedCommittees.value? JSON.parse(storedCommittees.value) : null;
   console.log('Stored Committees:' , this.committeeList)
    this.getActiveCommittees();
    
  }

  today:any = new Date().toISOString()
  committeeList:any[] = [];
  activeCommitteesList:any[] = []
//  CommitteeName: any;

selectedCommitteeId:any;
selectedCommittee:any;
selectedCommitteeDetail:any;
selectedCommitteeParticipants:any;
InstallmentTimeLine:any;
paymentDetails:any
CommitteePopoverOpts = {
  cssClass: 'turns-popover',   // key to style the popover
  showBackdrop: true,
  animated: true
};

 paymentDate:any;
 Attachment:any;
 showModal = false;
 segmentValue:any = 'monthly'

 
toStr = (id:any)=> id == null ? '' : String(id); 

  getActiveCommittees()
  {
    this.activeCommitteesList = this.committeeList.filter((c)=> c.status === 'Active' ) 
    console.log(this.activeCommitteesList);
  
     if (!this.selectedCommitteeId && this.activeCommitteesList.length)
     {
       this.selectedCommitteeId = this.activeCommitteesList[0].id;
        this.onCommitteeChange(this.selectedCommitteeId) 
     }  
  }

 
 async onCommitteeChange(id: any) {
  this.selectedCommitteeId = String(id);

  // 1) find in mock list (fallback)
  const mock = this.activeCommitteesList?.find(
    (c: any) => String(c.id) === this.selectedCommitteeId
  ) || null;

  // 2) try Preferences (preferred if present)
  
  const prefRes = await Preferences.get({ key: `committeeDetails_${this.selectedCommitteeId}` });

  let prefDetail: any = null;
  if (prefRes?.value) {
    try {
      prefDetail = JSON.parse(prefRes.value);
    } catch {
      prefDetail = null;
    }
  }

  this.selectedCommitteeDetail = prefDetail ?? (mock ? { ...mock } : null);
  this.selectedCommittee = mock;
  this.selectedCommitteeParticipants =
    this.selectedCommitteeDetail?.participants_list ??
    mock?.participants_list ??
    [];
  this.InstallmentTimeLine = this.selectedCommitteeDetail.installment_timeline;
  this.paymentDetails = this.selectedCommitteeDetail.payment_details; 
 
  console.log('Selected Committee:', this.selectedCommittee);
  console.log('Selected Committee Detail:', this.selectedCommitteeDetail);
  console.log('Selected Committee Participants:', this.selectedCommitteeParticipants);
}

selectedInstallmentIndex: number | null = null;
selectedInstallment: any = null;
selectedInstallmentSummary:any
selectedParticipant:any;
selectedParticipantId: any = null;
selectedParticipantObj: any = null;

selectedInstallmentPaymentAll: any[] = [];
selectedInstallmentPaymentForParticipant: any | null = null;

ordinal(n: number): string {
  const s = ["th","st","nd","rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

selectChange(kind: 'installment' | 'participant', value: any) {
  const timeline = this.selectedCommitteeDetail?.installment_timeline || [];
  const participants = this.selectedCommitteeParticipants || [];

  if (kind === 'installment') {
    this.selectedInstallmentIndex = value;
    this.selectedInstallment = timeline[value] || null;
    this.selectedInstallmentSummary = this.selectedInstallment?.summary || null;
  } else {
    this.selectedParticipantId = value;
    this.selectedParticipantObj = participants.find((p: any) => String(p.id) === String(value)) || null;
  }

  // ----- compute filtered result (only when an installment is selected) -----
  const inst = this.selectedInstallment;
  const payments = Array.isArray(inst?.installment_payments) ? inst.installment_payments : [];
  this.selectedInstallmentPaymentAll = payments;
  console.log(this.selectedInstallmentPaymentAll)
  // if no participant picked yet, clear filtered row and exit
  if (!this.selectedParticipantId) {
    this.selectedInstallmentPaymentForParticipant = null;
    this.cdr.detectChanges();
    return;
  }

  // try to match by participant_id; fallback to name
  const keyName = (this.selectedParticipantObj?.name || '').toString().trim().toLowerCase();
  const row =
    payments.find((r: any) => String(r?.participant_id) === String(this.selectedParticipantId)) ||
    payments.find((r: any) => (r?.name || '').toString().trim().toLowerCase() === keyName) ||
    null;

  this.selectedInstallmentPaymentForParticipant = row;
  console.log(this.selectedInstallmentPaymentForParticipant)
  this.cdr.detectChanges();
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

  
  if (!this.selectedInstallmentPaymentForParticipant) {
    this.provideToast('No participant payment selected.', 'toast-danger');
    return;
  }

  
  const method = (this.selectedInstallmentPaymentForParticipant.payment_method ?? '').toString().trim().replace(/\s+/g, ' ');
  if (!method) {
    this.provideToast('Please select a payment method.', 'toast-danger');
    return;
  }
  this.selectedInstallmentPaymentForParticipant.payment_method = method;

  // ---------- 2) date ----------
  const todayIso = new Date().toISOString().split('T')[0];
  if (!this.selectedInstallmentPaymentForParticipant.pay_date) this.selectedInstallmentPaymentForParticipant.pay_date = todayIso;

  // ---------- 3) mark paid + ensure amount ----------
  const perInstallment =
    toNum(this.selectedInstallmentPaymentForParticipant.amount) ||
    toNum(this.selectedCommitteeDetail?.installment);

  if (!toNum(this.selectedInstallmentPaymentForParticipant.amount)) {
    this.selectedInstallmentPaymentForParticipant.amount = String(perInstallment);
  }

  this.selectedInstallmentPaymentForParticipant.payment_status = 'Paid';

  // ---------- 4) find the right installment ----------
  const inst =
    this.selectedInstallment ||
    ((typeof this.selectedInstallmentIndex === 'number' && this.selectedInstallmentIndex >= 0)
      ? this.InstallmentTimeLine?.[this.selectedInstallmentIndex]
      : null) 
   

  if (inst) {
    const payments: any[] = Array.isArray(inst.installment_payments)
      ? inst.installment_payments
      : (Array.isArray(this.paymentDetails) ? this.paymentDetails : []);

   

    // ---------- 5) recompute summary (paidBy, collected, pending, progress) ----------
    const totalPeople = payments.length || toNum(this.selectedCommitteeDetail?.participants, 0);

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
  
  if (this.selectedCommitteeId && this.selectedCommitteeDetail) {
    await Preferences.set({
      key: `committeeDetails_${this.selectedCommitteeId}`,
      value: JSON.stringify(this.selectedCommitteeDetail)
    });
  }

  console.log('Updated new committee detail saved to Preferences:', this.selectedCommitteeDetail);

  // ---------- 7) close + toast ----------
  this.showModal = false;
  this.cdr.detectChanges();
  this.provideToast('Committee Payment Done.', 'toast-success');
}

  onDateChange(ev: CustomEvent) {
    const iso = ev.detail.value as string;             // e.g. '2025-08-22'
    if (!iso) return;

    // Normalize both to midnight for fair comparison
    const picked = new Date(iso);
    picked.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (picked >= today && this.selectedInstallmentPaymentForParticipant?.payment_status === 'Pending'  ) {
      this.paymentDate = iso;
      this.showModal = true; // open modal
    }
     else  {
      this.showModal = false; // do nothing for past dates
      this.provideToast('Installment has already been paid.' , 'toast-danger');
    }
  }
   
  async takePicture() {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      saveToGallery:false,
      resultType: CameraResultType.DataUrl,
      source:CameraSource.Prompt
    });
  
    if (image && image.dataUrl)
    {
      this.Attachment = image.dataUrl;
      console.log('Committee Attachment: ' , this.Attachment);
    }  
  
  };

  goBack()
  {
    this.location.back();
  }


async provideToast(message:any , cssClass:any)
{
   const toast = await this.toastCtrl.create({
     message,
     cssClass,
     duration:500 
   })
   await toast.present()
}


}
