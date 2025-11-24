let currentSection = 1;
let isSubmitting = false;
let firebaseInitialized = false;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  initializeFirebase();
  updateUI();
});

// Initialize Firebase and check connection
async function initializeFirebase() {
  try {
    const statusIndicator = document.getElementById('firebaseStatus');
    
    // Check if Firebase config is available
    if (!firebaseConfig || !firebaseConfig.apiKey) {
      throw new Error('Firebase configuration not found. Please check firebase-config.js');
    }

    // Test Firebase connection
    await firebase.firestore().enablePersistence({ synchronizeTabs: true });
    
    // Set up real-time listener to test connection
    const testRef = firebase.firestore().collection('test').doc('connection');
    await testRef.set({ 
      test: true, 
      timestamp: firebase.firestore.FieldValue.serverTimestamp() 
    }, { merge: true });

    firebaseInitialized = true;
    statusIndicator.classList.add('connected');
    statusIndicator.querySelector('.status-text').textContent = 'Database connected';
    
    console.log('Firebase initialized successfully');
    
  } catch (error) {
    console.error('Firebase initialization error:', error);
    const statusIndicator = document.getElementById('firebaseStatus');
    statusIndicator.classList.add('error');
    statusIndicator.querySelector('.status-text').textContent = 
      'Database connection failed: ' + error.message;
    
    firebaseInitialized = false;
  }
}

// Add Elder Sibling
function addElderSibling() {
  const container = document.getElementById('elderSiblingsContainer');
  const currentCount = container.querySelectorAll('.sibling-card').length;
  const newIndex = currentCount;

  const newCard = document.createElement('div');
  newCard.className = 'sibling-card';
  newCard.setAttribute('data-index', newIndex);
  newCard.innerHTML = `
    <div class="sibling-card-header">
      <span class="sibling-number">Elder Sibling ${newIndex + 1}</span>
      <button type="button" class="btn-remove-sibling" onclick="removeElderSibling(${newIndex})">✕</button>
    </div>
    <div class="grid">
      <div class="form-group">
        <label>Name</label>
        <input type="text" class="elderSiblingName" placeholder="Sibling name">
      </div>
      <div class="form-group">
        <label>Occupation</label>
        <input type="text" class="elderSiblingJob" placeholder="Occupation">
      </div>
      <div class="form-group">
        <label>Mobile</label>
        <input type="tel" class="elderSiblingMobile" placeholder="+91...">
      </div>
    </div>
  `;
  
  container.appendChild(newCard);
  
  // Show remove buttons on all cards if there's more than one
  if (container.querySelectorAll('.sibling-card').length > 1) {
    container.querySelectorAll('.btn-remove-sibling').forEach(btn => {
      btn.style.display = 'flex';
    });
  }
}

// Remove Elder Sibling
function removeElderSibling(index) {
  const container = document.getElementById('elderSiblingsContainer');
  const cards = container.querySelectorAll('.sibling-card');
  
  if (cards.length > 1) {
    cards[index].remove();
    updateSiblingNumbers('elder');
    
    // Hide remove buttons if only one card remains
    if (container.querySelectorAll('.sibling-card').length === 1) {
      container.querySelectorAll('.btn-remove-sibling').forEach(btn => {
        btn.style.display = 'none';
      });
    }
  } else {
    alert('At least one sibling entry is required');
  }
}

