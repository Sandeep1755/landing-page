/**
 * Dhawan Hospital, Panchkula - Interactive Landing Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initAppointmentForm();
  initDoctorModals();
  initPackageModals();
  initSpecialtyModals();
  initModalCloseHandlers();
  initSmoothScroll();
});

/* --------------------------------------------------------------------------
   1. Scroll Reveal Animations (Intersection Observer)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-fade-up');
  
  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   2. Smooth Scrolling to Anchor Targets
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. Appointment Booking Form Handling
   -------------------------------------------------------------------------- */
function initAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  const dateInput = document.getElementById('preferredDate');
  
  // Set minimum date to today
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const fullName = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const department = document.getElementById('department').value;
      const date = document.getElementById('preferredDate').value;
      const concern = document.getElementById('healthConcern').value.trim();
      const message = document.getElementById('patientMessage').value.trim();

      // Simple validation check
      if (!fullName || !phone || !email || !department) {
        alert('Please fill in all required fields (Name, Phone, Email, Department).');
        return;
      }

      // Generate a consultation reference ID
      const refId = 'DH-' + Math.floor(100000 + Math.random() * 900000);
      
      showSuccessModal({
        refId,
        fullName,
        phone,
        department,
        date: date || 'Earliest available slot'
      });

      form.reset();
    });
  }
}

/* --------------------------------------------------------------------------
   4. Doctor Profile Data & Modal Handlers
   -------------------------------------------------------------------------- */
const doctorProfiles = {
  'dr-kuldeep': {
    name: 'Dr. Kuldeep Dhawan',
    role: 'Co-Founder & Senior Consultant Physician',
    image: 'assets/images/doc-kuldeep.jpg',
    specialty: 'Internal Medicine & Critical Care',
    experience: '30+ Years Experience',
    bio: 'Dr. Kuldeep Dhawan has been a cornerstone of clinical excellence and compassionate healthcare leadership in the Panchkula and Tricity region for over three decades.',
    qualifications: 'MBBS, MD (Medicine), Senior Fellow',
    opdTimings: 'Mon – Sat: 10:00 AM – 2:00 PM & 5:00 PM – 7:30 PM',
    focusAreas: ['Complex Internal Medicine', 'Hypertension & Diabetes Management', 'Geriatric Care', 'Preventive Cardiology']
  },
  'dr-sarita': {
    name: 'Dr. Sarita Dhawan',
    role: 'Co-Founder & Senior Consultant',
    image: 'assets/images/doc-sarita.jpg',
    specialty: 'Women’s Health & Family Medicine',
    experience: '28+ Years Experience',
    bio: 'Dr. Sarita Dhawan brings empathetic, dedicated, and comprehensive healthcare solutions for families, focusing on proactive wellness and holistic patient recovery.',
    qualifications: 'MBBS, DGO, Senior Medical Consultant',
    opdTimings: 'Mon – Sat: 10:30 AM – 1:30 PM & 5:30 PM – 7:00 PM',
    focusAreas: ['Comprehensive Family Medicine', 'Women Wellness & Preventive Screenings', 'Menopause Counseling', 'Adolescent Healthcare']
  },
  'dr-shriya': {
    name: 'Dr. Shriya Dhawan',
    role: 'Consultant — Laparoscopic & GI Surgeon',
    image: 'assets/images/doc-shriya.jpg',
    specialty: 'Laparoscopic & Bariatric Surgery',
    experience: '12+ Years Experience',
    bio: 'Specializing in advanced minimally invasive keyhole procedures, laparoscopic GI surgeries, hernia repair, and modern metabolic weight management techniques.',
    qualifications: 'MBBS, MS (General Surgery), FMAS, FIAGES',
    opdTimings: 'Mon – Sat: 11:00 AM – 3:00 PM',
    focusAreas: ['Advanced Laparoscopic Cholecystectomy', 'Minimally Invasive Hernia Repair', 'Bariatric & Metabolic Procedures', 'GI Endoscopy & Laser Surgery']
  },
  'dr-simran': {
    name: 'Dr. Simran Dhawan',
    role: 'Consultant — Obstetrics & Gynaecology',
    image: 'assets/images/doc-simran.jpg',
    specialty: 'Obstetrics & Gynaecology',
    experience: '11+ Years Experience',
    bio: 'Dedicated to providing high-touch maternal care, high-risk pregnancy management, painless deliveries, and advanced gynaecological endoscopic treatments.',
    qualifications: 'MBBS, MS (Obstetrics & Gynaecology), DNB, Fellowship in Fetal Medicine',
    opdTimings: 'Mon – Sat: 9:30 AM – 1:30 PM & 4:30 PM – 6:30 PM',
    focusAreas: ['High-Risk Pregnancy Care', 'Painless Delivery Support', 'Laparoscopic Hysterectomy & Myomectomy', 'Infertility & PCOD Management']
  },
  'dr-abhay': {
    name: 'Dr. Abhay Gupta',
    role: 'Consultant — Urology & Andrology',
    image: 'assets/images/doc-abhay.jpg',
    specialty: 'Advanced Laser Urology',
    experience: '15+ Years Experience',
    bio: 'Leading specialist in advanced laser treatment for kidney stones, non-surgical prostate management (TURP/HolLEP), and male reproductive health.',
    qualifications: 'MBBS, MS (Surgery), MCh (Urology)',
    opdTimings: 'Mon – Fri: 11:00 AM – 2:00 PM',
    focusAreas: ['Laser Kidney Stone Surgery (RIRS / PCNL)', 'Laser Prostate Surgery (BPH)', 'Uro-Oncology', 'Reconstructive Urology']
  },
  'dr-anupam': {
    name: 'Dr. Anupam Ahuja',
    role: 'Consultant — Orthopaedics & Joint Replacement',
    image: 'assets/images/doc-anupam.jpg',
    specialty: 'Orthopaedics & Joint Replacement',
    experience: '16+ Years Experience',
    bio: 'Expert in primary & revision joint replacements (Knee & Hip), arthroscopic sports ligament reconstructions, and precision trauma management.',
    qualifications: 'MBBS, MS (Orthopaedics), Fellowship in Joint Replacement (Germany)',
    opdTimings: 'Mon – Sat: 10:00 AM – 2:00 PM',
    focusAreas: ['Total Knee & Hip Replacement', 'Arthroscopic Shoulder & ACL Repair', 'Spine & Disc Management', 'Complex Trauma Reconstruction']
  }
};

