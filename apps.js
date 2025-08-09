

//*****Login Form Functionality*****//

if (document.getElementById('login-form')) {
  const loginForm = document.getElementById('login-form');

  loginForm.addEventListener('submit' , function(e) {
    e.preventDefault();

    const email = document.querySelector(' .login-email').value;
    const password = document.querySelector(' .login-password').value;

    if (!email || !password) {
      alert('Fiil it all the fields');
      return;
    }
    if (!email.includes('@')) {
      alert("Please include '@' in email ");
      return;
    }
    if (password.length < 6) {
      alert("Enter atleast 6 digit password");
      return;
    }
    
    console.log('login attampt with:' , {email, password});
    alert('login successfully!');

  }
  );
  
  document.getElementById('Forget-Pass').addEventListener('click' , function(e) {
    e.preventDefault();
    const email = prompt('Enter your email to reset Password:');
    if (email) {
      console.log("Password reset requested send to your email:", email);
      alert("Password reset link snd to your email");
    }
  });
  }

       //*****SignUp Form Functionality*****//
       if (document.getElementById('signup-form')) {
        const signupForm = document.getElementById('signup-form');

        signupForm.addEventListener('submit' , function(e) {
          e.preventDefault();

          const userName = document.querySelector('.userName').value;
          const fatherName = document.querySelector('.fatherName').value;
          const email = document.querySelector('.email').value;
          const password = document.querySelector('.password').value;
          const confirmPassword = document.querySelector('.Confirm-password').value;
       

        if (!userName || !fatherName || !email || !password || !confirmPassword) {
           alert('Please Fill it all the Field');
           return;
        }
         if (!email.includes('@')) {
         alert("PLease include '@ in email");
         return;
       }
       if (password.length < 6) {
         alert("Enter atleast 6 digit password");
         return;
       }
       if (password !== confirmPassword) {
        alert('Oops! Your passwords dont match.');
        return;
       }
        //  for demo only // 
        console.log('all attempt with: ' , {userName , fatherName , email , password , confirmPassword});
        alert('SignUp Complete! please Login the Page');
      }
       );
      }
       
      