// Add Younger Sibling
function addYoungerSibling() {
  const container = document.getElementById('youngerSiblingsContainer');
  const currentCount = container.querySelectorAll('.sibling-card').length;
  const newIndex = currentCount;

  const newCard = document.createElement('div');
  newCard.className = 'sibling-card';
  newCard.setAttribute('data-index', newIndex);
  newCard.innerHTML = `
    <div class="sibling-card-header">
      <span class="sibling-number">Younger Sibling ${newIndex + 1}</span>
      <button type="button" class="btn-remove-sibling" onclick="removeYoungerSibling(${newIndex})">✕</button>
    </div>
    <div class="grid two">
      <div class="form-group">
        <label>Name</label>
        <input type="text" class="youngerSiblingName" placeholder="Sibling name">
      </div>
      <div class="form-group">
        <label>School</label>
        <input type="text" class="youngerSiblingSchool" placeholder="School name">
      </div>
      <div class="form-group">
        <label>Class</label>
        <input type="text" class="youngerSiblingClass" placeholder="Class">
      </div>
    </div>
  `;
  
  container.appendChild(newCard);
  
  // Show remove buttons on all cards if there's more than one
  if (container.querySelectorAll('.sibling-card').length > 1) {
    container.querySelectorAll('.btn-remove-sibling').forEach(btn => {
      btn.style.display = 'flex';
    });
  }
}

// Remove Younger Sibling
function removeYoungerSibling(index) {
  const container = document.getElementById('youngerSiblingsContainer');
  const cards = container.querySelectorAll('.sibling-card');
  
  if (cards.length > 1) {
    cards[index].remove();
    updateSiblingNumbers('younger');
    
    // Hide remove buttons if only one card remains
    if (container.querySelectorAll('.sibling-card').length === 1) {
      container.querySelectorAll('.btn-remove-sibling').forEach(btn => {
        btn.style.display = 'none';
      });
    }
  } else {
    alert('At least one sibling entry is required');
  }
}

// Update sibling numbers after removal
function updateSiblingNumbers(type) {
  const containerId = type === 'elder' ? 'elderSiblingsContainer' : 'youngerSiblingsContainer';
  const container = document.getElementById(containerId);
  const cards = container.querySelectorAll('.sibling-card');
  const prefix = type === 'elder' ? 'Elder' : 'Younger';
  
  cards.forEach((card, idx) => {
    const numberSpan = card.querySelector('.sibling-number');
    numberSpan.textContent = `${prefix} Sibling ${idx + 1}`;
    
    const removeBtn = card.querySelector('.btn-remove-sibling');
    const newFunc = type === 'elder' ? `removeElderSibling(${idx})` : `removeYoungerSibling(${idx})`;
    removeBtn.onclick = new Function(newFunc);
  });
}

// Section Navigation
function goToSection(section) {
  currentSection = section;
  updateUI();
}

function nextSection() {
  if (currentSection < 3) {
    currentSection++;
    updateUI();
  }
}

function prevSection() {
  if (currentSection > 1) {
    currentSection--;
    updateUI();
  }
}

// Update UI based on current section
function updateUI() {
  // Update form sections
  document.querySelectorAll('.form-section').forEach((section, idx) => {
    section.classList.toggle('active', idx + 1 === currentSection);
  });

  // Update navigation buttons
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  prevBtn.disabled = currentSection === 1;
  
  if (currentSection === 3) {
    nextBtn.textContent = 'Submit ✓';
    nextBtn.classList.remove('btn-next');
    nextBtn.classList.add('btn-submit');
    nextBtn.onclick = submitForm;
  } else {
    nextBtn.textContent = 'Next →';
    nextBtn.classList.remove('btn-submit');
    nextBtn.classList.add('btn-next');
    nextBtn.onclick = nextSection;
  }

  // Update section buttons
  document.querySelectorAll('.section-btn').forEach((btn, idx) => {
    btn.classList.toggle('active', idx + 1 === currentSection);
    btn.classList.toggle('completed', idx + 1 < currentSection);
  });

  // Update progress dots
  document.querySelectorAll('.progress-dot').forEach((dot, idx) => {
    dot.classList.toggle('active', idx + 1 === currentSection);
    dot.classList.toggle('completed', idx + 1 < currentSection);
  });
}