function initDoctorModals() {
  document.querySelectorAll('[data-doctor-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = btn.getAttribute('data-doctor-id');
      const doc = doctorProfiles[docId];
      if (!doc) return;

      const modalContent = `
        <div style="text-align: left;">
          <div style="display: flex; gap: 20px; align-items: center; margin-bottom: 24px;">
            <img src="${doc.image}" alt="${doc.name}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid var(--teal-500); box-shadow: var(--shadow-md);">
            <div>
              <span class="eyebrow" style="margin-bottom: 6px; font-size: 0.75rem;">${doc.experience}</span>
              <h3 style="font-family: var(--font-editorial); font-size: 1.5rem; color: var(--navy-900); margin-bottom: 4px;">${doc.name}</h3>
              <p style="color: var(--teal-700); font-weight: 700; font-size: 0.9375rem;">${doc.role}</p>
              <p style="color: var(--text-muted); font-size: 0.8125rem;">${doc.qualifications}</p>
            </div>
          </div>
          
          <div style="background-color: var(--bg-canvas); border-radius: var(--radius-md); padding: 18px; margin-bottom: 20px; border: 1px solid var(--border-subtle);">
            <h4 style="font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--navy-900); margin-bottom: 6px;">OPD Consultation Schedule</h4>
            <p style="font-size: 0.9375rem; color: var(--text-secondary); font-weight: 600;">${doc.opdTimings}</p>
          </div>

          <p style="font-size: 0.9375rem; line-height: 1.65; color: var(--text-secondary); margin-bottom: 20px;">${doc.bio}</p>

          <h4 style="font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--navy-900); margin-bottom: 10px;">Clinical Specialization</h4>
          <ul style="list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 28px;">
            ${doc.focusAreas.map(item => `
              <li style="font-size: 0.875rem; color: var(--text-secondary); display: flex; align-items: center; gap: 8px;">
                <span style="color: var(--teal-600); font-weight: bold;">✓</span> ${item}
              </li>
            `).join('')}
          </ul>

          <div style="display: flex; gap: 12px;">
            <button onclick="bookWithDoctor('${doc.name}', '${doc.specialty}')" class="btn btn-primary" style="flex: 1; padding: 14px;">Book Appointment with ${doc.name.split(' ')[1]}</button>
          </div>
        </div>
      `;

      openGenericModal(modalContent);
    });
  });
}

