const menuBtn=document.getElementById('menuBtn'), navLinks=document.getElementById('navLinks');
    menuBtn.addEventListener('click',()=>navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));
    document.getElementById('year').textContent=new Date().getFullYear();
    document.getElementById('contactForm').addEventListener('submit',function(e){
      e.preventDefault();
      const data=new FormData(this);
      const recipient='YOUR-EMAIL@example.com';
      const subject=encodeURIComponent('HarnexComputers website enquiry: '+data.get('service'));
      const body=encodeURIComponent('Name: '+data.get('name')+'\\nEmail: '+data.get('email')+'\\nService: '+data.get('service')+'\\n\\nMessage:\\n'+data.get('message'));
      if(recipient==='YOUR-EMAIL@example.com'){
        document.getElementById('formNote').textContent='Please replace YOUR-EMAIL@example.com in the website code with your official business email before publishing. Your enquiry details are ready to connect to your email.';
        return;
      }
      window.location.href='mailto:'+recipient+'?subject='+subject+'&body='+body;
    });