// Collect form data
function getFormData() {
  const elderSiblings = [];
  const elderContainer = document.getElementById('elderSiblingsContainer');
  elderContainer.querySelectorAll('.sibling-card').forEach((card) => {
    const name = card.querySelector('.elderSiblingName').value;
    const job = card.querySelector('.elderSiblingJob').value;
    const mobile = card.querySelector('.elderSiblingMobile').value;
    
    if (name || job || mobile) {
      elderSiblings.push({
        name: name,
        occupation: job,
        mobile: mobile
      });
    }
  });

  const youngerSiblings = [];
  const youngerContainer = document.getElementById('youngerSiblingsContainer');
  youngerContainer.querySelectorAll('.sibling-card').forEach((card) => {
    const name = card.querySelector('.youngerSiblingName').value;
    const school = card.querySelector('.youngerSiblingSchool').value;
    const siblingClass = card.querySelector('.youngerSiblingClass').value;
    
    if (name || school || siblingClass) {
      youngerSiblings.push({
        name: name,
        school: school,
        class: siblingClass
      });
    }
  });

  const favouriteSubjects = Array.from(document.querySelectorAll('.favouriteSubject'))
    .map(el => el.value)
    .filter(val => val);

  const specialTalents = Array.from(document.querySelectorAll('.specialTalent'))
    .map(el => el.value)
    .filter(val => val);

  const sportsRelatedTalents = Array.from(document.querySelectorAll('.sportsTalent'))
    .map(el => el.value)
    .filter(val => val);

  const formData = {
    // Section 1
    personalInfo: {
      name: document.getElementById('name').value,
      class: document.getElementById('class').value,
      mobileNumber: document.getElementById('mobileNumber').value,
      whatsappNumber: document.getElementById('whatsappNumber').value,
      address: document.getElementById('address').value,
    },
    
    // Parent Information
    parents: {
      father: {
        name: document.getElementById('fatherName').value,
        jobDesignation: document.getElementById('fatherJobDesignation').value,
        mobileNumber: document.getElementById('fatherMobileNumber').value,
      },
      mother: {
        name: document.getElementById('motherName').value,
        jobDesignation: document.getElementById('motherJobDesignation').value,
        mobileNumber: document.getElementById('motherMobileNumber').value,
      }
    },
    
    // Section 2
    siblings: {
      elder: elderSiblings,
      younger: youngerSiblings
    },
    
    // Section 3
    interests: {
      lifeAim: document.getElementById('lifeAim').value,
      hobbies: document.getElementById('hobbies').value,
      favouriteSubjects: favouriteSubjects,
      specialTalents: specialTalents,
      sportsRelatedTalents: sportsRelatedTalents,
    },
    
    // Metadata
    status: 'active',
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  return formData;
}

// Validate form data
function validateFormData(data) {
  const errors = [];

  // Personal Info validation
  if (!data.personalInfo.name.trim()) errors.push('Student name is required');
  if (!data.personalInfo.class) errors.push('Class is required');
  if (!data.personalInfo.mobileNumber.trim()) errors.push('Mobile number is required');
  if (!data.personalInfo.whatsappNumber.trim()) errors.push('WhatsApp number is required');
  if (!data.personalInfo.address.trim()) errors.push('Address is required');

  // Parent validation
  if (!data.parents.father.name.trim()) errors.push("Father's name is required");
  if (!data.parents.father.jobDesignation.trim()) errors.push("Father's job is required");
  if (!data.parents.father.mobileNumber.trim()) errors.push("Father's mobile is required");
  if (!data.parents.mother.name.trim()) errors.push("Mother's name is required");
  if (!data.parents.mother.jobDesignation.trim()) errors.push("Mother's job is required");
  if (!data.parents.mother.mobileNumber.trim()) errors.push("Mother's mobile is required");

  return errors;
}

// Show error message
function showError(message) {
  const formWrapper = document.querySelector('.form-wrapper');
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;
  formWrapper.insertBefore(errorDiv, formWrapper.firstChild);
  
  setTimeout(() => {
    errorDiv.remove();
  }, 5000);
}

// Submit form to Firebase
async function submitForm() {
  if (isSubmitting) return;

  // Check Firebase connection
  if (!firebaseInitialized) {
    showError('Database not connected. Please check your internet connection and try again.');
    return;
  }

  const formData = getFormData();
  const errors = validateFormData(formData);

  if (errors.length > 0) {
    errors.forEach(error => showError(error));
    return;
  }

  isSubmitting = true;
  const nextBtn = document.getElementById('nextBtn');
  const originalText = nextBtn.textContent;
  nextBtn.disabled = true;
  nextBtn.innerHTML = '<span class="loading"></span> Saving to database...';

  try {
    // Save to Firebase Firestore
    const docRef = await firebase.firestore()
      .collection('students')
      .add(formData);

    console.log('Document written with ID:', docRef.id);

    // Show success screen with document ID
    document.getElementById('successScreen').classList.add('show');
    document.getElementById('successDetails').innerHTML = `
      <strong>Registration ID:</strong> ${docRef.id}<br>
      <small>Please save this ID for future reference</small>
    `;

    // Reset form after 5 seconds
    setTimeout(() => {
      document.getElementById('successScreen').classList.remove('show');
      resetForm();
    }, 5000);

  } catch (error) {
    console.error('Error submitting form:', error);
    
    let errorMessage = 'Error submitting form: ';
    
    if (error.code === 'permission-denied') {
      errorMessage += 'Permission denied. Check your Firestore security rules.';
    } else if (error.code === 'unavailable') {
      errorMessage += 'Network unavailable. Please check your internet connection.';
    } else {
      errorMessage += error.message;
    }
    
    showError(errorMessage);

    nextBtn.disabled = false;
    nextBtn.textContent = originalText;
    isSubmitting = false;
  }
}

// Reset form
function resetForm() {
  // Clear all input fields
  document.querySelectorAll('input, select, textarea').forEach(el => {
    el.value = '';
  });

  // Reset sibling containers to initial state
  document.getElementById('elderSiblingsContainer').innerHTML = `
    <div class="sibling-card" data-index="0">
      <div class="sibling-card-header">
        <span class="sibling-number">Elder Sibling 1</span>
        <button type="button" class="btn-remove-sibling" onclick="removeElderSibling(0)" style="display:none;">✕</button>
      </div>
      <div class="grid">
        <div class="form-group">
          <label>Name</label>
          <input type="text" class="elderSiblingName" placeholder="Sibling name">
        </div>
        <div class="form-group">
          <label>Occupation</label>
          <input type="text" class="elderSiblingJob" placeholder="Occupation">
        </div>
        <div class="form-group">
          <label>Mobile</label>
          <input type="tel" class="elderSiblingMobile" placeholder="+91...">
        </div>
      </div>
    </div>
  `;

  document.getElementById('youngerSiblingsContainer').innerHTML = `
    <div class="sibling-card" data-index="0">
      <div class="sibling-card-header">
        <span class="sibling-number">Younger Sibling 1</span>
        <button type="button" class="btn-remove-sibling" onclick="removeYoungerSibling(0)" style="display:none;">✕</button>
      </div>
      <div class="grid two">
        <div class="form-group">
          <label>Name</label>
          <input type="text" class="youngerSiblingName" placeholder="Sibling name">
        </div>
        <div class="form-group">
          <label>School</label>
          <input type="text" class="youngerSiblingSchool" placeholder="School name">
        </div>
        <div class="form-group">
          <label>Class</label>
          <input type="text" class="youngerSiblingClass" placeholder="Class">
        </div>
      </div>
    </div>
  `;

  // Reset to first section
  currentSection = 1;
  isSubmitting = false;
  updateUI();
}

// Export data function (optional - for admin use)
async function exportStudentData() {
  try {
    const snapshot = await firebase.firestore()
      .collection('students')
      .orderBy('createdAt', 'desc')
      .get();
    
    const students = [];
    snapshot.forEach(doc => {
      students.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return students;
  } catch (error) {
    console.error('Error exporting data:', error);
    throw error;
  }
}