window.bookWithDoctor = function(docName, specialty) {
  closeActiveModal();
  const formSection = document.getElementById('appointment-section');
  if (formSection) {
    formSection.scrollIntoView({ behavior: 'smooth' });
    const messageField = document.getElementById('patientMessage');
    if (messageField) {
      messageField.value = `Requesting appointment with ${docName} (${specialty})`;
      messageField.focus();
    }
  }
};

/* --------------------------------------------------------------------------
   5. Health Package Modal Handlers
   -------------------------------------------------------------------------- */
const packageDetails = {
  'advanced-diabetic': {
    title: 'Advanced Diabetic Health Package',
    tag: '45+ Essential Diagnostic Tests',
    description: 'A comprehensive medical screening designed for individuals with diagnosed diabetes or high metabolic risk factors to safeguard vital organ functions.',
    inclusions: [
      'HbA1c (Glycated Hemoglobin) & Average Blood Glucose',
      'Fasting & Post-Prandial Blood Sugar',
      'Lipid Profile (Cholesterol, HDL, LDL, Triglycerides, VLDL)',
      'Complete Kidney Function Test (Creatinine, Urea, Uric Acid, eGFR)',
      'Liver Function Tests (SGOT, SGPT, Bilirubin, Proteins)',
      'Urine Microalbumin / Creatinine Ratio',
      'Complete Blood Count (CBC with ESR)',
      'Fundus / Retinal Eye Screening Guidance',
      'Diabetic Foot Neuropathy Examination',
      'Physician & Clinical Nutritionist Consultation'
    ],
    preparation: 'Requires 10–12 hours of overnight fasting. Water is permitted.'
  },
  'comprehensive-wellness': {
    title: 'Comprehensive Full Body Wellness Package',
    tag: 'Complete Preventative Screening',
    description: 'An in-depth whole-body assessment tailored for adult men and women to detect early physiological shifts, cardio-metabolic markers, and nutritional deficiencies.',
    inclusions: [
      'Complete Blood Count (CBC 24 Parameters)',
      'Comprehensive Cardiac Risk Profile & ECG',
      'Liver & Gallbladder Function Panel',
      'Kidney Function & Electrolyte Analysis',
      'Vitamin D3 (25-OH) & Vitamin B12 Levels',
      'Thyroid Profile (TSH, Free T3, Free T4)',
      'High-Sensitivity C-Reactive Protein (hs-CRP)',
      'Chest X-Ray & Ultrasound Whole Abdomen (Screening)',
      'Complete Urine Examination',
      'Comprehensive Senior Physician Consultation'
    ],
    preparation: '10–12 hours overnight fasting required. Wear comfortable clothing for diagnostic scans.'
  },
  'pre-diabetic': {
    title: 'Pre-Diabetic Risk Assessment Package',
    tag: 'Early Detection & Lifestyle Reversal',
    description: 'Targeted screening focused on detecting early insulin resistance, borderline blood sugar elevations, and metabolic syndrome before diabetes manifests.',
    inclusions: [
      'Fasting Plasma Glucose',
      'HbA1c Screening',
      'Fasting Serum Insulin & HOMA-IR Index',
      'Lipid Screen (Triglyceride to HDL Ratio)',
      'Body Mass Index (BMI) & Visceral Fat Calculation',
      'Blood Pressure Profile Assessment',
      'Urine Routine & Spot Protein Screen',
      'Doctor & Preventive Lifestyle Consultation'
    ],
    preparation: '8–10 hours overnight fasting recommended.'
  }
};

