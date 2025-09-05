import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';

// --- ANGULAR MATERIAL MODULES ---
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule, MatChipInputEvent } from '@angular/material/chips';
import { TextFieldModule } from '@angular/cdk/text-field';
// MatIconModule is removed as we are using inline SVGs now.


// --- INTERFACES FOR DATA STRUCTURE ---
interface PersonalInfo {
  fullName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  address: string;
  linkedin: string;
  portfolio: string;
}

interface WorkExperience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  responsibilities: string;
}

interface Education {
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  details: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatChipsModule,
    MatSelectModule,
    TextFieldModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Main App Container -->
    <div class="bg-slate-50 min-h-screen font-sans text-slate-800">
      <header class="bg-white shadow-sm sticky top-0 z-10">
        <div class="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 class="text-2xl font-bold text-sky-600">ATS Resume Builder</h1>
          <button mat-flat-button color="primary" (click)="printResume()" class="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7V9h6v3z" clip-rule="evenodd" />
            </svg>
            Print / Save as PDF
          </button>
        </div>
      </header>

      <main class="container mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Form Section -->
        <form id="resume-form" class="form-container flex flex-col gap-6">
          <fieldset [disabled]="isFormLocked()" class="border-0 p-0 m-0">
          
          <!-- Personal Information Card -->
          <div class="bg-white p-6 rounded-xl shadow-md transition-shadow hover:shadow-lg">
            <h2 class="text-xl font-bold mb-2 text-slate-700">Personal Information</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
              <mat-form-field class="w-full">
                <mat-label>Full Name</mat-label>
                <input matInput [value]="personalInfo().fullName" (input)="updatePersonalInfo('fullName', $event)" />
              </mat-form-field>
              <mat-form-field class="w-full">
                <mat-label>Email</mat-label>
                <input matInput type="email" [value]="personalInfo().email" (input)="updatePersonalInfo('email', $event)" />
              </mat-form-field>

              <div class="flex gap-2 items-start sm:col-span-1">
                <mat-form-field class="w-1/3">
                  <mat-label>Code</mat-label>
                  <mat-select [value]="personalInfo().countryCode" (selectionChange)="updatePersonalInfo('countryCode', $event)" panelClass="custom-mat-select-panel">
                    @for(code of countryCodes; track code) {
                      <mat-option [value]="code">{{code}}</mat-option>
                    }
                  </mat-select>
                </mat-form-field>
                <mat-form-field class="w-2/3">
                  <mat-label>Phone Number</mat-label>
                  <input matInput type="tel" [value]="personalInfo().phoneNumber" (input)="updatePersonalInfo('phoneNumber', $event)" />
                </mat-form-field>
              </div>

              <mat-form-field class="w-full">
                <mat-label>Address (City, State)</mat-label>
                <input matInput [value]="personalInfo().address" (input)="updatePersonalInfo('address', $event)" />
              </mat-form-field>
              <mat-form-field class="w-full sm:col-span-2">
                <mat-label>LinkedIn Profile URL</mat-label>
                <input matInput [value]="personalInfo().linkedin" (input)="updatePersonalInfo('linkedin', $event)" />
              </mat-form-field>
              <mat-form-field class="w-full sm:col-span-2">
                <mat-label>Portfolio/Website URL</mat-label>
                <input matInput [value]="personalInfo().portfolio" (input)="updatePersonalInfo('portfolio', $event)" />
              </mat-form-field>
            </div>
          </div>

          <!-- Professional Summary Card -->
          <div class="bg-white p-6 rounded-xl shadow-md transition-shadow hover:shadow-lg">
            <h2 class="text-xl font-bold mb-2 text-slate-700">Professional Summary</h2>
            <mat-form-field class="w-full">
                <mat-label>Summary</mat-label>
                <textarea matInput cdkTextareaAutosize #autosize="cdkTextareaAutosize" cdkAutosizeMinRows="3" placeholder="Write a brief summary of your career objectives and skills..." [value]="summary()" (input)="updateSummary($event)"></textarea>
            </mat-form-field>
          </div>

