 function validateForm() {
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const message = document.getElementById("message").value.trim();

      if (name === "" || phone === "" || message === "") {
        alert("कृपया सर्व फील्ड भरा (Please fill all fields).");
        return false;
      }

      if (!/^[0-9]{10}$/.test(phone)) {
        alert("मोबाइल नंबर योग्य नाही (Invalid phone number).");
        return false;
      }

      alert("🙏 धन्यवाद! तुमचा संदेश नोंदवला गेला आहे. आम्ही लवकरच संपर्क करू.");
      document.getElementById("contactForm").reset();
      return false; 
    }