function initPackageModals() {
  document.querySelectorAll('[data-package-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const pkgId = btn.getAttribute('data-package-id');
      const pkg = packageDetails[pkgId];
      if (!pkg) return;

      const modalContent = `
        <div style="text-align: left;">
          <span class="eyebrow" style="margin-bottom: 10px;">${pkg.tag}</span>
          <h3 style="font-family: var(--font-editorial); font-size: 1.6rem; color: var(--navy-900); margin-bottom: 12px;">${pkg.title}</h3>
          <p style="font-size: 0.9375rem; line-height: 1.65; color: var(--text-secondary); margin-bottom: 24px;">${pkg.description}</p>
          
          <h4 style="font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--navy-900); margin-bottom: 12px;">Key Diagnostic Inclusions:</h4>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px;">
            ${pkg.inclusions.map(item => `
              <li style="font-size: 0.875rem; color: var(--text-secondary); display: flex; align-items: flex-start; gap: 10px;">
                <span style="color: var(--teal-600); font-weight: bold; margin-top: 2px;">✓</span> <span>${item}</span>
              </li>
            `).join('')}
          </ul>

          <div style="background-color: var(--teal-50); border: 1px solid var(--border-teal); border-radius: var(--radius-md); padding: 14px 18px; margin-bottom: 24px;">
            <p style="font-size: 0.8125rem; color: var(--teal-700); font-weight: 600;">
              ℹ <strong>Test Preparation:</strong> ${pkg.preparation}
            </p>
          </div>

          <button onclick="bookPackage('${pkg.title}')" class="btn btn-teal" style="width: 100%; padding: 15px;">Book This Package</button>
        </div>
      `;

      openGenericModal(modalContent);
    });
  });
}

window.bookPackage = function(pkgTitle) {
  closeActiveModal();
  const formSection = document.getElementById('appointment-section');
  if (formSection) {
    formSection.scrollIntoView({ behavior: 'smooth' });
    const concernField = document.getElementById('healthConcern');
    if (concernField) {
      concernField.value = `Booking Package: ${pkgTitle}`;
    }
  }
};

/* --------------------------------------------------------------------------
   6. Specialty Deep Dive Modal Handlers
   -------------------------------------------------------------------------- */
const specialtyDetails = {
  'surgery': {
    title: 'Advanced Surgical Sciences & Laparoscopy',
    desc: 'Led by veteran surgeons, our surgical care wing delivers modern minimally invasive, laparoscopic, and day-care surgical interventions with precision 4K imaging and advanced sterilization suites.',
    highlights: ['Laparoscopic Cholecystectomy & Appendectomy', 'Laser Proctology & Piles Treatment', 'Hernia Repair with Mesh Plasty', 'Emergency Acute Abdomen Care']
  },
  'gynae': {
    title: 'Obstetrics & Gynaecology',
    desc: 'Comprehensive, empathetic healthcare for women across all stages of life, featuring high-risk obstetrics, painless labor support, fertility evaluations, and laparoscopic gynaecological surgery.',
    highlights: ['Painless Delivery & Maternity Suites', 'High-Risk Pregnancy Monitoring', 'Minimally Invasive Hysterectomy', 'PCOD / PCOS Holistic Management']
  },
  'urology': {
    title: 'Urology & Laser Stone Center',
    desc: 'Advanced endo-urological laser technologies ensuring stitchless, pain-minimized treatments for kidney stones, prostate enlargement, and urinary tract disorders.',
    highlights: ['Holmium / Thulium Laser RIRS & PCNL', 'Laser Prostatectomy (BPH)', 'Urethral Stricture Laser Treatment', 'Male Andrology & Infertility Care']
  },
  'gastro': {
    title: 'Gastroenterology & Hepatology',
    desc: 'Specialized diagnosis and therapeutics for acute and chronic disorders of the esophagus, stomach, liver, pancreas, and gastrointestinal tract.',
    highlights: ['Diagnostic & Therapeutic Endoscopy', 'Fatty Liver & Hepatitis Management', 'GERD & Acidity Treatment', 'Inflammatory Bowel Disease Care']
  },
  'ortho': {
    title: 'Orthopaedics & Joint Reconstruction',
    desc: 'State-of-the-art orthopedic interventions designed to restore painless mobility through joint replacements, arthroscopic sports injury treatments, and trauma care.',
    highlights: ['Computer-Assisted Knee & Hip Replacement', 'Arthroscopic ACL & Meniscus Repair', 'Spine & Sciatica Management', 'Complex Fracture Fixation']
  },
  'medicine': {
    title: 'Internal Medicine & Critical Care',
    desc: 'Multidisciplinary diagnosis and long-term therapeutic management of chronic illnesses, acute infections, lifestyle disorders, and complex multi-system conditions.',
    highlights: ['Diabetes & Hypertension Control', 'Cardio-Metabolic Risk Prevention', 'Infectious Diseases & Dengue/Typhoid', 'Adult Immunization & Geriatrics']
  },
  'neuro': {
    title: 'Neurology & Stroke Management',
    desc: 'Comprehensive clinical evaluation and evidence-based therapeutic care for neurological diseases, stroke, chronic headaches, epilepsy, and neuropathies.',
    highlights: ['Stroke & Post-Stroke Rehabilitation', 'Migraine & Chronic Headache Clinic', 'Epilepsy & Seizure Management', 'Neuropathy & Tremor Evaluation']
  },
  'ent': {
    title: 'ENT & Head-Neck Care',
    desc: 'Complete medical and surgical management for ear, nose, throat, voice, and balance disorders with modern micro-endoscopic equipment.',
    highlights: ['Endoscopic Sinus Surgery (FESS)', 'Micro-Ear Surgery & Tympanoplasty', 'Snoring & Sleep Apnea Evaluation', 'Vertigo & Tinnitus Clinic']
  }
};