          <!-- Work Experience Card -->
          <div class="bg-white p-6 rounded-xl shadow-md transition-shadow hover:shadow-lg">
            <h2 class="text-xl font-bold mb-2 text-slate-700">Work Experience</h2>
            @for(exp of workExperience(); track $index) {
              <div class="border-t pt-4 mt-4 relative">
                <button mat-icon-button color="warn" (click)="removeWorkExperience($index)" class="absolute top-2 right-0">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clip-rule="evenodd" />
                  </svg>
                </button>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                  <mat-form-field class="w-full">
                    <mat-label>Company Name</mat-label>
                    <input matInput [value]="exp.company" (input)="updateWorkExperience($index, 'company', $event)" />
                  </mat-form-field>
                  
                  <mat-form-field class="w-full">
                    <mat-label>Role / Position</mat-label>
                    <mat-select [value]="isPredefinedRole(exp.role) ? exp.role : 'Other'" (selectionChange)="handleRoleChange($event, $index)" panelClass="custom-mat-select-panel">
                      @for(role of predefinedRoles; track role) {
                        <mat-option [value]="role">{{role}}</mat-option>
                      }
                      <mat-option value="Other">Other...</mat-option>
                    </mat-select>
                  </mat-form-field>

                  @if(!isPredefinedRole(exp.role)) {
                    <mat-form-field class="w-full sm:col-start-2">
                      <mat-label>Custom Role</mat-label>
                      <input matInput [value]="exp.role" (input)="updateWorkExperience($index, 'role', $event)" />
                    </mat-form-field>
                  }

                   <mat-form-field class="w-full">
                    <mat-label>Start Date</mat-label>
                    <input matInput placeholder="e.g., Jan 2020" [value]="exp.startDate" (input)="updateWorkExperience($index, 'startDate', $event)" />
                  </mat-form-field>
                   <mat-form-field class="w-full">
                    <mat-label>End Date</mat-label>
                    <input matInput placeholder="e.g., Present" [value]="exp.endDate" (input)="updateWorkExperience($index, 'endDate', $event)" />
                  </mat-form-field>
                  <mat-form-field class="w-full sm:col-span-2">
                    <mat-label>Responsibilities</mat-label>
                    <textarea matInput cdkTextareaAutosize #autosize="cdkTextareaAutosize" cdkAutosizeMinRows="3" placeholder="Key responsibilities and achievements. Use bullet points starting with '-'." [value]="exp.responsibilities" (input)="updateWorkExperience($index, 'responsibilities', $event)"></textarea>
                  </mat-form-field>
                </div>
              </div>
            }
            <button mat-stroked-button color="primary" (click)="addWorkExperience()" class="mt-4 w-full">Add Experience</button>
          </div>

          <!-- Education Card -->
           <div class="bg-white p-6 rounded-xl shadow-md transition-shadow hover:shadow-lg">
            <h2 class="text-xl font-bold mb-2 text-slate-700">Education</h2>
            @for(edu of education(); track $index) {
              <div class="border-t pt-4 mt-4 relative">
                <button mat-icon-button color="warn" (click)="removeEducation($index)" class="absolute top-2 right-0">
                   <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clip-rule="evenodd" />
                  </svg>
                </button>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                  <mat-form-field class="w-full">
                    <mat-label>Institution Name</mat-label>
                    <input matInput [value]="edu.institution" (input)="updateEducation($index, 'institution', $event)" />
                  </mat-form-field>
                  <mat-form-field class="w-full">
                    <mat-label>Degree / Certificate</mat-label>
                    <input matInput [value]="edu.degree" (input)="updateEducation($index, 'degree', $event)" />
                  </mat-form-field>
                   <mat-form-field class="w-full">
                    <mat-label>Start Date</mat-label>
                    <input matInput [value]="edu.startDate" (input)="updateEducation($index, 'startDate', $event)" />
                  </mat-form-field>
                   <mat-form-field class="w-full">
                    <mat-label>End Date</mat-label>
                    <input matInput [value]="edu.endDate" (input)="updateEducation($index, 'endDate', $event)" />
                  </mat-form-field>
                  <mat-form-field class="w-full sm:col-span-2">
                    <mat-label>Details</mat-label>
                    <textarea matInput cdkTextareaAutosize #autosize="cdkTextareaAutosize" cdkAutosizeMinRows="2" placeholder="Relevant coursework, honors, etc." [value]="edu.details" (input)="updateEducation($index, 'details', $event)"></textarea>
                  </mat-form-field>
                </div>
              </div>
            }
            <button mat-stroked-button color="primary" (click)="addEducation()" class="mt-4 w-full">Add Education</button>
          </div>
          
          <!-- Skills Card -->
          <div class="bg-white p-6 rounded-xl shadow-md transition-shadow hover:shadow-lg">
            <h2 class="text-xl font-bold mb-4 text-slate-700">Skills</h2>
            <mat-form-field class="w-full">
              <mat-label>Skills</mat-label>
              <mat-chip-grid #chipGrid aria-label="Enter skills">
                @for(skill of skills(); track skill) {
                  <mat-chip-row (removed)="removeSkill(skill)">
                    {{skill}}
                    <button matChipRemove [attr.aria-label]="'remove ' + skill">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                      </svg>
                    </button>
                  </mat-chip-row>
                }
                <input placeholder="New skill..."
                      [matChipInputFor]="chipGrid"
                      (matChipInputTokenEnd)="addSkill($event)"/>
              </mat-chip-grid>
            </mat-form-field>
          </div>
          
