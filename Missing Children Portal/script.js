// Store data from the upload form
const uploadForm = document.getElementById('uploadForm');
if (uploadForm) {
  uploadForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(uploadForm);
    const child = {
      fullName: formData.get('fullName'),
      aadhaar: formData.get('aadhaar'),
      dob: formData.get('dob'),
      address: formData.get('address'),
      pincode: formData.get('pincode'),
      phone: formData.get('phone'),
      photo: '',
    };

    const file = formData.get('photo');
    const reader = new FileReader();
    reader.onload = function () {
      child.photo = reader.result;
      let children = JSON.parse(localStorage.getItem('children') || '[]');
      children.push(child);
      localStorage.setItem('children', JSON.stringify(children));
      alert('Child report submitted successfully!');
      uploadForm.reset();
    };
    if (file) reader.readAsDataURL(file);
  });
}

// Search logic
const searchForm = document.getElementById('searchForm');
if (searchForm) {
  searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(searchForm);
    const fullName = formData.get('fullName').toLowerCase();
    const aadhaar = formData.get('aadhaar');
    const pincode = formData.get('pincode');

    const children = JSON.parse(localStorage.getItem('children') || '[]');
    const results = children.filter(child => {
      return (
        (!fullName || child.fullName.toLowerCase().includes(fullName)) &&
        (!aadhaar || child.aadhaar.includes(aadhaar)) &&
        (!pincode || child.pincode.includes(pincode))
      );
    });

    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';
    if (results.length === 0) {
      resultsDiv.innerHTML = '<p class="text-danger mt-3">No matching records found.</p>';
      return;
    }

    results.forEach(child => {
      const card = document.createElement('div');
      card.className = 'card mb-3 p-3 shadow-sm';
      card.innerHTML = `
        <div class="row g-2">
          <div class="col-md-4">
            <img src="${child.photo}" class="img-fluid rounded" alt="Child Photo">
          </div>
          <div class="col-md-8">
            <h5>${child.fullName}</h5>
            <p><strong>Aadhaar:</strong> ${child.aadhaar}</p>
            <p><strong>DOB:</strong> ${child.dob}</p>
            <p><strong>Address:</strong> ${child.address}</p>
            <p><strong>Pincode:</strong> ${child.pincode}</p>
            <p><strong>Phone:</strong> ${child.phone}</p>
          </div>
        </div>
      `;
      resultsDiv.appendChild(card);
    });
  });
}