function initSpecialtyModals() {
  document.querySelectorAll('[data-specialty-id]').forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't duplicate if clicking internal link
      const specId = card.getAttribute('data-specialty-id');
      const spec = specialtyDetails[specId];
      if (!spec) return;

      const modalContent = `
        <div style="text-align: left;">
          <span class="eyebrow" style="margin-bottom: 10px;">Dhawan Hospital Specialty</span>
          <h3 style="font-family: var(--font-editorial); font-size: 1.6rem; color: var(--navy-900); margin-bottom: 14px;">${spec.title}</h3>
          <p style="font-size: 0.9375rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 24px;">${spec.desc}</p>
          
          <h4 style="font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--navy-900); margin-bottom: 12px;">Key Clinical Capabilities:</h4>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; margin-bottom: 28px;">
            ${spec.highlights.map(item => `
              <li style="font-size: 0.875rem; color: var(--text-secondary); display: flex; align-items: center; gap: 10px;">
                <span style="color: var(--teal-600); font-weight: bold;">✓</span> ${item}
              </li>
            `).join('')}
          </ul>

          <div style="display: flex; gap: 12px;">
            <button onclick="bookForSpecialty('${spec.title}')" class="btn btn-primary" style="flex: 1; padding: 14px;">Consult a Specialist</button>
          </div>
        </div>
      `;

      openGenericModal(modalContent);
    });
  });
}

window.bookForSpecialty = function(specTitle) {
  closeActiveModal();
  const formSection = document.getElementById('appointment-section');
  if (formSection) {
    formSection.scrollIntoView({ behavior: 'smooth' });
    const concernField = document.getElementById('healthConcern');
    if (concernField) {
      concernField.value = `Specialty Inquiry: ${specTitle}`;
    }
  }
};

/* --------------------------------------------------------------------------
   7. Facility Modal Handler (Discover Our Hospital CTA)
   -------------------------------------------------------------------------- */