          <!-- Submission Card -->
          <div class="bg-white p-6 rounded-xl shadow-md transition-shadow hover:shadow-lg">
            <button mat-flat-button [color]="isFormLocked() ? 'accent' : 'primary'" (click)="toggleLock()" class="w-full h-12 text-lg flex items-center justify-center">
              @if(isFormLocked()) {
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                </svg>
              } @else {
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              }
              <span>{{ isFormLocked() ? 'Unlock to Edit' : 'Submit & Lock' }}</span>
            </button>
          </div>
          </fieldset>
        </form>

        <!-- Resume Preview Section -->
        <div id="resume-preview" class="resume-container bg-white p-8 md:p-10 rounded-xl shadow-lg lg:sticky top-24 self-start">
            <!-- Header -->
            <div class="text-center border-b-2 border-slate-200 pb-4">
                <h1 class="text-4xl font-bold text-slate-800">{{ personalInfo().fullName || 'Your Name' }}</h1>
                <div class="flex justify-center items-center flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-slate-500">
                    <span>{{ personalInfo().address || 'City, State' }}</span>
                    <span class="hidden sm:inline">&bull;</span>
                    <span>
                      {{ personalInfo().phoneNumber ? (personalInfo().countryCode + ' ' + personalInfo().phoneNumber) : '(123) 456-7890' }}
                    </span>
                    <span class="hidden sm:inline">&bull;</span>
                    <span>{{ personalInfo().email || 'your.email@example.com' }}</span>
                </div>
                 <div class="flex justify-center items-center flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-sky-600">
                    <a [href]="personalInfo().linkedin" target="_blank" class="hover:underline">{{ personalInfo().linkedin || 'linkedin.com/in/yourprofile' }}</a>
                    @if(personalInfo().portfolio) {
                      <span class="hidden sm:inline">&bull;</span>
                      <a [href]="personalInfo().portfolio" target="_blank" class="hover:underline">{{ personalInfo().portfolio || 'yourportfolio.com' }}</a>
                    }
                </div>
            </div>
            @if(summary()) {
              <div class="mt-6">
                  <h2 class="resume-section-title">Summary</h2>
                  <p class="text-sm leading-relaxed text-slate-600">{{ summary() }}</p>
              </div>
            }
            @if(workExperience().length > 0 && workExperience()[0].company) {
            <div class="mt-6">
                <h2 class="resume-section-title">Experience</h2>
                @for(exp of workExperience(); track $index) {
                  @if(exp.company) {
                    <div class="mt-4">
                        <div class="flex justify-between items-baseline">
                            <h3 class="font-bold text-slate-700">{{ exp.role || 'Role / Position' }}</h3>
                            <p class="text-sm font-medium text-slate-500">{{ exp.startDate || 'Start Date' }} - {{ exp.endDate || 'End Date' }}</p>
                        </div>
                        <p class="text-md font-semibold text-slate-600">{{ exp.company || 'Company Name' }}</p>
                        <ul class="mt-2 list-disc list-inside text-sm text-slate-600 space-y-1">
                            @for(resp of getResponsibilities(exp.responsibilities); track $index) {
                              <li>{{ resp.trim() }}</li>
                            }
                        </ul>
                    </div>
                  }
                }
            </div>
            }
            @if(education().length > 0 && education()[0].institution) {
            <div class="mt-6">
                <h2 class="resume-section-title">Education</h2>
                 @for(edu of education(); track $index) {
                  @if(edu.institution) {
                    <div class="mt-4">
                        <div class="flex justify-between items-baseline">
                            <h3 class="font-bold text-slate-700">{{ edu.degree || 'Degree / Certificate' }}</h3>
                            <p class="text-sm font-medium text-slate-500">{{ edu.startDate || 'Start Date' }} - {{ edu.endDate || 'End Date' }}</p>
                        </div>
                        <p class="text-md font-semibold text-slate-600">{{ edu.institution || 'Institution Name' }}</p>
                        <p class="text-sm text-slate-600 mt-1">{{ edu.details }}</p>
                    </div>
                  }
                 }
            </div>
            }
            @if(skills().length > 0) {
            <div class="mt-6">
                <h2 class="resume-section-title">Skills</h2>
                <p class="text-sm text-slate-600">{{ skills().join(' • ') }}</p>
            </div>
            }
        </div>
      </main>
    </div>
  `,
  styles: [`
    .resume-section-title {
      @apply text-lg font-bold text-sky-600 border-b-2 border-slate-200 pb-1 mb-2 uppercase tracking-wider;
    }
    mat-form-field {
        margin-bottom: -1.25em;
    }
    @media print {
      body * { visibility: hidden; }
      #resume-preview, #resume-preview * { visibility: visible; }
      #resume-preview {
        position: absolute; left: 0; top: 0; width: 100%;
        margin: 0; padding: 0; box-shadow: none; border-radius: 0; font-size: 10pt;
      }
      .form-container, header, fieldset { display: none; }
      h1, h2, h3 { page-break-after: avoid; }
      div { page-break-inside: avoid; }
    }
    ::ng-deep .custom-mat-select-panel .mat-mdc-option {
      background-color: #f0f9ff !important;
    }
    ::ng-deep .custom-mat-select-panel .mat-mdc-option:hover,
    ::ng-deep .custom-mat-select-panel .mat-mdc-option.mdc-list-item--selected {
        background-color: #e0f2fe !important;
    }
  `]
})
export class AppComponent {
  isFormLocked = signal(false);
  personalInfo = signal<PersonalInfo>({ fullName: '', email: '', countryCode: '+91', phoneNumber: '', address: '', linkedin: '', portfolio: '' });
  summary = signal('');
  workExperience = signal<WorkExperience[]>([this.createEmptyWorkExperience()]);
  education = signal<Education[]>([this.createEmptyEducation()]);
  skills = signal<string[]>([]);
  countryCodes = ['+1', '+44', '+91', '+61', '+81'];
  predefinedRoles = ['Software Developer', 'Project Manager', 'QA Engineer', 'Business Analyst', 'UX/UI Designer', 'DevOps Engineer', 'Data Scientist', 'Product Manager'];

  private createEmptyWorkExperience(): WorkExperience {
    return { company: '', role: '', startDate: '', endDate: '', responsibilities: '' };
  }
  private createEmptyEducation(): Education {
    return { institution: '', degree: '', startDate: '', endDate: '', details: '' };
  }
  
  isPredefinedRole(role: string): boolean {
    return this.predefinedRoles.includes(role) || role === '';
  }

  // Handles the logic for the role selection dropdown.
  handleRoleChange(event: MatSelectChange, index: number) {
    const value = event.value;
    this.workExperience.update(current => {
      const newExperiences = [...current];
      // If user selects "Other", we clear the role so they can type a custom one.
      // Otherwise, we set the role to the selected predefined value.
      newExperiences[index] = { ...newExperiences[index], role: value === 'Other' ? '' : value };
      return newExperiences;
    });
  }

  getResponsibilities(responsibilities: string): string[] {
    return responsibilities ? responsibilities.split('-').filter(r => r.trim() !== '') : [];
  }

  updatePersonalInfo(field: keyof PersonalInfo, event: Event | MatSelectChange) {
    const value = (event instanceof MatSelectChange)
        ? event.value
        : (event.target as HTMLInputElement).value;
    this.personalInfo.update(current => ({ ...current, [field]: value }));
  }
  
  updateSummary(event: Event) {
    this.summary.set((event.target as HTMLTextAreaElement).value);
  }

  addWorkExperience() {
    this.workExperience.update(exps => [...exps, this.createEmptyWorkExperience()]);
  }
  removeWorkExperience(index: number) {
    this.workExperience.update(exps => exps.filter((_, i) => i !== index));
  }
  updateWorkExperience(index: number, field: keyof WorkExperience, event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.workExperience.update(current => {
      const newExperiences = [...current];
      newExperiences[index] = { ...newExperiences[index], [field]: value };
      return newExperiences;
    });
  }

  addEducation() {
    this.education.update(edus => [...edus, this.createEmptyEducation()]);
  }
  removeEducation(index: number) {
    this.education.update(edus => edus.filter((_, i) => i !== index));
  }
  updateEducation(index: number, field: keyof Education, event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.education.update(current => {
      const newEdus = [...current];
      newEdus[index] = { ...newEdus[index], [field]: value };
      return newEdus;
    });
  }

  addSkill(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    if (value && !this.skills().includes(value)) {
      this.skills.update(skills => [...skills, value]);
    }
    event.chipInput!.clear();
  }
  removeSkill(skill: string): void {
    this.skills.update(skills => skills.filter(s => s !== skill));
  }
  
  // Toggles the disabled state of the entire form.
  toggleLock() {
    this.isFormLocked.update(v => !v);
  }

  printResume() {
    window.print();
  }
}