window.openFacilityModal = function() {
  const modalContent = `
    <div style="text-align: left;">
      <span class="eyebrow" style="margin-bottom: 10px;">Infrastructure & Patient Care</span>
      <h3 style="font-family: var(--font-editorial); font-size: 1.6rem; color: var(--navy-900); margin-bottom: 14px;">Welcome to Dhawan Hospital, Panchkula</h3>
      <p style="font-size: 0.9375rem; line-height: 1.65; color: var(--text-secondary); margin-bottom: 20px;">
        Designed to create a comforting, transparent, and clinically advanced environment for patients and their families in Sector 7, Panchkula.
      </p>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 24px;">
        <div style="background-color: var(--bg-canvas); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h5 style="color: var(--navy-900); font-weight: 700; font-size: 0.875rem; margin-bottom: 4px;">🏥 Advanced ICU & HDU</h5>
          <p style="font-size: 0.8125rem; color: var(--text-muted);">24/7 intensivist-led critical care with hemodynamic monitoring.</p>
        </div>
        <div style="background-color: var(--bg-canvas); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h5 style="color: var(--navy-900); font-weight: 700; font-size: 0.875rem; margin-bottom: 4px;">🔬 Modular OTs</h5>
          <p style="font-size: 0.8125rem; color: var(--text-muted);">HEPA-filtered laminar airflow operating suites for zero infection risk.</p>
        </div>
        <div style="background-color: var(--bg-canvas); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h5 style="color: var(--navy-900); font-weight: 700; font-size: 0.875rem; margin-bottom: 4px;">⚡ 24/7 Diagnostics</h5>
          <p style="font-size: 0.8125rem; color: var(--text-muted);">Digital X-Ray, 4D Ultrasound, and automated pathology lab.</p>
        </div>
        <div style="background-color: var(--bg-canvas); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h5 style="color: var(--navy-900); font-weight: 700; font-size: 0.875rem; margin-bottom: 4px;">🛡️ NABH Certified</h5>
          <p style="font-size: 0.8125rem; color: var(--text-muted);">Rigorous clinical safety and quality protocols.</p>
        </div>
      </div>

      <button onclick="closeActiveModal()" class="btn btn-primary" style="width: 100%; padding: 14px;">Close Tour</button>
    </div>
  `;
  openGenericModal(modalContent);
};

/* --------------------------------------------------------------------------
   8. Generic Modal Helpers & Confirmation Dialog
   -------------------------------------------------------------------------- */
function openGenericModal(htmlContent) {
  const modalBackdrop = document.getElementById('genericModalBackdrop');
  const modalBody = document.getElementById('genericModalBody');
  
  if (modalBackdrop && modalBody) {
    modalBody.innerHTML = htmlContent;
    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeActiveModal() {
  const activeModals = document.querySelectorAll('.modal-backdrop.active');
  activeModals.forEach(m => m.classList.remove('active'));
  document.body.style.overflow = '';
}

function initModalCloseHandlers() {
  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', closeActiveModal);
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeActiveModal();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeActiveModal();
    }
  });
}

function showSuccessModal(data) {
  const modalContent = `
    <div style="text-align: center; padding: 10px 0;">
      <div style="width: 64px; height: 64px; border-radius: 50%; background-color: var(--teal-100); color: var(--teal-700); font-size: 2rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px auto;">
        ✓
      </div>
      <span class="eyebrow" style="margin-bottom: 8px;">Request Received</span>
      <h3 style="font-family: var(--font-editorial); font-size: 1.65rem; color: var(--navy-900); margin-bottom: 8px;">
        Thank You, ${data.fullName}!
      </h3>
      <p style="color: var(--text-secondary); font-size: 0.9375rem; line-height: 1.6; margin-bottom: 24px;">
        Your consultation request has been logged under reference <strong>${data.refId}</strong>. Our patient coordination team will call you shortly on <strong>${data.phone}</strong> to confirm your exact appointment slot.
      </p>

      <div style="background-color: var(--bg-canvas); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 18px; text-align: left; margin-bottom: 24px;">
        <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 4px;">Selected Department: <strong style="color: var(--navy-900);">${data.department}</strong></p>
        <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 4px;">Preferred Date: <strong style="color: var(--navy-900);">${data.date}</strong></p>
        <p style="font-size: 0.875rem; color: var(--text-muted);">Hospital Location: <strong style="color: var(--navy-900);">Dhawan Hospital, Sector 7, Panchkula, Haryana</strong></p>
      </div>

      <div style="display: flex; gap: 12px; justify-content: center;">
        <button onclick="closeActiveModal()" class="btn btn-primary" style="padding: 14px 28px;">Done</button>
      </div>
    </div>
  `;

  openGenericModal(modalContent);
}

/* --------------------------------------------------------------------------
   9. Floating Action Triggers
   -------------------------------------------------------------------------- */
window.openWhatsAppChat = function() {
  const phone = '919876543210'; // Representative hospital WhatsApp number
  const msg = encodeURIComponent('Hello Dhawan Hospital, I would like to inquire about specialist consultations / appointments.');
  window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
};
